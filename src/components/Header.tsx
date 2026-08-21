'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { MessageCircle, Menu, X, ChevronRight, Zap } from 'lucide-react';
import { CONFIG } from '@/lib/config';

export default function Header() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const isAr = locale === 'ar';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#simulateur', label: t('simulator') },
    { href: '#tarifs', label: t('pricing') },
    { href: '#zones', label: t('coverage') },
    { href: '#paiement', label: t('payment') },
    { href: '#recrutement', label: t('recruitment'), highlight: true },
  ];

  const waLink = `https://wa.me/${CONFIG.whatsappAdminNumber}?text=${encodeURIComponent(
    isAr
      ? 'مرحباً إيوا إكسبريس، أرغب في طلب خدمة توصيل سريعة.'
      : "Bonjour EYWA'XPRESS, je souhaite commander une livraison express."
  )}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#05070B]/90 dark:bg-[#05070B]/90 light:bg-white/95 backdrop-blur-xl transition-colors">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2">
          {/* 1. Left aligned Official Logo */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <Logo />
            </Link>
          </div>

          {/* 2. Desktop Navigation Menu on ONE SINGLE LINE */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 whitespace-nowrap overflow-x-auto no-scrollbar">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs xl:text-sm font-bold tracking-tight whitespace-nowrap transition-colors duration-150 py-1 ${
                  link.highlight
                    ? 'text-[#EE840E] hover:text-[#FFA843] bg-orange-500/10 px-3 py-1.5 rounded-full border border-orange-500/20'
                    : 'text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-[#EE840E] dark:hover:text-white light:hover:text-black'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* 3. Right Action Bar on ONE SINGLE LINE */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            {/* Theme Toggle (Light / Dark / Auto) */}
            <ThemeToggle />

            {/* Language Switcher (FR | AR | EN) */}
            <LanguageSwitcher />

            {/* Direct WhatsApp CTA */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-black shadow-md shadow-emerald-900/30 transition-all duration-200 hover:scale-105 cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white shrink-0" />
              <span>{tCommon('contactWhatsApp')}</span>
            </a>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center gap-1.5 sm:hidden shrink-0">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 dark:bg-slate-900 light:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-[#0E121B] dark:bg-[#0E121B] light:bg-slate-100 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          <div className="pb-2 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-bold">Thème :</span>
            <ThemeToggle />
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                link.highlight
                  ? 'bg-orange-500/10 text-[#EE840E] border border-orange-500/30'
                  : 'text-slate-200 dark:text-slate-200 light:text-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-500 rtl-flip" />
              </div>
            </a>
          ))}

          <div className="pt-2 border-t border-slate-800">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>{tCommon('contactWhatsApp')}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
