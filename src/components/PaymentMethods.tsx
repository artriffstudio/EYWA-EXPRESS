'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Banknote, Smartphone, MessageCircle, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { CONFIG } from '@/lib/config';

interface MobileApp {
  id: string;
  name: string;
  bank: string;
  color: string;
  badgeBg: string;
  borderColor: string;
  logoLetter: string;
}

export default function PaymentMethods() {
  const t = useTranslations('payment');
  const locale = useLocale();
  const isAr = locale === 'ar';

  const mobileApps: MobileApp[] = [
    {
      id: 'bankily',
      name: 'Bankily',
      bank: isAr ? 'البنك الشعبي الموريتاني (BPM)' : 'Banque Populaire de Mauritanie',
      color: 'from-orange-500 to-amber-600',
      badgeBg: 'bg-orange-500/20 text-orange-400',
      borderColor: 'border-orange-500/40',
      logoLetter: 'B',
    },
    {
      id: 'masrvi',
      name: 'Masrvi',
      bank: isAr ? 'البنك الموريتاني للتجارة الدولية (BMCI)' : 'BMCI Mauritanie',
      color: 'from-blue-600 to-cyan-600',
      badgeBg: 'bg-blue-500/20 text-blue-400',
      borderColor: 'border-blue-500/40',
      logoLetter: 'M',
    },
    {
      id: 'sedad',
      name: 'Sedad',
      bank: isAr ? 'بنك الوفاء الموريتاني الإسلامي (BAMIS)' : 'BAMIS Islamique',
      color: 'from-emerald-500 to-teal-600',
      badgeBg: 'bg-emerald-500/20 text-emerald-400',
      borderColor: 'border-emerald-500/40',
      logoLetter: 'S',
    },
    {
      id: 'bimbank',
      name: 'Bimbank Mobile',
      bank: isAr ? 'البنك الإسلامي الموريتاني (BIM)' : 'Banque Islamique de Mauritanie',
      color: 'from-indigo-600 to-purple-600',
      badgeBg: 'bg-indigo-500/20 text-indigo-400',
      borderColor: 'border-indigo-500/40',
      logoLetter: 'BM',
    },
    {
      id: 'click',
      name: 'Click',
      bank: isAr ? 'بنك شنقيط (Chinguitty Bank)' : 'Chinguitty Bank',
      color: 'from-rose-500 to-pink-600',
      badgeBg: 'bg-rose-500/20 text-rose-400',
      borderColor: 'border-rose-500/40',
      logoLetter: 'C',
    },
  ];

  const getWaPaymentLink = (appName: string) => {
    const msg = isAr
      ? `مرحباً إيوا إكسبريس، أرغب في تأكيد دفع خدمة التوصيل عبر تطبيق (${appName}). يرجى تزويدي برقم الحساب أو تأكيد المعاملة.`
      : `Bonjour EYWA'XPRESS, je souhaite effectuer le paiement de ma course de livraison via ${appName}. Merci de me transmettre le numéro de compte ou de valider la transaction.`;
    return `https://wa.me/${CONFIG.whatsappAdminNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="paiement" className="py-16 sm:py-24 bg-[#05070B] dark:bg-[#05070B] light:bg-white border-t border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isAr ? 'طريقتان معتمدتان للدفع' : '2 Modes de Paiement Simples'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white dark:text-white light:text-slate-900 tracking-tight">
            {t('title')}
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg">
            {isAr
              ? 'اختر بين الدفع نقداً عند استلام الطرد أو التحويل المباشر عبر تطبيقك البنكي المفضل بنقرة واحدة.'
              : 'Réglez facilement en espèces à la livraison ou via votre application bancaire mobile préférée.'}
          </p>
        </div>

        {/* 2 Big Main Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* MODE 1 : Cash on Delivery */}
          <div className="lg:col-span-4 bg-[#0E121B] dark:bg-[#0E121B] light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-3xl p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#EE840E]/15 border border-[#EE840E]/30 flex items-center justify-center mb-6">
                <Banknote className="w-8 h-8 text-[#EE840E]" />
              </div>

              <span className="text-xs font-black text-[#EE840E] uppercase tracking-wider">
                Mode 1
              </span>
              <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-950 mt-1 mb-3">
                {isAr ? 'الدفع نقداً (كاش)' : 'Espèces (Cash)'}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                {isAr
                  ? 'الدفع يداً بيد للمندوب مباشرة عند تسليم الطرد في أي مكان بنواكشوط، مع تقديم وصل إلكتروني فوري.'
                  : 'Paiement en mains propres au coursier lors de la livraison contre confirmation instantanée.'}
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{isAr ? 'بدون أي عمولة إضافية' : 'Zéro frais supplémentaires'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{isAr ? 'متاح لجميع الباقات والمسارات' : 'Disponible sur toutes les formules'}</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 text-center font-bold">
                💵 {isAr ? 'الدفع المباشر عند الاستلام' : 'Paiement à la réception du colis'}
              </div>
            </div>
          </div>

          {/* MODE 2 : Mobile Money (5 applications) */}
          <div className="lg:col-span-8 bg-[#0E121B] dark:bg-[#0E121B] light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                    <Smartphone className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div>
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-wider">
                      Mode 2
                    </span>
                    <h3 className="text-2xl font-bold text-white dark:text-white light:text-slate-950">
                      Mobile Money Mauritanie
                    </h3>
                  </div>
                </div>

                <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 hidden sm:inline-block">
                  5 Applications
                </span>
              </div>

              <p className="text-sm text-slate-400 mb-6">
                {isAr
                  ? 'اضغط على زر التطبيق الذي تستخدمه للتواصل المباشر مع رقم واتساب الإدارة وإتمام الدفع فوراً :'
                  : 'Cliquez sur votre application pour ouvrir directement WhatsApp avec le numéro de compte admin :'}
              </p>

              {/* 5 Mobile Apps Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {mobileApps.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 hover:border-[#EE840E] transition-all flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${app.color} text-white font-black text-xs flex items-center justify-center shadow-md`}>
                          {app.logoLetter}
                        </div>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${app.badgeBg}`}>
                          {app.name}
                        </span>
                      </div>

                      <h4 className="font-bold text-white dark:text-white light:text-slate-950 text-sm">
                        {app.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mb-4">
                        {app.bank}
                      </p>
                    </div>

                    <a
                      href={getWaPaymentLink(app.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-white text-xs font-black transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{isAr ? `دفع عبر ${app.name}` : `Payer par ${app.name}`}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
