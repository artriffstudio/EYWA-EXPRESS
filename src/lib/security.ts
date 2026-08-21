import crypto from 'crypto';
import bcrypt from 'bcryptjs';

/**
 * Calcul du hash de recherche NIN / Passeport par HMAC-SHA256
 * Permet une contrainte d'unicité en base sans stocker le numéro en clair dans l'index de recherche.
 */
export function generateNinSearchHash(ninOrPassport: string): string {
  const secret = process.env.NIN_HASH_SECRET || 'eywa-nin-secret-dev-2026-key-fallback';
  const sanitized = ninOrPassport.trim().toUpperCase().replace(/\s+/g, '');
  return crypto.createHmac('sha256', secret).update(sanitized).digest('hex');
}

/**
 * Extraction sécurisée des 4 derniers caractères pour l'affichage dashboard
 */
export function extractNinLast4(ninOrPassport: string): string {
  const sanitized = ninOrPassport.trim().replace(/\s+/g, '');
  if (sanitized.length <= 4) {
    return sanitized;
  }
  return sanitized.slice(-4);
}

/**
 * Masquage complet du NIN pour affichage sécurisé
 */
export function formatMaskedNin(ninLast4: string): string {
  return `**** **** ${ninLast4}`;
}

/**
 * Hashage du mot de passe administrateur avec bcryptjs (coût 10)
 */
export async function hashAdminPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Vérification du mot de passe administrateur
 */
export async function verifyAdminPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
