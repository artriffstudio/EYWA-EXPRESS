import { Resend } from 'resend';
import { CONFIG } from './config';
import { LivreurRecord } from './supabase';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

/**
 * Génère un lien WhatsApp wa.me pré-formaté pour contacter le candidat
 */
export function generateCandidateWhatsAppLink(candidate: {
  prenom: string;
  nom: string;
  telephone_whatsapp: string;
  quartier_residence: string;
}): string {
  const cleanPhone = candidate.telephone_whatsapp.replace(/[^0-9]/g, '');
  const message = `Bonjour ${candidate.prenom} ${candidate.nom}, nous avons bien reçu votre candidature pour rejoindre l'équipe EYWA'XPRESS en tant que livreur à Nouakchott (${candidate.quartier_residence}). Nous souhaitons convenir d'un créneau pour votre entretien.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère un lien WhatsApp wa.me pour les personnes référentes
 */
export function generateReferentWhatsAppLink(
  referentName: string,
  referentPhone: string,
  candidateName: string
): string {
  const cleanPhone = referentPhone.replace(/[^0-9]/g, '');
  const message = `Bonjour ${referentName}, nous vous contactons de la part d'EYWA'XPRESS concernant la candidature de ${candidateName} qui vous a désigné comme référent(e). Auriez-vous quelques instants pour échanger ?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Envoi d'un email de notification à l'administrateur lors d'une nouvelle candidature
 */
export async function sendAdminNewCandidateEmail(candidate: LivreurRecord): Promise<{ success: boolean; id?: string; error?: any }> {
  const waLink = generateCandidateWhatsAppLink(candidate);

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0B0F17; color: #F1F5F9; padding: 24px; }
          .card { background: #151B27; border: 1px solid #EE840E; border-radius: 12px; padding: 24px; max-width: 600px; margin: auto; }
          .header { border-bottom: 1px solid #232B3B; padding-bottom: 16px; margin-bottom: 20px; }
          .brand { color: #EE840E; font-size: 24px; font-weight: bold; }
          .badge { background: rgba(238, 132, 14, 0.15); color: #EE840E; padding: 4px 10px; border-radius: 9999px; font-size: 12px; display: inline-block; }
          .row { margin-bottom: 12px; font-size: 15px; }
          .label { color: #94A3B8; display: inline-block; width: 160px; }
          .btn-whatsapp { display: inline-block; background: #25D366; color: white; text-decoration: none; padding: 12px 20px; border-radius: 8px; font-weight: bold; margin-top: 20px; text-align: center; }
          .footer { margin-top: 24px; font-size: 12px; color: #64748B; text-align: center; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <span class="brand">EYWA'XPRESS</span>
            <span class="badge">Nouvelle Candidature Livreur</span>
          </div>

          <h2 style="margin-top: 0; color: #FFFFFF;">${candidate.prenom} ${candidate.nom}</h2>

          <div class="row"><span class="label">Téléphone WhatsApp :</span> <strong>${candidate.telephone_whatsapp}</strong></div>
          <div class="row"><span class="label">Quartier :</span> ${candidate.quartier_residence}</div>
          <div class="row"><span class="label">Possède une moto :</span> ${candidate.a_une_moto ? '✅ Oui' : '❌ Non (location)'}</div>
          <div class="row"><span class="label">Disponibilités :</span> ${candidate.disponibilites.join(', ')}</div>
          <div class="row"><span class="label">Document :</span> ${candidate.type_document.toUpperCase()} (**** ${candidate.nin_last4})</div>
          
          <div style="margin: 20px 0; border-top: 1px solid #232B3B; padding-top: 15px;">
            <h4 style="color: #EE840E; margin-bottom: 10px;">Personnes Référentes :</h4>
            <div class="row"><span class="label">Référent 1 :</span> ${candidate.referent1_nom} (${candidate.referent1_tel})</div>
            <div class="row"><span class="label">Référent 2 :</span> ${candidate.referent2_nom} (${candidate.referent2_tel})</div>
          </div>

          <div style="text-align: center;">
            <a href="${waLink}" class="btn-whatsapp" target="_blank">
              💬 Contacter sur WhatsApp (${candidate.telephone_whatsapp})
            </a>
          </div>

          <div class="footer">
            IP: ${candidate.ip_address} &bull; Date: ${new Date(candidate.created_at).toLocaleString('fr-FR')} &bull; Loi 2017-020 Mauritanie
          </div>
        </div>
      </body>
    </html>
  `;

  if (!resend) {
    console.log('📧 [MOCK EMAIL] Resend non configuré. Notification admin simulée :');
    console.log(`Candidat : ${candidate.prenom} ${candidate.nom} (${candidate.telephone_whatsapp})`);
    console.log(`Lien WhatsApp : ${waLink}`);
    return { success: true, id: 'mock-email-id' };
  }

  try {
    const result = await resend.emails.send({
      from: "EYWA'XPRESS Recrutement <onboarding@resend.dev>", // // TODO-EMIR: Configurer le domaine vérifié Resend
      to: [CONFIG.adminEmail],
      subject: `🚨 Nouvelle candidature Livreur : ${candidate.prenom} ${candidate.nom} (${candidate.quartier_residence})`,
      html: htmlContent,
    });
    return { success: true, id: result.data?.id };
  } catch (error) {
    console.error('Error sending Resend email:', error);
    return { success: false, error };
  }
}

/**
 * Envoi d'une alerte sécurité admin en cas de tentative frauduleuse récurrente (3 tentatives sur le même NIN)
 */
export async function sendAdminFraudAlertEmail(ninHash: string, ip: string, attempts: number): Promise<void> {
  if (!resend) {
    console.warn(`🚨 [MOCK FRAUD ALERT] NIN Hash ${ninHash.slice(0, 8)}... a atteint ${attempts} tentatives depuis l'IP ${ip}`);
    return;
  }

  try {
    await resend.emails.send({
      from: "EYWA'XPRESS Sécurité <onboarding@resend.dev>",
      to: [CONFIG.adminEmail],
      subject: `⚠️ ALERTE SÉCURITÉ : Multiples tentatives sur identifiant (${attempts} tentatives)`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background: #0B0F17; color: white;">
          <h2 style="color: #EF4444;">Alerte Tentatives Frauduleuses</h2>
          <p>Un identifiant a été soumis <strong>${attempts} fois</strong> dans la fenêtre de contrôle.</p>
          <p><strong>Hash de recherche (HMAC) :</strong> ${ninHash}</p>
          <p><strong>Adresse IP :</strong> ${ip}</p>
          <p>Date : ${new Date().toISOString()}</p>
        </div>
      `,
    });
  } catch (err) {
    console.error('Error sending fraud alert email:', err);
  }
}
