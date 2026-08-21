'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Zap, Shield, Bike, Clock, Award } from 'lucide-react';
import { useLocale } from 'next-intl';

interface Slide {
  id: number;
  image: string;
  badge: { fr: string; ar: string; en: string };
  title: { fr: string; ar: string; en: string };
  subtitle: { fr: string; ar: string; en: string };
  highlight: { fr: string; ar: string; en: string };
}

const SLIDES: Slide[] = [
  {
    id: 1,
    image: '/images/hero-courier.jpg',
    badge: {
      fr: '⚡ Livraison Express < 45 min',
      ar: '⚡ توصيل فوري خلال أقل من 45 دقيقة',
      en: '⚡ Express Delivery < 45 min',
    },
    title: {
      fr: 'Courssiers Géolocalisés en Temps Réel',
      ar: 'مناديب متصلون ومزودون بنظام التتبع المباشر',
      en: 'Real-Time GPS Tracked Couriers',
    },
    subtitle: {
      fr: 'Déplacement instantané et sécurisé dans tous les quartiers de Nouakchott.',
      ar: 'تنقل سريع وآمن يغطي كافة مقاطعات وأحياء العاصمة نواكشوط.',
      en: 'Instant and secure transit across all Nouakchott districts.',
    },
    highlight: {
      fr: 'Délai garanti',
      ar: 'وقت مضمون',
      en: 'Guaranteed time',
    },
  },
  {
    id: 2,
    image: '/images/slider-handover.jpg',
    badge: {
      fr: '🤝 Service Client & Satisfaction 99.4%',
      ar: '🤝 خدمة زبناء ممتازة ورضا بنسبة 99.4%',
      en: '🤝 Customer Satisfaction 99.4%',
    },
    title: {
      fr: 'Remise en Mains Propres avec Sourire',
      ar: 'تسليم يدوي موثوق مع التحقق والتأكيد',
      en: 'Direct Hand-to-Hand Delivery with Care',
    },
    subtitle: {
      fr: 'Paiement à la livraison par Cash ou Mobile Money (Bankily, Masrvi, Sedad...).',
      ar: 'الدفع عند الاستلام نقداً أو عبر التطبيقات البنكية (بنكيلي، مصريفي، سداد...).',
      en: 'Pay on delivery with Cash or Mobile Money (Bankily, Masrvi, Sedad...).',
    },
    highlight: {
      fr: 'Paiement facile',
      ar: 'دفع سلس',
      en: 'Easy Payment',
    },
  },
  {
    id: 3,
    image: '/images/slider-dispatch.jpg',
    badge: {
      fr: '🏢 Flotte & Hub Logistique Moderne',
      ar: '🏢 أسطول حديث ومركز عمليات لوجستي متطور',
      en: '🏢 Modern Fleet & Logistics Hub',
    },
    title: {
      fr: '120+ Motos Prêtes au Départ Immédiat',
      ar: 'أكثر من 120 دراجة نارية جاهزة للانطلاق فوراً',
      en: '120+ Motorbikes Ready for Instant Dispatch',
    },
    subtitle: {
      fr: 'Routage intelligent pour éviter les embouteillages aux carrefours clés de Nouakchott.',
      ar: 'توجيه ذكي لتفادي الازدحام عند المحاور والملتقيات الحيوية في نواكشوط.',
      en: 'Smart routing to bypass traffic jams across Nouakchott key junctions.',
    },
    highlight: {
      fr: 'Flotte dédiée',
      ar: 'أسطول مخصص',
      en: 'Dedicated fleet',
    },
  },
];

export default function ImageSlider() {
  const locale = useLocale();
  const isAr = locale === 'ar';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      prevSlide();
    }
  };

  const currentSlide = SLIDES[currentIndex];

  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-[#0E121B] group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Aspect Ratio Container */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/9] w-full">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title.fr}
                fill
                priority={idx === 0}
                className="object-cover transition-transform duration-1000 scale-100 group-hover:scale-105"
              />
              {/* Vignette & Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/70 via-transparent to-[#05070B]/40" />

              {/* Slide Content Caption */}
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-20 text-start">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 border border-orange-500/40 backdrop-blur-md text-xs font-bold text-[#EE840E] mb-3">
                  {isAr
                    ? slide.badge.ar
                    : locale === 'en'
                    ? slide.badge.en
                    : slide.badge.fr}
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white tracking-tight drop-shadow-md">
                  {isAr
                    ? slide.title.ar
                    : locale === 'en'
                    ? slide.title.en
                    : slide.title.fr}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-xl line-clamp-2 drop-shadow">
                  {isAr
                    ? slide.subtitle.ar
                    : locale === 'en'
                    ? slide.subtitle.en
                    : slide.subtitle.fr}
                </p>
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/60 hover:bg-[#EE840E] text-white hover:text-black border border-white/10 backdrop-blur-md transition-all duration-200 opacity-80 hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 rtl-flip" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/60 hover:bg-[#EE840E] text-white hover:text-black border border-white/10 backdrop-blur-md transition-all duration-200 opacity-80 hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 rtl-flip" />
        </button>

        {/* Dots Pagination */}
        <div className="absolute bottom-3 right-6 sm:bottom-4 sm:right-8 z-30 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex
                  ? 'w-6 bg-[#EE840E]'
                  : 'w-2 bg-slate-500 hover:bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
