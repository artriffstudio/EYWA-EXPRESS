'use client';

import { useTranslations, useLocale } from 'next-intl';
import { CONFIG } from '@/lib/config';
import { Check, Zap, Clock, Package, ArrowRight, Sparkles } from 'lucide-react';

export default function PricingCards() {
  const t = useTranslations('pricing');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isAr = locale === 'ar';

  const plans = [
    {
      key: 'standard',
      title: isAr ? 'التوصيل العادي' : 'Livraison Standard',
      time: isAr ? 'أقل من ساعة واحدة (1h)' : 'Moins de 1 heure',
      price: '80 - 150',
      desc: isAr
        ? 'الخيار اليومي الاقتصادي والسريع للطرود الخفيفة والوثائق والطلبات العادية.'
        : 'Idéal pour vos envois quotidiens, courses personnelles et boutiques en ligne.',
      features: isAr
        ? [
            'توصيل في أقل من ساعة مضمون',
            'يشمل الطرود حتى 5 كلغ',
            'متابعة لحظية عبر واتساب',
            'إمكانية الدفع عند الاستلام (كاش / موبايل موني)'
          ]
        : [
            'Livraison garantie en moins de 1h',
            'Poids jusqu’à 5 kg inclus',
            'Suivi de course direct par WhatsApp',
            'Paiement à la livraison (Cash / Mobile Money)'
          ],
      icon: Clock,
      highlight: false,
    },
    {
      key: 'express',
      title: isAr ? 'التوصيل السريع (Express VIP)' : 'Livraison Express Prioritaire',
      time: isAr ? 'أقل من 30 إلى 45 دقيقة' : '< 30 à 45 minutes chrono',
      price: '180 - 230',
      desc: isAr
        ? 'للحالات الطارئة القصوى: تعيين فوري لمندوب مباشر ينطلق في الحال دون توقف.'
        : 'Pour vos urgences absolues : coursier dédié immédiatement sur la route sans arrêt intermédiaire.',
      features: isAr
        ? [
            'انطلاق فوري ومسار مباشر',
            'أولوية قصوى على مدار الساعة',
            'تنبيهات فورية عند كل مرحلة',
            'تأمين شامل على الطرد'
          ]
        : [
            'Départ immédiat et trajet direct sans arrêt',
            'Priorité absolue sur la flotte 7j/7',
            'Alertes en direct à chaque étape',
            'Assurance colis incluse'
          ],
      icon: Zap,
      highlight: true,
      badge: isAr ? 'الأكثر طلباً • فوري' : 'Le Plus Choisi • Prioritaire',
    },
    {
      key: 'heavy',
      title: isAr ? 'الطرود الكبيرة والحجم الثقيل' : 'Gros Colis & Volume',
      time: isAr ? 'خلال 1 إلى 2 ساعة' : 'Sous 1 à 2 heures',
      price: '500 - 1400',
      desc: isAr
        ? 'للطرود الثقيلة (10 إلى 50 كلغ) أو البضائع الكبيرة التي تتطلب عناية ومركبة مخصصة.'
        : 'Pour colis lourds (10 à 50 kg) ou volumes marchands nécessitant arrimage et manutention.',
      features: isAr
        ? [
            'حمولة من 10 كلغ حتى 50 كلغ',
            'مساعدة في التحميل والتفريغ',
            'تثبيت محكم وآمن للبضائع',
            'مناسب للتجار والموردين'
          ]
        : [
            'Poids de 10 kg jusqu’à 50 kg',
            'Assistance au chargement / déchargement',
            'Arrimage et protection renforcée',
            'Adapté aux grossistes et commerçants'
          ],
      icon: Package,
      highlight: false,
    },
  ];

  return (
    <section id="tarifs" className="py-16 sm:py-24 bg-[#0A0D14] dark:bg-[#0A0D14] light:bg-slate-100 border-y border-slate-800/80 relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-xs font-bold text-[#EE840E] uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isAr ? 'أسعار شفافة وباقات مرنة' : 'Tarifs Clairs & Transparents'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white dark:text-white light:text-slate-900 tracking-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            {t('subtitle')}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const waOrderMsg = isAr
              ? `مرحباً إيوا إكسبريس، أرغب في طلب باقة ${plan.title} بسعر ${plan.price} أوقية.`
              : `Bonjour EYWA'XPRESS, je souhaite commander la formule ${plan.title} pour ${plan.price} MRU.`;
            const waLink = `https://wa.me/${CONFIG.whatsappAdminNumber}?text=${encodeURIComponent(waOrderMsg)}`;

            return (
              <div
                key={plan.key}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-gradient-to-b from-[#151B27] via-[#0E131E] to-[#0A0D14] dark:from-[#151B27] dark:via-[#0E131E] dark:to-[#0A0D14] light:from-white light:to-slate-50 border-2 border-[#EE840E] shadow-2xl shadow-orange-500/20 md:-translate-y-3'
                    : 'bg-[#0E121B] dark:bg-[#0E121B] light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-slate-700 shadow-xl'
                }`}
              >
                {/* Popular Badge */}
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#EE840E] to-[#FFA843] text-black text-xs font-black uppercase tracking-wider shadow-md whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div>
                  {/* Icon + Title Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        plan.highlight
                          ? 'bg-[#EE840E] text-black'
                          : 'bg-slate-800 text-[#EE840E]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-slate-300 dark:text-slate-300 light:text-slate-700 bg-slate-800/80 dark:bg-slate-800/80 light:bg-slate-200 px-3 py-1 rounded-full">
                      {plan.time}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white dark:text-white light:text-slate-950 mb-2">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                    {plan.desc}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 pb-6 mb-6 border-b border-slate-800">
                    <span className="text-3xl sm:text-4xl font-black text-white dark:text-white light:text-slate-950">
                      {plan.price}
                    </span>
                    <span className="text-base font-bold text-[#EE840E]">
                      {tCommon('currency')}
                    </span>
                    <span className="text-xs text-slate-400">
                      {tCommon('perDelivery')}
                    </span>
                  </div>

                  {/* Features list */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700">
                        <Check className="w-4 h-4 text-[#EE840E] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA */}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                    plan.highlight
                      ? 'bg-[#EE840E] hover:bg-[#FFA843] text-black font-extrabold shadow-lg shadow-orange-500/20 hover:scale-[1.02]'
                      : 'bg-slate-800 dark:bg-slate-800 light:bg-slate-900 hover:bg-slate-700 text-white hover:text-[#EE840E]'
                  }`}
                >
                  <span>{t('chooseOffer')}</span>
                  <ArrowRight className="w-4 h-4 rtl-flip" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
