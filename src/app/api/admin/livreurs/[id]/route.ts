import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import {
  supabaseAdmin,
  isSupabaseConfigured,
  localDevStore,
  getSignedDocumentUrl,
} from '@/lib/supabase';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: 'Non autorisé' }, { status: 401 });
  }

  const { id } = await params;

  try {
    let candidate = null;

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseAdmin
        .from('livreurs')
        .select('*')
        .eq('id', id)
        .single();

      if (error || !data) {
        return NextResponse.json({ message: 'Candidat introuvable' }, { status: 404 });
      }
      candidate = data;
    } else {
      candidate = localDevStore.livreurs.find((l) => l.id === id);
      if (!candidate) {
        return NextResponse.json({ message: 'Candidat introuvable' }, { status: 404 });
      }
    }

    // Génération sécurisée des URLs signées (valables 15 min)
    const [signedSelfie, signedPiece, signedPermis] = await Promise.all([
      getSignedDocumentUrl(candidate.photo_selfie_url),
      getSignedDocumentUrl(candidate.photo_piece_url),
      candidate.permis_url ? getSignedDocumentUrl(candidate.permis_url) : Promise.resolve(null),
    ]);

    return NextResponse.json({
      data: {
        ...candidate,
        photo_selfie_signed_url: signedSelfie,
        photo_piece_signed_url: signedPiece,
        permis_signed_url: signedPermis,
      },
    });
  } catch (error) {
    console.error('Error fetching candidate detail:', error);
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: 'Non autorisé' }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const { statut } = body;

    const validStatuts = ['en_attente', 'entretien', 'valide', 'refuse'];
    if (!validStatuts.includes(statut)) {
      return NextResponse.json({ message: 'Statut invalide' }, { status: 400 });
    }

    if (isSupabaseConfigured) {
      const { data, error } = await supabaseAdmin
        .from('livreurs')
        .update({ statut })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return NextResponse.json({ message: 'Statut mis à jour', data });
    } else {
      const item = localDevStore.livreurs.find((l) => l.id === id);
      if (!item) {
        return NextResponse.json({ message: 'Candidat non trouvé' }, { status: 404 });
      }
      item.statut = statut;
      return NextResponse.json({ message: 'Statut mis à jour', data: item });
    }
  } catch (error) {
    console.error('Error updating candidate status:', error);
    return NextResponse.json({ message: 'Erreur serveur' }, { status: 500 });
  }
}
