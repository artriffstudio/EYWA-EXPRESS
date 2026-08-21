'use client';

import { useTranslations, useLocale } from 'next-intl';
import ImageSlider from './ImageSlider';
import { Zap, ArrowRight, UserPlus, Bike, ShieldCheck, Sparkles, Activity } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('hero');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isAr = locale === 'ar';

  const liveTickers = isAr
    ? [
        '⚡ تم تسليم طرد في تفرغ زينة خلال 24 دقيقة',
        '🛵 سائق نشط الآن متوجه إلى عرفات',
        '📦 طلب توصيل جديد من لكصر إلى توجنين',
        '⭐ تقييم 5 نجوم من زبون في الصكوك',
      ]
    : [
        '⚡ Course livrée en 24 min à Tevragh Zeina',
        '🛵 Coursier en route immédiate vers Arafat',
        '📦 Nouvelle commande de Ksar vers Toujounine',
        '⭐ Note 5/5 reçue d’un client à Soukouk',
      ];

  return (
    <section className="relative overflow-hidden pt-4 pb-16 lg:pt-8 lg:pb-24">
      {/* Live Order Ticker Bar */}
      <div className="w-full bg-[#EE840E]/10 border-y border-[#EE840E]/20 py-2 mb-8 overflow-hidden backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EE840E] text-black text-[10px] font-black uppercase tracking-wider shrink-0">
            <Activity className="w-3 h-3 animate-spin" />
            <span>Live Nouakchott</span>
          </div>
          <div className="flex items-center gap-8 overflow-x-auto no-scrollbar whitespace-nowrap text-xs font-semibold text-slate-300">
            {liveTickers.map((item, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span>{item}</span>
                <span className="text-[#EE840E]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Background Glowing Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#EE840E]/15 to-amber-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column : Headline & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start space-y-6 text-start">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 border border-orange-500/30 text-xs sm:text-sm font-bold text-[#EE840E] backdrop-blur-md shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-[#EE840E] animate-ping" />
              <span>{t('badge')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white dark:text-white light:text-slate-950 leading-[1.15]">
              {locale === 'ar' ? (
                <>
                  طردك يوصل في <span className="gradient-orange-text">نواكشوط</span> بأقل من ساعة وبأمان تام
                </>
              ) : locale === 'en' ? (
                <>
                  Your packages in <span className="gradient-orange-text">Nouakchott</span> delivered in under 1 hour
                </>
              ) : (
                <>
                  Vos colis livrés à <span className="gradient-orange-text">Nouakchott</span> en moins d'une heure
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-xl leading-relaxed">
              {t('subtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
              <a
                href="#simulateur"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#EE840E] to-[#FFA843] text-black font-black text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-black" />
                <span>{t('ctaOrder')}</span>
                <ArrowRight className="w-5 h-5 rtl-flip" />
              </a>

              <a
                href="#recrutement"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-200 hover:bg-slate-800 text-white dark:text-white light:text-slate-900 font-bold text-base border border-slate-700 hover:border-orange-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <UserPlus className="w-5 h-5 text-[#EE840E]" />
                <span>{t('ctaDriver')}</span>
              </a>
            </div>

            {/* Key Stats Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 sm:pt-8 border-t border-slate-800/80 w-full">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-[#EE840E]">
                  &lt; 45 min
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {t('statSpeedLabel')}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white dark:text-white light:text-slate-900">
                  {t('statCoverage')}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {t('statCoverageLabel')}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-emerald-400">
                  {t('statSatisfaction')}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {t('statSatisfactionLabel')}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column : Image Slider / Carousel */}
          <div className="lg:col-span-6 w-full">
            <ImageSlider />
          </div>
        </div>
      </div>
    </section>
  );
}
