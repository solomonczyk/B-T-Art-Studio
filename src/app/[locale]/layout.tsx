import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { fontVariables } from "@/app/fonts";
import "../globals.css";
import { defaultLocale, getDictionary, isLocale, localeMeta, locales } from "@/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://bt-art-studio.example";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const meta = localeMeta[locale];
  const path = `/${locale}`;

  return {
    metadataBase: new URL(siteUrl),
    title: dict.seo.title,
    description: dict.seo.description,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((code) => [localeMeta[code].htmlLang, `/${code}`])),
        "x-default": `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: dict.brand.name,
      locale: meta.ogLocale,
      url: path,
      title: dict.seo.title,
      description: dict.seo.description,
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: dict.seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.title,
      description: dict.seo.description,
      images: ["/og.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={localeMeta[locale].htmlLang}>
      <body className={fontVariables}>{children}</body>
    </html>
  );
}
