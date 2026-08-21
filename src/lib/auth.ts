import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { verifyAdminPassword, hashAdminPassword } from './security';
import { supabaseAdmin, isSupabaseConfigured } from './supabase';
import { CONFIG } from './config';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Admin Credentials',
      credentials: {
        email: { label: 'Email', type: 'email', placeholder: 'admin@eywaxpress.mr' },
        password: { label: 'Mot de passe', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const inputEmail = credentials.email.trim().toLowerCase();
        const inputPassword = credentials.password;

        // 1. Vérification contre Supabase table admin_users si configuré
        if (isSupabaseConfigured) {
          try {
            const { data: user, error } = await supabaseAdmin
              .from('admin_users')
              .select('id, email, password_hash')
              .eq('email', inputEmail)
              .maybeSingle();

            if (user && user.password_hash) {
              const isValid = await verifyAdminPassword(inputPassword, user.password_hash);
              if (isValid) {
                return {
                  id: user.id,
                  email: user.email,
                  name: 'Administrateur EYWA',
                };
              }
            }
          } catch (e) {
            console.error('Supabase admin check error:', e);
          }
        }

        // 2. Fallback d'environnement (ADMIN_EMAIL / ADMIN_PASSWORD)
        const envAdminEmail = (process.env.ADMIN_EMAIL || 'admin@eywaxpress.mr').toLowerCase();
        const envAdminPassword = process.env.ADMIN_PASSWORD || 'EywaExpress2026!';

        if (inputEmail === envAdminEmail && inputPassword === envAdminPassword) {
          return {
            id: 'admin-env-user',
            email: envAdminEmail,
            name: 'Administrateur EYWA',
          };
        }

        return null;
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 heures
  },
  pages: {
    signIn: '/fr/admin/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    },
  },
  secret: process.env.AUTH_SECRET || 'eywa-express-auth-secret-super-key-2026',
};
