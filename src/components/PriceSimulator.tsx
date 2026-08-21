'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { DISTRICTS, calculateDeliveryFee, DeliveryTier } from '@/lib/pricing';
import { CONFIG } from '@/lib/config';
import {
  Calculator,
  MapPin,
  Zap,
  ArrowRight,
  MessageCircle,
  Package,
  Clock,
  Navigation,
  Sliders,
  CheckCircle,
} from 'lucide-react';

export default function PriceSimulator() {
  const t = useTranslations('simulator');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isAr = locale === 'ar';

  const [fromDistrict, setFromDistrict] = useState(DISTRICTS[0].id);
  const [toDistrict, setToDistrict] = useState(DISTRICTS[1].id);
  const [tier, setTier] = useState<DeliveryTier>('standard');
  const [heavyWeightKg, setHeavyWeightKg] = useState<number>(15);

  const calculation = calculateDeliveryFee(fromDistrict, toDistrict, tier, heavyWeightKg);

  const getDistrictName = (id: string) => {
    const d = DISTRICTS.find((item) => item.id === id);
    if (!d) return id;
    return locale === 'ar' ? d.name.ar : locale === 'en' ? d.name.en : d.name.fr;
  };

  const getTierLabel = (tType: DeliveryTier) => {
    if (tType === 'express') return isAr ? 'سريع أولوية (< 30 دقيقة)' : 'Express Prioritaire (< 30 min)';
    if (tType === 'heavy') return isAr ? 'طرد كبير & حجم (10-50 كلغ)' : 'Gros Colis & Volume (10-50 kg)';
    return isAr ? 'عادي (أقل من ساعة)' : 'Standard (< 1 heure)';
  };

  const depName = getDistrictName(fromDistrict);
  const arrName = getDistrictName(toDistrict);
  const formulaName = getTierLabel(tier);

  const waMessage = isAr
    ? `مرحباً إيوا إكسبريس، أرغب في طلب توصيل من ${depName} إلى ${arrName} بصيغة ${formulaName} بسعر ${calculation.totalPrice} أوقية.`
    : `Bonjour EYWA'XPRESS, je souhaite commander une livraison de ${depName} vers ${arrName} en formule ${formulaName} pour ${calculation.totalPrice} MRU.`;

  const waOrderUrl = `https://wa.me/${CONFIG.whatsappAdminNumber}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section id="simulateur" className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-[#EE840E] uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>{isAr ? 'حاسبة فورية دقيقة' : 'Calculateur Dynamique Automatique'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white dark:text-white light:text-slate-900 tracking-tight">
            {t('title')}
          </h2>
          <p className="mt-3 text-slate-400 text-base sm:text-lg">
            {isAr
              ? 'احسب التكلفة الحقيقية لتوصيلتك بين أي نقطتين في نواكشوط مع حساب فوري للمسافة ونوع الخدمة'
              : 'Estimez automatiquement le tarif exact de votre course entre deux quartiers de Nouakchott.'}
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Box */}
          <div className="lg:col-span-7 bg-[#0E121B] dark:bg-[#0E121B] light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-300 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            {/* Districts Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Departure */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 light:text-slate-600 mb-2 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#EE840E]" />
                  <span>{t('departure')}</span>
                </label>
                <select
                  value={fromDistrict}
                  onChange={(e) => setFromDistrict(e.target.value)}
                  className="w-full bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-700 dark:border-slate-700 light:border-slate-300 rounded-xl px-4 py-3 text-white dark:text-white light:text-slate-900 text-sm font-semibold focus:outline-none focus:border-[#EE840E] transition-all cursor-pointer"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {locale === 'ar' ? d.name.ar : locale === 'en' ? d.name.en : d.name.fr} ({d.zone})
                    </option>
                  ))}
                </select>
              </div>

              {/* Arrival */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 light:text-slate-600 mb-2 flex items-center gap-1.5">
                  <Navigation className="w-4 h-4 text-emerald-400" />
                  <span>{t('arrival')}</span>
                </label>
                <select
                  value={toDistrict}
                  onChange={(e) => setToDistrict(e.target.value)}
                  className="w-full bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-700 dark:border-slate-700 light:border-slate-300 rounded-xl px-4 py-3 text-white dark:text-white light:text-slate-900 text-sm font-semibold focus:outline-none focus:border-[#EE840E] transition-all cursor-pointer"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {locale === 'ar' ? d.name.ar : locale === 'en' ? d.name.en : d.name.fr} ({d.zone})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Formula / Tier Picker */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                {t('deliveryType')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Standard */}
                <button
                  type="button"
                  onClick={() => setTier('standard')}
                  className={`p-4 rounded-2xl border text-start transition-all cursor-pointer ${
                    tier === 'standard'
                      ? 'bg-orange-500/15 border-[#EE840E] text-white shadow-lg shadow-orange-500/10 ring-1 ring-[#EE840E]'
                      : 'bg-slate-900/60 dark:bg-slate-900/60 light:bg-white border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black uppercase text-[#EE840E]">Standard</span>
                    <Clock className="w-4 h-4 text-[#EE840E]" />
                  </div>
                  <div className="text-xs font-semibold text-slate-400">80 - 150 MRU</div>
                  <div className="text-[11px] text-emerald-400 font-bold mt-2">
                    ⏱️ {isAr ? 'أقل من ساعة' : 'Délai < 1h max'}
                  </div>
                </button>

                {/* Express */}
                <button
                  type="button"
                  onClick={() => setTier('express')}
                  className={`p-4 rounded-2xl border text-start transition-all cursor-pointer ${
                    tier === 'express'
                      ? 'bg-orange-500/15 border-[#EE840E] text-white shadow-lg shadow-orange-500/10 ring-1 ring-[#EE840E]'
                      : 'bg-slate-900/60 dark:bg-slate-900/60 light:bg-white border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black uppercase text-[#EE840E]">Express</span>
                    <Zap className="w-4 h-4 text-[#EE840E] fill-[#EE840E]" />
                  </div>
                  <div className="text-xs font-semibold text-slate-400">180 - 230 MRU</div>
                  <div className="text-[11px] text-[#FFA843] font-bold mt-2">
                    ⚡ {isAr ? '30 - 45 دقيقة' : '< 30 à 45 min'}
                  </div>
                </button>

                {/* Heavy */}
                <button
                  type="button"
                  onClick={() => setTier('heavy')}
                  className={`p-4 rounded-2xl border text-start transition-all cursor-pointer ${
                    tier === 'heavy'
                      ? 'bg-orange-500/15 border-[#EE840E] text-white shadow-lg shadow-orange-500/10 ring-1 ring-[#EE840E]'
                      : 'bg-slate-900/60 dark:bg-slate-900/60 light:bg-white border-slate-800 dark:border-slate-800 light:border-slate-200 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black uppercase text-emerald-400">Gros Colis</span>
                    <Package className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-xs font-semibold text-slate-400">500 - 1400 MRU</div>
                  <div className="text-[11px] text-slate-400 font-bold mt-2">
                    📦 {isAr ? '10 إلى 50 كلغ' : '10 à 50 kg'}
                  </div>
                </button>
              </div>
            </div>

            {/* Heavy package weight slider (if Gros Colis selected) */}
            {tier === 'heavy' && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-[#EE840E]" />
                    <span>{isAr ? 'وزن الطرد التقريبي :' : 'Poids estimé du colis :'}</span>
                  </span>
                  <span className="text-[#EE840E] text-sm font-black font-mono">
                    {heavyWeightKg} kg
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={heavyWeightKg}
                  onChange={(e) => setHeavyWeightKg(Number(e.target.value))}
                  className="w-full accent-[#EE840E] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>10 kg (Léger)</span>
                  <span>25 kg (Moyen)</span>
                  <span>50 kg (Max)</span>
                </div>
              </div>
            )}
          </div>

          {/* Result Summary Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#151B27] to-[#0E121B] dark:from-[#151B27] dark:to-[#0E121B] light:from-white light:to-slate-100 border border-orange-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            {/* Glow accent */}
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#EE840E]/20 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t('estimatedPrice')}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold">
                  ✓ Calcul Automatique
                </span>
              </div>

              {/* Big Price Display */}
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-black text-white dark:text-white light:text-slate-950 tracking-tight">
                  {calculation.totalPrice}
                </span>
                <span className="text-xl font-bold text-[#EE840E]">
                  {tCommon('currency')}
                </span>
              </div>

              {/* Route recap */}
              <div className="mt-6 p-4 rounded-2xl bg-black/40 dark:bg-black/40 light:bg-slate-200/60 border border-white/5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-800">
                  <span className="text-slate-400">{t('departure')} :</span>
                  <span className="font-bold text-white dark:text-white light:text-black">{depName}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-800">
                  <span className="text-slate-400">{t('arrival')} :</span>
                  <span className="font-bold text-white dark:text-white light:text-black">{arrName}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-800">
                  <span className="text-slate-400">{t('deliveryType')} :</span>
                  <span className="font-bold text-[#EE840E]">{formulaName}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300 dark:text-slate-300 light:text-slate-800 pt-2 border-t border-white/10">
                  <span className="text-slate-400">{isAr ? 'الوقت التقديري :' : 'Délai estimé :'}</span>
                  <span className="font-black text-emerald-400">
                    ~ {calculation.estimatedMinutes} min ({isAr ? 'أقل من ساعة' : '< 1h'})
                  </span>
                </div>
              </div>
            </div>

            {/* Book via WhatsApp Button */}
            <div className="pt-6">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-base shadow-xl shadow-emerald-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>{t('bookOnWhatsApp')}</span>
                <ArrowRight className="w-4 h-4 rtl-flip" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
