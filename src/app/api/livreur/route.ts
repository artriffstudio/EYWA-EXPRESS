import { NextRequest, NextResponse } from 'next/server';
import { livreurFormSchema } from '@/lib/validation/livreur';
import { generateNinSearchHash, extractNinLast4 } from '@/lib/security';
import { checkRateLimit } from '@/lib/rate-limit';
import {
  supabaseAdmin,
  isSupabaseConfigured,
  localDevStore,
  LivreurRecord,
} from '@/lib/supabase';
import {
  sendAdminNewCandidateEmail,
  sendAdminFraudAlertEmail,
  generateCandidateWhatsAppLink,
} from '@/lib/email';
import { CONFIG } from '@/lib/config';
import sharp from 'sharp';

// Helper to get client IP
function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();
  return '127.0.0.1';
}

// Cloudflare Turnstile Verification
async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  // Bypasser en local/mode test si pas de secret renseigné
  if (!secretKey || secretKey === 'placeholder-turnstile-secret' || token.startsWith('test-')) {
    return true;
  }

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secretKey);
    formData.append('response', token);
    formData.append('remoteip', ip);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
    });
    const outcome = await res.json();
    return Boolean(outcome.success);
  } catch (err) {
    console.error('Turnstile verification error:', err);
    return false;
  }
}

// Compress and convert image to optimized JPEG (< 500kb)
async function processImage(file: File): Promise<Buffer> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  return sharp(buffer)
    .rotate() // Auto-orient according to EXIF
    .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, progressive: true })
    .toBuffer();
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  try {
    const formData = await req.formData();

    // 1. Extraction des champs textes
    const nom = (formData.get('nom') as string) || '';
    const prenom = (formData.get('prenom') as string) || '';
    const telephone_whatsapp = (formData.get('telephone_whatsapp') as string) || '';
    const quartier_residence = (formData.get('quartier_residence') as string) || '';
    const a_une_moto_str = formData.get('a_une_moto') as string;
    const a_une_moto = a_une_moto_str === 'true';
    const disponibilitesRaw = formData.get('disponibilites') as string;
    let disponibilites: string[] = [];
    try {
      disponibilites = JSON.parse(disponibilitesRaw || '[]');
    } catch {
      disponibilites = ['morning'];
    }

    const type_document = (formData.get('type_document') as 'nin' | 'passeport') || 'nin';
    const numero_document = (formData.get('numero_document') as string) || '';
    const referent1_nom = (formData.get('referent1_nom') as string) || '';
    const referent1_tel = (formData.get('referent1_tel') as string) || '';
    const referent2_nom = (formData.get('referent2_nom') as string) || '';
    const referent2_tel = (formData.get('referent2_tel') as string) || '';
    const consentement = formData.get('consentement_loi_2017_020') === 'true';
    const turnstile_token = (formData.get('turnstile_token') as string) || '';
    const langue_preferee = (formData.get('langue_preferee') as string) || 'fr';

    // Fichiers
    const photoSelfieFile = formData.get('photo_selfie') as File | null;
    const photoPieceFile = formData.get('photo_piece') as File | null;
    const photoPermisFile = formData.get('photo_permis') as File | null;

    // =========================================================================
    // ÉTAPE 1 : Vérification Turnstile
    // =========================================================================
    const isTurnstileValid = await verifyTurnstile(turnstile_token, ip);
    if (!isTurnstileValid) {
      return NextResponse.json(
        { message: 'Échec de la validation de sécurité Turnstile (Captcha)' },
        { status: 400 }
      );
    }

    // =========================================================================
    // ÉTAPE 2 : Rate limit par IP (3 requêtes / 10 min)
    // =========================================================================
    const rateLimit = await checkRateLimit(ip);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          message:
            'Trop de requêtes depuis cette adresse IP. Veuillez patienter 10 minutes avant de réessayer.',
        },
        { status: 429 }
      );
    }

    // =========================================================================
    // ÉTAPE 3 : Validation Zod explicite
    // =========================================================================
    const parsed = livreurFormSchema.safeParse({
      nom,
      prenom,
      telephone_whatsapp,
      quartier_residence,
      a_une_moto,
      disponibilites,
      type_document,
      numero_document,
      referent1_nom,
      referent1_tel,
      referent2_nom,
      referent2_tel,
      consentement_loi_2017_020: consentement,
      turnstile_token,
      langue_preferee,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.errors.forEach((err) => {
        const path = err.path.join('.');
        fieldErrors[path] = err.message;
      });

      return NextResponse.json(
        {
          message: 'Données de formulaire invalides',
          errors: fieldErrors,
        },
        { status: 422 }
      );
    }

    if (!photoSelfieFile || !photoPieceFile) {
      return NextResponse.json(
        { message: 'La photo selfie et la photo de la pièce d’identité sont requises' },
        { status: 422 }
      );
    }

    // =========================================================================
    // ÉTAPE 4 & 5 : Logique Anti-Doublon NIN (HMAC-SHA256)
    // =========================================================================
    const ninSearchHash = generateNinSearchHash(numero_document);
    const ninLast4 = extractNinLast4(numero_document);

    // Vérifier les tentatives précédentes pour ce HMAC
    let currentAttempts = 0;

    if (isSupabaseConfigured) {
      const { data: attemptRow } = await supabaseAdmin
        .from('tentatives_nin')
        .select('tentatives')
        .eq('nin_search_hash', ninSearchHash)
        .single();

      currentAttempts = attemptRow?.tentatives || 0;
    } else {
      const mockAttempt = localDevStore.tentativesNin.get(ninSearchHash);
      currentAttempts = mockAttempt?.tentatives || 0;
    }

    // Si le nombre de tentatives atteint ou dépasse 3
    if (currentAttempts >= 3) {
      await sendAdminFraudAlertEmail(ninSearchHash, ip, currentAttempts + 1);
      return NextResponse.json(
        {
          message:
            'Trop de tentatives détectées pour cette pièce d’identité. Votre demande a été signalée à l’administrateur.',
        },
        { status: 429 }
      );
    }

    // Vérifier si le HMAC existe déjà dans la table livreurs
    let existingLivreur: any = null;

    if (isSupabaseConfigured) {
      const { data: found } = await supabaseAdmin
        .from('livreurs')
        .select('id')
        .eq('nin_search_hash', ninSearchHash)
        .maybeSingle();

      existingLivreur = found;
    } else {
      existingLivreur = localDevStore.livreurs.find(
        (l) => l.nin_search_hash === ninSearchHash
      );
    }

    if (existingLivreur) {
      // Incrémenter tentatives_nin
      const newAttempts = currentAttempts + 1;

      if (isSupabaseConfigured) {
        await supabaseAdmin.from('tentatives_nin').upsert({
          nin_search_hash: ninSearchHash,
          tentatives: newAttempts,
          last_attempt_at: new Date().toISOString(),
        });
      } else {
        localDevStore.tentativesNin.set(ninSearchHash, {
          nin_search_hash: ninSearchHash,
          tentatives: newAttempts,
          last_attempt_at: new Date().toISOString(),
        });
      }

      if (newAttempts >= 3) {
        await sendAdminFraudAlertEmail(ninSearchHash, ip, newAttempts);
      }

      return NextResponse.json(
        {
          message: 'Une candidature avec cette pièce d’identité existe déjà dans notre système.',
        },
        { status: 409 }
      );
    }

    // =========================================================================
    // ÉTAPE 6 : Compression Sharp & Upload Storage Privé
    // =========================================================================
    const timestamp = Date.now();
    const uploadedFiles: string[] = [];

    let selfiePath = `selfies/${timestamp}_${ninLast4}.jpg`;
    let piecePath = `pieces/${timestamp}_${ninLast4}.jpg`;
    let permisPath: string | null = photoPermisFile
      ? `permis/${timestamp}_${ninLast4}.jpg`
      : null;

    try {
      const selfieBuffer = await processImage(photoSelfieFile);
      const pieceBuffer = await processImage(photoPieceFile);
      let permisBuffer: Buffer | null = null;
      if (photoPermisFile) {
        permisBuffer = await processImage(photoPermisFile);
      }

      if (isSupabaseConfigured) {
        // Upload Selfie
        const { error: err1 } = await supabaseAdmin.storage
          .from(CONFIG.storageBucket)
          .upload(selfiePath, selfieBuffer, { contentType: 'image/jpeg' });
        if (err1) throw err1;
        uploadedFiles.push(selfiePath);

        // Upload Pièce d'identité
        const { error: err2 } = await supabaseAdmin.storage
          .from(CONFIG.storageBucket)
          .upload(piecePath, pieceBuffer, { contentType: 'image/jpeg' });
        if (err2) throw err2;
        uploadedFiles.push(piecePath);

        // Upload Permis (optionnel)
        if (permisPath && permisBuffer) {
          const { error: err3 } = await supabaseAdmin.storage
            .from(CONFIG.storageBucket)
            .upload(permisPath, permisBuffer, { contentType: 'image/jpeg' });
          if (err3) throw err3;
          uploadedFiles.push(permisPath);
        }
      }
    } catch (uploadError) {
      console.error('File upload or processing error:', uploadError);
      // Nettoyage en cas d'erreur de compression/upload
      if (isSupabaseConfigured && uploadedFiles.length > 0) {
        await supabaseAdmin.storage.from(CONFIG.storageBucket).remove(uploadedFiles);
      }
      return NextResponse.json(
        { message: 'Erreur lors du traitement et de l’envoi des pièces justificatives' },
        { status: 500 }
      );
    }

    // =========================================================================
    // ÉTAPE 7 : Insertion dans la table `livreurs`
    // =========================================================================
    const newLivreurRecord: LivreurRecord = {
      id: `livreur-${timestamp}`,
      created_at: new Date().toISOString(),
      nom: parsed.data.nom,
      prenom: parsed.data.prenom,
      telephone_whatsapp: parsed.data.telephone_whatsapp,
      quartier_residence: parsed.data.quartier_residence,
      a_une_moto: parsed.data.a_une_moto,
      disponibilites: parsed.data.disponibilites,
      type_document: parsed.data.type_document,
      nin_search_hash: ninSearchHash,
      nin_last4: ninLast4,
      photo_selfie_url: selfiePath,
      photo_piece_url: piecePath,
      permis_url: permisPath,
      referent1_nom: parsed.data.referent1_nom,
      referent1_tel: parsed.data.referent1_tel,
      referent2_nom: parsed.data.referent2_nom,
      referent2_tel: parsed.data.referent2_tel,
      statut: 'en_attente',
      ip_address: ip,
      langue_preferee: parsed.data.langue_preferee,
    };

    if (isSupabaseConfigured) {
      const { data, error: insertError } = await supabaseAdmin
        .from('livreurs')
        .insert({
          nom: newLivreurRecord.nom,
          prenom: newLivreurRecord.prenom,
          telephone_whatsapp: newLivreurRecord.telephone_whatsapp,
          quartier_residence: newLivreurRecord.quartier_residence,
          a_une_moto: newLivreurRecord.a_une_moto,
          disponibilites: newLivreurRecord.disponibilites,
          type_document: newLivreurRecord.type_document,
          nin_search_hash: newLivreurRecord.nin_search_hash,
          nin_last4: newLivreurRecord.nin_last4,
          photo_selfie_url: newLivreurRecord.photo_selfie_url,
          photo_piece_url: newLivreurRecord.photo_piece_url,
          permis_url: newLivreurRecord.permis_url,
          referent1_nom: newLivreurRecord.referent1_nom,
          referent1_tel: newLivreurRecord.referent1_tel,
          referent2_nom: newLivreurRecord.referent2_nom,
          referent2_tel: newLivreurRecord.referent2_tel,
          statut: newLivreurRecord.statut,
          ip_address: newLivreurRecord.ip_address,
          langue_preferee: newLivreurRecord.langue_preferee,
        })
        .select('id')
        .single();

      if (insertError) {
        console.error('Database insert error, rolling back storage:', insertError);
        // Rollback : suppression des fichiers uploadés
        if (uploadedFiles.length > 0) {
          await supabaseAdmin.storage.from(CONFIG.storageBucket).remove(uploadedFiles);
        }
        return NextResponse.json(
          { message: 'Erreur lors de l’enregistrement de la candidature' },
          { status: 500 }
        );
      }

      if (data?.id) {
        newLivreurRecord.id = data.id;
      }
    } else {
      localDevStore.livreurs.unshift(newLivreurRecord);
    }

    // =========================================================================
    // ÉTAPE 8 : Notification Email Resend à l'admin & Lien wa.me
    // =========================================================================
    await sendAdminNewCandidateEmail(newLivreurRecord);

    const waLink = generateCandidateWhatsAppLink(newLivreurRecord);

    // =========================================================================
    // ÉTAPE 9 : Réponse 201 Created
    // =========================================================================
    const messageByLang = {
      fr: 'Candidature reçue avec succès. Nous vous contacterons sous 24h ouvrées.',
      ar: 'تم استلام ترشحك بنجاح. سنتواصل معك خلال 24 ساعة عمل.',
      en: 'Application successfully received. We will contact you within 24 business hours.',
    };

    const replyMsg =
      messageByLang[parsed.data.langue_preferee as 'fr' | 'ar' | 'en'] ||
      messageByLang.fr;

    return NextResponse.json(
      {
        message: replyMsg,
        candidate_id: newLivreurRecord.id,
        wa_link: waLink,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Unhandled recruitment API error:', error);
    return NextResponse.json(
      { message: 'Une erreur serveur inattendue est survenue' },
      { status: 500 }
    );
  }
}
