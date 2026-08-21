# 🚀 EYWA'XPRESS - Site Vitrine & Plateforme de Recrutement Livreur (Nouakchott, Mauritanie)

Application web complète de livraison express et système de recrutement de coursiers sécurisé pour Nouakchott, Mauritanie.

---

## 🌟 Fonctionnalités Clés

1. **Site Vitrine Multilingue & RTL Intégral**
   - Support complet de **3 langues** : Français (`fr`), Arabe (`ar`), Anglais (`en`).
   - Mode RTL complet pour l'arabe avec police **Tajawal**, miroir des icônes, formulaires et grilles.
   - Switcher de langue dynamique instantané (`FR | العربية | EN`).
   - Hero section avec CTA direct WhatsApp et recrutement, stats animées, badge de couverture.
   - **Simulateur de prix par quartier** : Tevragh Zeina, Arafat, Sebkha, Ksar, Toujounine, Dar Naim, El Mina, Riyad.
   - **3 Tarifs clairs** : Standard (500 MRU), Express Prioritaire (800 MRU), Gros Colis (1500 MRU).
   - **Plan interactif de Nouakchott** : Visualisation SVG dynamique des 5 zones clés.
   - **Moyens de paiement locaux** : Espèces à la livraison, Mobile Money (Bankily, Masrivi, Sedad), Virement.
   - **Page /confidentialite** : Mentions légales basées sur la **Loi mauritanienne n° 2017-020** relative à la protection des données personnelles.

2. **Formulaire de Recrutement Sécurisé & Guide Audio**
   - Validation stricte par **Zod** pour chaque champ (format mauritanien `+222...`).
   - **Guide Audio en Arabe** intégré pour guider pas à pas les candidats.
   - Upload et prévisualisation de 3 justificatifs (Selfie, Pièce d'identité, Permis de conduire optionnel).
   - Renseignements obligatoires de 2 personnes référentes (garants).
   - Protection anti-robot **Cloudflare Turnstile**.

3. **Backend Sécurisé & Logique Anti-Doublon NIN (Table de Décision)**
   - **Indexation sécurisée du NIN par HMAC-SHA256** (`nin_search_hash` UNIQUE, sans stockage en clair dans l'index de recherche).
   - **Rate Limiting par IP** (3 requêtes / IP / 10 min) via **Upstash Redis** (avec fallback mémoire transparent en local).
   - **Compression d'images Sharp** : fichiers compressés < 500 Ko, conversion JPEG progressive, support HEIC.
   - **Stockage privé Supabase Storage** (`pieces-identite`) : accès public bloqué, **URLs signées temporaires (15 min)**.
   - **Politiques Supabase RLS** : Rôle `anon` bloqué à 100%, toutes les opérations passent par `SUPABASE_SERVICE_ROLE_KEY`.
   - **Notifications Email Resend** avec génération automatique du lien direct WhatsApp `wa.me` pré-rempli.
   - **Alerte Fraude Admin** dès que 3 tentatives infructueuses sont détectées sur le même identifiant.
   - **Rollback automatique** : suppression des fichiers Storage si l'insertion SQL échoue.

4. **Dashboard Administrateur Protégé**
   - Authentification sécurisée par **Auth.js** (NextAuth) avec hash de mot de passe **bcryptjs** (coût 10).
   - Table dynamique des candidatures avec filtres par statut (`en_attente`, `entretien`, `valide`, `refuse`) et recherche multicritères.
   - Numéro NIN masqué (`**** **** 1234`) pour la confidentialité.
   - Fiche candidat complète avec régénération des URLs signées 15 min pour les photos.
   - Boutons d'actions rapides : `[Valider]`, `[Refuser]`, `[Entretien]`, et bouton `[Contacter sur WhatsApp]` pour le candidat et ses 2 référents.

---

## 🛠️ Stack Technique

- **Framework** : Next.js 15 (App Router), React 19, TypeScript
- **Styling** : Tailwind CSS v4, Glassmorphism, Palettes personnalisées (Orange `#EE840E`, Noir `#000000`, Blanc `#FFFFFF`)
- **i18n & RTL** : `next-intl` (FR, AR, EN)
- **Base de données & Storage** : Supabase (Postgres RLS + Private Storage Bucket)
- **Authentification** : Auth.js / NextAuth (`bcryptjs`)
- **Anti-doublon & Hachage** : HMAC-SHA256 (`crypto`)
- **Rate Limiting** : Upstash Redis via REST API (`@upstash/ratelimit`)
- **Traitement d'images** : `sharp`
- **Emailing** : `resend`
- **Anti-bot** : Cloudflare Turnstile

---

## ⚙️ Installation & Démarrage

### 1. Cloner et installer les dépendances
```bash
git clone <repo-url>
cd "EYWA EXPRESS"
npm install --legacy-peer-deps
```

### 2. Configurer les variables d'environnement
Copiez `.env.example` vers `.env.local` et remplissez vos clés :
```bash
cp .env.example .env.local
```

### 3. Exécuter le schéma Supabase
Dans votre console Supabase SQL Editor, exécutez le script contenu dans :
```
supabase/schema.sql
```

### 4. Initialiser le premier compte Administrateur
```bash
npm run seed:admin
```

### 5. Lancer le serveur de développement
```bash
npm run dev
```
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 📋 Comptes et Services Tiers à Créer par Emir avant la Production

1. **Supabase (Projet Postgres + Storage)**
   - Créer un projet Supabase (région Europe ou la plus proche de l'Afrique de l'Ouest).
   - Exécuter `supabase/schema.sql`.
   - Récupérer `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` et `SUPABASE_SERVICE_ROLE_KEY`.

2. **Resend (Emailing Transactionnel)**
   - Créer un compte sur [Resend](https://resend.com).
   - Valider le nom de domaine officiel (ex: `eywaxpress.mr`).
   - Récupérer `RESEND_API_KEY`.

3. **Cloudflare Turnstile (Protection Anti-bot)**
   - Créer un widget Turnstile sur Cloudflare.
   - Récupérer `NEXT_PUBLIC_TURNSTILE_SITE_KEY` et `TURNSTILE_SECRET_KEY`.

4. **Upstash Redis (Rate Limiting)**
   - Créer une base Redis Serverless sur [Upstash](https://upstash.com).
   - Récupérer `UPSTASH_REDIS_REST_URL` et `UPSTASH_REDIS_REST_TOKEN`.

5. **WhatsApp Business**
   - Valider le numéro de téléphone officiel d'EYWA'XPRESS dans `WHATSAPP_ADMIN_NUMBER`.
