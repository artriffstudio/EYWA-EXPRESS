import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@eywaxpress.mr';
  const adminPassword = process.env.ADMIN_PASSWORD || 'EywaExpress2026!';
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  console.log('🚀 Démarrage du seed administrateur EYWA’XPRESS...');
  console.log(`Email : ${adminEmail}`);

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(adminPassword, salt);

  if (!supabaseUrl || !serviceKey || supabaseUrl.includes('placeholder')) {
    console.log('ℹ️ Supabase non configuré en local. Mot de passe hashé généré :');
    console.log(`Hash bcryptjs : ${passwordHash}`);
    console.log('✅ Authentification locale par variables d’environnement prête.');
    return;
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceKey);

  const { data, error } = await supabaseAdmin
    .from('admin_users')
    .upsert(
      {
        email: adminEmail.toLowerCase().trim(),
        password_hash: passwordHash,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'email' }
    )
    .select();

  if (error) {
    console.error('❌ Erreur lors de l’insertion de l’administrateur :', error);
    process.exit(1);
  }

  console.log('✅ Compte administrateur inséré/mis à jour avec succès dans Supabase :', data);
}

seedAdmin().catch((err) => {
  console.error('Erreur fatale :', err);
  process.exit(1);
});
