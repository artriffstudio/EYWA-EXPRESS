import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Shield, AlertTriangle, Scale, Lock, Users, ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PrivacyContent />;
}

function PrivacyContent() {
  const t = useTranslations('privacy');

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] text-slate-100">
      <Header />

      <main className="flex-1 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-[#EE840E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 rtl-flip" />
              <span>Retour à l'accueil</span>
            </Link>
          </div>

          {/* Page Title */}
          <div className="mb-10 text-start">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-[#EE840E] uppercase tracking-wider mb-4">
              <Scale className="w-4 h-4" />
              <span>Législation Mauritanienne</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {t('title')}
            </h1>
            <p className="mt-2 text-slate-400 text-base">
              {t('subtitle')}
            </p>
          </div>

          {/* Warning banner: Legal Review Required */}
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm flex items-start gap-3 mb-10">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span className="font-semibold">{t('warningNotice')}</span>
          </div>

          {/* Legal Sections */}
          <div className="bg-[#0E121B] border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
            {/* Section 1 */}
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#EE840E]" />
                <span>{t('section1Title')}</span>
              </h2>
              <p className="text-slate-400 text-sm">
                {t('section1Content')}
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-2 pt-4 border-t border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#EE840E]" />
                <span>{t('section2Title')}</span>
              </h2>
              <p className="text-slate-400 text-sm">
                {t('section2Content')}
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-2 pt-4 border-t border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-[#EE840E]" />
                <span>{t('section3Title')}</span>
              </h2>
              <p className="text-slate-400 text-sm">
                {t('section3Content')}
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-2 pt-4 border-t border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#EE840E]" />
                <span>{t('section4Title')}</span>
              </h2>
              <p className="text-slate-400 text-sm">
                {t('section4Content')}
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-2 pt-4 border-t border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <Scale className="w-5 h-5 text-[#EE840E]" />
                <span>{t('section5Title')}</span>
              </h2>
              <p className="text-slate-400 text-sm">
                {t('section5Content')}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
