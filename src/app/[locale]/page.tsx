import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PriceSimulator from '@/components/PriceSimulator';
import PricingCards from '@/components/PricingCards';
import CoverageMap from '@/components/CoverageMap';
import PaymentMethods from '@/components/PaymentMethods';
import RecruitmentForm from '@/components/RecruitmentForm';
import Footer from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] text-slate-100 selection:bg-[#EE840E] selection:text-black">
      <Header />
      <main className="flex-1">
        <Hero />
        <PriceSimulator />
        <PricingCards />
        <CoverageMap />
        <PaymentMethods />
        <RecruitmentForm />
      </main>
      <Footer />
    </div>
  );
}
