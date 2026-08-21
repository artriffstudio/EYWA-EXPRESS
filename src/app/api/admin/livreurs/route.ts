import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { supabaseAdmin, isSupabaseConfigured, localDevStore } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ message: 'Non autorisé' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const search = searchParams.get('search')?.toLowerCase().trim();

  try {
    let list = [];

    if (isSupabaseConfigured) {
      let query = supabaseAdmin
        .from('livreurs')
        .select('*')
        .order('created_at', { ascending: false });

      if (status && status !== 'all') {
        query = query.eq('statut', status);
      }

      const { data, error } = await query;
      if (error) throw error;
      list = data || [];
    } else {
      list = [...localDevStore.livreurs];
      if (status && status !== 'all') {
        list = list.filter((item) => item.statut === status);
      }
    }

    if (search) {
      list = list.filter((item) => {
        const fullName = `${item.prenom} ${item.nom}`.toLowerCase();
        const phone = item.telephone_whatsapp.toLowerCase();
        const district = item.quartier_residence.toLowerCase();
        const ninLast4 = item.nin_last4.toLowerCase();
        return (
          fullName.includes(search) ||
          phone.includes(search) ||
          district.includes(search) ||
          ninLast4.includes(search)
        );
      });
    }

    return NextResponse.json({ data: list });
  } catch (error) {
    console.error('Error fetching livreurs:', error);
    return NextResponse.json(
      { message: 'Erreur lors du chargement des candidatures' },
      { status: 500 }
    );
  }
}
