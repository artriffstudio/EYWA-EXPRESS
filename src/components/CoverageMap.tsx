'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { DISTRICTS, District } from '@/lib/pricing';
import { MapPin, Navigation, CheckCircle2, Info, Sparkles } from 'lucide-react';

export default function CoverageMap() {
  const t = useTranslations('coverage');
  const locale = useLocale();
  const isAr = locale === 'ar';

  const [activeDistrictId, setActiveDistrictId] = useState<string>(DISTRICTS[0].id);

  const activeDistrict =
    DISTRICTS.find((d) => d.id === activeDistrictId) || DISTRICTS[0];

  return (
    <section id="zones" className="py-16 sm:py-24 relative bg-[#070A0F] dark:bg-[#070A0F] light:bg-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-[#EE840E] uppercase tracking-wider mb-4">
            <Navigation className="w-3.5 h-3.5" />
            <span>{isAr ? 'تغطية 100% لكافة المقاطعات' : 'Couverture Complète de Nouakchott'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white dark:text-white light:text-slate-900 tracking-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            {isAr
              ? 'شبكة مناديب متواجدة على مدار الساعة في كافة مقاطعات العاصمة لنقل وتوصيل طلباتكم في أسرع وقت.'
              : 'Une présence continue dans les 10 quartiers et zones stratégiques de la capitale mauritanienne.'}
          </p>
        </div>

        {/* 10 Districts Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {DISTRICTS.map((d) => {
            const isSelected = activeDistrictId === d.id;
            const name = locale === 'ar' ? d.name.ar : locale === 'en' ? d.name.en : d.name.fr;
            const places =
              locale === 'ar'
                ? d.popularPlaces.ar
                : locale === 'en'
                ? d.popularPlaces.en
                : d.popularPlaces.fr;

            return (
              <div
                key={d.id}
                onClick={() => setActiveDistrictId(d.id)}
                className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#151B27] to-[#1E2536] dark:from-[#151B27] dark:to-[#1E2536] light:from-white light:to-orange-50/50 border-[#EE840E] shadow-lg shadow-orange-500/10 ring-1 ring-[#EE840E]'
                    : 'bg-[#0E121B] dark:bg-[#0E121B] light:bg-white border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-800 dark:bg-slate-800 light:bg-slate-100 text-[#EE840E]">
                      Zone {d.zone.toUpperCase()}
                    </span>
                    {isSelected ? (
                      <CheckCircle2 className="w-4 h-4 text-[#EE840E]" />
                    ) : (
                      <MapPin className="w-4 h-4 text-slate-500" />
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white dark:text-white light:text-slate-950">
                    {name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {places}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-emerald-400">
                  <span>⚡ Coursiers disponibles</span>
                  <span>&lt; 30-45 min</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Zone Quick Fact Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-orange-500/15 via-[#0E121B] to-orange-500/10 border border-orange-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#EE840E] text-black flex items-center justify-center font-black">
              <MapPin className="w-6 h-6 fill-black" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white dark:text-white light:text-slate-950">
                {locale === 'ar'
                  ? activeDistrict.name.ar
                  : locale === 'en'
                  ? activeDistrict.name.en
                  : activeDistrict.name.fr}
              </h4>
              <p className="text-xs text-slate-300">
                {locale === 'ar'
                  ? activeDistrict.popularPlaces.ar
                  : locale === 'en'
                  ? activeDistrict.popularPlaces.en
                  : activeDistrict.popularPlaces.fr}
              </p>
            </div>
          </div>

          <a
            href="#simulateur"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#EE840E] hover:bg-[#FFA843] text-black font-extrabold text-xs transition-all shadow-md cursor-pointer whitespace-nowrap"
          >
            <span>{isAr ? 'احسب سعر التوصيل لهذا الحي' : 'Calculer le tarif vers ce quartier'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
