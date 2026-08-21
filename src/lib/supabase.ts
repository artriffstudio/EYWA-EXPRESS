import { createClient } from '@supabase/supabase-js';
import { CONFIG } from './config';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-eywa.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key';

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
  process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')
);

// Client public (anon)
export const supabasePublic = createClient(supabaseUrl, supabaseAnonKey);

// Client serveur sécurisé (Service Role - Bypass RLS côté API uniquement)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

export interface LivreurRecord {
  id: string;
  created_at: string;
  nom: string;
  prenom: string;
  telephone_whatsapp: string;
  quartier_residence: string;
  a_une_moto: boolean;
  disponibilites: string[];
  type_document: 'nin' | 'passeport';
  nin_search_hash: string;
  nin_last4: string;
  photo_selfie_url: string;
  photo_piece_url: string;
  permis_url: string | null;
  referent1_nom: string;
  referent1_tel: string;
  referent2_nom: string;
  referent2_tel: string;
  statut: 'en_attente' | 'entretien' | 'valide' | 'refuse';
  ip_address: string;
  langue_preferee: string;
}

export interface TentativeNinRecord {
  nin_search_hash: string;
  tentatives: number;
  last_attempt_at: string;
}

// Mock database in-memory pour le dev et tests quand Supabase n'est pas encore provisionné
class LocalDevMockStore {
  livreurs: LivreurRecord[] = [];
  tentativesNin: Map<string, TentativeNinRecord> = new Map();
  files: Map<string, Buffer> = new Map();

  constructor() {
    // Échantillon de démonstration réaliste pour le test immédiat du dashboard
    this.livreurs = [
      {
        id: 'livreur-demo-1',
        created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
        nom: 'Ould Cheikh',
        prenom: 'Mohamed Lemine',
        telephone_whatsapp: '+222 46 12 34 56',
        quartier_residence: 'tevragh-zeina',
        a_une_moto: true,
        disponibilites: ['morning', 'evening', 'weekend'],
        type_document: 'nin',
        nin_search_hash: 'mock_hash_demo_1',
        nin_last4: '8842',
        photo_selfie_url: 'selfies/demo1_selfie.jpg',
        photo_piece_url: 'id_docs/demo1_piece.jpg',
        permis_url: 'permis/demo1_permis.jpg',
        referent1_nom: 'Ahmed Salem Ould Cheikh',
        referent1_tel: '+222 22 45 67 89',
        referent2_nom: 'Moustapha Ba',
        referent2_tel: '+222 36 98 74 12',
        statut: 'en_attente',
        ip_address: '197.234.221.10',
        langue_preferee: 'ar',
      },
      {
        id: 'livreur-demo-2',
        created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
        nom: 'Diallo',
        prenom: 'Ibrahima',
        telephone_whatsapp: '+222 41 99 88 77',
        quartier_residence: 'sebkha',
        a_une_moto: true,
        disponibilites: ['evening', 'night'],
        type_document: 'nin',
        nin_search_hash: 'mock_hash_demo_2',
        nin_last4: '3319',
        photo_selfie_url: 'selfies/demo2_selfie.jpg',
        photo_piece_url: 'id_docs/demo2_piece.jpg',
        permis_url: null,
        referent1_nom: 'Samba Diallo',
        referent1_tel: '+222 48 11 22 33',
        referent2_nom: 'Ousmane Sow',
        referent2_tel: '+222 43 55 66 77',
        statut: 'entretien',
        ip_address: '197.234.220.45',
        langue_preferee: 'fr',
      }
    ];
  }
}

export const localDevStore = new LocalDevMockStore();

/**
 * Génération d'une URL signée pour une pièce d'identité (valable 15 min)
 */
export async function getSignedDocumentUrl(filePath: string): Promise<string> {
  if (!filePath) return '';

  // Si c'est déjà une URL absolue ou data URL
  if (filePath.startsWith('http://') || filePath.startsWith('https://') || filePath.startsWith('data:')) {
    return filePath;
  }

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabaseAdmin.storage
        .from(CONFIG.storageBucket)
        .createSignedUrl(filePath, CONFIG.signedUrlExpiresSeconds);

      if (error) {
        console.error('Error generating signed URL:', error);
        return '';
      }
      return data?.signedUrl || '';
    } catch (e) {
      console.error('Supabase signed URL exception:', e);
      return '';
    }
  }

  // Placeholder SVG élégant en mode dev local sans Supabase
  const label = filePath.includes('selfie')
    ? 'Photo Selfie Candidat'
    : filePath.includes('piece')
    ? "Pièce d'Identité (NIN/Passeport)"
    : 'Permis de Conduire';

  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="100%" height="100%" fill="%23151B27"/><rect x="20" y="20" width="560" height="360" rx="12" fill="%230E121B" stroke="%23EE840E" stroke-width="2" stroke-dasharray="8 8"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="%23EE840E" font-family="sans-serif" font-size="20" font-weight="bold">${encodeURIComponent(label)}</text><text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="%2394A3B8" font-family="sans-serif" font-size="14">Fichier chiffré : ${encodeURIComponent(filePath)}</text><text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" fill="%23EE840E" font-family="sans-serif" font-size="12">URL signée sécurisée (15 min)</text></svg>`;
}
