'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { Globe } from 'lucide-react';
import { useTransition } from 'react';

const languages = [
  { code: 'fr', label: 'FR', fullLabel: 'Français' },
  { code: 'ar', label: 'العربية', fullLabel: 'العربية' },
  { code: 'en', label: 'EN', fullLabel: 'English' },
] as const;

export default function LanguageSwitcher() {
  const currentLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale: 'fr' | 'ar' | 'en') => {
    if (newLocale === currentLocale) return;
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className="flex items-center gap-1 bg-slate-900/80 border border-slate-800 rounded-full p-1 shadow-inner backdrop-blur-md">
      <div className="px-2 text-slate-400">
        <Globe className="w-4 h-4 text-[#EE840E]" />
      </div>
      <div className="flex items-center gap-1">
        {languages.map((lang) => {
          const isActive = currentLocale === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              disabled={isPending}
              aria-label={`Switch to ${lang.fullLabel}`}
              className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#EE840E] text-black font-bold shadow-md shadow-orange-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {lang.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
