-- ==============================================================================
-- EYWA'XPRESS - Schema SQL Supabase & Sécurité RLS
-- ==============================================================================

-- 1. Types ENUM
DO $$ BEGIN
  CREATE TYPE document_type AS ENUM ('nin', 'passeport');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE livreur_statut AS ENUM ('en_attente', 'entretien', 'valide', 'refuse');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. Table des administrateurs
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Table des livreurs candidats
CREATE TABLE IF NOT EXISTS livreurs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  telephone_whatsapp VARCHAR(30) UNIQUE NOT NULL,
  quartier_residence VARCHAR(50) NOT NULL,
  a_une_moto BOOLEAN NOT NULL DEFAULT false,
  disponibilites TEXT[] NOT NULL DEFAULT '{}',
  type_document document_type NOT NULL DEFAULT 'nin',
  nin_search_hash VARCHAR(64) UNIQUE NOT NULL, -- HMAC-SHA256 indexable & unique
  nin_last4 VARCHAR(10) NOT NULL,
  photo_selfie_url TEXT NOT NULL,
  photo_piece_url TEXT NOT NULL,
  permis_url TEXT,
  referent1_nom VARCHAR(100) NOT NULL,
  referent1_tel VARCHAR(30) NOT NULL,
  referent2_nom VARCHAR(100) NOT NULL,
  referent2_tel VARCHAR(30) NOT NULL,
  statut livreur_statut DEFAULT 'en_attente' NOT NULL,
  ip_address INET,
  langue_preferee VARCHAR(5) DEFAULT 'fr' NOT NULL
);

-- Index pour recherche rapide
CREATE INDEX IF NOT EXISTS idx_livreurs_nin_hash ON livreurs(nin_search_hash);
CREATE INDEX IF NOT EXISTS idx_livreurs_statut ON livreurs(statut);
CREATE INDEX IF NOT EXISTS idx_livreurs_created_at ON livreurs(created_at DESC);

-- 4. Table de comptage des tentatives anti-doublon NIN
CREATE TABLE IF NOT EXISTS tentatives_nin (
  nin_search_hash VARCHAR(64) PRIMARY KEY,
  tentatives INT DEFAULT 1 NOT NULL,
  last_attempt_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. Activation RLS (Row Level Security) - Protection absolue
ALTER TABLE livreurs ENABLE ROW LEVEL SECURITY;
ALTER TABLE tentatives_nin ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- 6. Politiques RLS : AUCUN ACCÈS pour le rôle 'anon' ou 'authenticated' public
-- Seul le 'service_role' (utilisé dans nos API routes Next.js avec SUPABASE_SERVICE_ROLE_KEY) peut lire/écrire.
DROP POLICY IF EXISTS "Anon no access to livreurs" ON livreurs;
CREATE POLICY "Anon no access to livreurs" ON livreurs
  FOR ALL
  TO anon
  USING (false);

DROP POLICY IF EXISTS "Anon no access to tentatives_nin" ON tentatives_nin;
CREATE POLICY "Anon no access to tentatives_nin" ON tentatives_nin
  FOR ALL
  TO anon
  USING (false);

DROP POLICY IF EXISTS "Anon no access to admin_users" ON admin_users;
CREATE POLICY "Anon no access to admin_users" ON admin_users
  FOR ALL
  TO anon
  USING (false);

-- 7. Configuration du bucket privé Supabase Storage
INSERT INTO storage.buckets (id, name, public)
VALUES ('pieces-identite', 'pieces-identite', false)
ON CONFLICT (id) DO UPDATE SET public = false;

-- Politique Storage : accès public interdit, seuls les tokens signés fonctionnent
DROP POLICY IF EXISTS "Private bucket pieces-identite" ON storage.objects;
CREATE POLICY "Private bucket pieces-identite" ON storage.objects
  FOR ALL
  TO anon
  USING (bucket_id = 'pieces-identite' AND false);
