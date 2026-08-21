'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import Logo from './Logo';
import { MessageCircle, MapPin, Phone, Mail, FileText } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function Footer() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isAr = locale === 'ar';

  const waLink = `https://wa.me/${CONFIG.whatsappAdminNumber}?text=${encodeURIComponent(
    isAr ? 'مرحباً إيوا إكسبريس' : "Bonjour EYWA'XPRESS"
  )}`;

  return (
    <footer className="bg-[#05070B] dark:bg-[#05070B] light:bg-slate-900 border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/60">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <Logo showTagline={true} />
            </Link>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              {tCommon('tagline')}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all cursor-pointer shadow-md"
                title="WhatsApp Direct"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation rapide */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {isAr ? 'روابط سريعة' : 'Navigation'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#simulateur" className="hover:text-[#EE840E] transition-colors">
                  {t('simulator')}
                </a>
              </li>
              <li>
                <a href="#tarifs" className="hover:text-[#EE840E] transition-colors">
                  {t('pricing')}
                </a>
              </li>
              <li>
                <a href="#zones" className="hover:text-[#EE840E] transition-colors">
                  {t('coverage')}
                </a>
              </li>
              <li>
                <a href="#paiement" className="hover:text-[#EE840E] transition-colors">
                  {t('payment')}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Recrutement & Légal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {isAr ? 'التوظيف والقانون' : 'Recrutement & Légal'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#recrutement" className="text-[#EE840E] hover:underline font-bold">
                  {t('recruitment')}
                </a>
              </li>
              <li>
                <Link href="/confidentialite" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-slate-400" />
                  <span>{tCommon('privacyPolicy')}</span>
                </Link>
              </li>
              <li>
                <span className="text-[11px] text-slate-500">
                  Loi Mauritanienne n° 2017-020
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Localisation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              {isAr ? 'التواصل والموقع' : 'Contact'}
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-[#EE840E] shrink-0" />
                <span>{tCommon('nouakchottMauritania')}</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-[#EE840E] shrink-0" />
                <span dir="ltr">{tCommon('phone')}</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-[#EE840E] shrink-0" />
                <span>{tCommon('email')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} EYWA EXPRESS. {tCommon('allRightsReserved')}.
          </p>
          <p className="text-[11px]">
            Conforme à la législation mauritanienne sur la protection des données personnelles.
          </p>
        </div>
      </div>
    </footer>
  );
}
