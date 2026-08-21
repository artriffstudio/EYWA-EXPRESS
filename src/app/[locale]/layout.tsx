import type { Metadata } from 'next';
import { Inter, Tajawal } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation';
import { ThemeProvider } from '@/components/ThemeProvider';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === 'ar';
  const isEn = locale === 'en';

  const title = isAr
    ? 'إيوا إكسبريس | خدمة التوصيل السريع والتوظيف في نواكشوط'
    : isEn
    ? "EYWA EXPRESS | Express Delivery & Courier Recruitment in Nouakchott"
    : "EYWA EXPRESS | Livraison Express & Recrutement Livreur à Nouakchott";

  const description = isAr
    ? 'الخدمة الأولى للتوصيل السريع في نواكشوط، موريتانيا في أقل من ساعة. انضم إلى فريق المناديب واطلب توصيلتك الفورية.'
    : isEn
    ? "Nouakchott's premier express delivery service under 1 hour. Join our courier team or order instant delivery across Mauritania's capital."
    : "Service n°1 de livraison express à Nouakchott, Mauritanie en moins d'une heure. Rejoignez notre équipe de livreurs ou commandez instantanément.";

  return {
    title,
    description,
    keywords: [
      'livraison nouakchott',
      'coursier nouakchott',
      'eywa express',
      'livraison mauritanie',
      'recrutement livreur nouakchott',
      'توصيل نواكشوط',
      'مندوب توصيل موريتانيا',
      'بنكيلي',
      'مصريفي',
      'سداد',
      'بيم بنك',
      'كليك'
    ],
    authors: [{ name: "EYWA EXPRESS" }],
    creator: "EYWA EXPRESS",
    metadataBase: new URL('https://eywaxpress.mr'),
    openGraph: {
      title,
      description,
      locale: locale === 'ar' ? 'ar_MR' : locale === 'en' ? 'en_US' : 'fr_FR',
      type: 'website',
      siteName: "EYWA EXPRESS",
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    alternates: {
      languages: {
        fr: '/fr',
        ar: '/ar',
        en: '/en',
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate locale
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const isRtl = locale === 'ar';

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${tajawal.variable} ${isRtl ? 'font-tajawal' : 'font-sans'} dark`}
      suppressHydrationWarning
      style={{
        fontFamily: isRtl ? 'var(--font-tajawal), system-ui, sans-serif' : 'var(--font-inter), system-ui, sans-serif'
      }}
    >
      <body className="bg-[#05070B] dark:bg-[#05070B] light:bg-white text-slate-100 dark:text-slate-100 light:text-slate-900 min-h-screen antialiased selection:bg-[#EE840E] selection:text-black transition-colors duration-200">
        <ThemeProvider>
          <NextIntlClientProvider messages={messages} locale={locale}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
