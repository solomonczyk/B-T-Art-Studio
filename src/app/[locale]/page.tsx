import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Directions } from "@/components/Directions";
import { Footer } from "@/components/Footer";
import { Fragments } from "@/components/Fragments";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { I18nProvider } from "@/components/I18nProvider";
import { Manifest } from "@/components/Manifest";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Ticker } from "@/components/Ticker";
import { VideoChannels } from "@/components/VideoChannels";
import { WorkBreakdown } from "@/components/WorkBreakdown";
import { getDictionary, isLocale, locales } from "@/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <I18nProvider locale={locale} dict={dict}>
      <SmoothScroll />
      <a href="#gallery" className="skip-link">
        {dict.ui.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Manifest />
        <Directions />
        <Gallery />
        <WorkBreakdown />
        <Fragments />
        <VideoChannels />
        <Contact />
      </main>
      <Footer />
    </I18nProvider>
  );
}
