'use client';

import { useTheme } from './ThemeProvider';
import { Sun, Moon, Laptop } from 'lucide-react';
import { useLocale } from 'next-intl';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const locale = useLocale();
  const isAr = locale === 'ar';

  const modes = [
    {
      id: 'light' as const,
      icon: Sun,
      label: isAr ? 'فاتح' : 'Clair',
      title: isAr ? 'الوضع الفاتح' : 'Mode Clair',
    },
    {
      id: 'dark' as const,
      icon: Moon,
      label: isAr ? 'داكن' : 'Sombre',
      title: isAr ? 'الوضع الداكن' : 'Mode Sombre',
    },
    {
      id: 'auto' as const,
      icon: Laptop,
      label: isAr ? 'تلقائي' : 'Auto',
      title: isAr ? 'تلقائي حسب الجهاز' : 'Mode Automatique',
    },
  ];

  return (
    <div
      className="inline-flex items-center p-1 rounded-full bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-200 border border-slate-800 dark:border-slate-800 light:border-slate-300 shadow-inner"
      role="group"
      aria-label="Theme mode switcher"
    >
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = theme === mode.id;

        return (
          <button
            key={mode.id}
            type="button"
            onClick={() => setTheme(mode.id)}
            title={mode.title}
            aria-pressed={isActive}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-[#EE840E] text-black shadow-md shadow-orange-500/20 font-black'
                : 'text-slate-400 hover:text-white dark:hover:text-white light:hover:text-slate-900'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span className="hidden sm:inline-block">{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}
