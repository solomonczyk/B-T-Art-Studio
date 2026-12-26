import type { MetadataRoute } from "next";
import { localeMeta, locales } from "@/i18n";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://bt-art-studio.example").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((code) => [localeMeta[code].htmlLang, `${siteUrl}/${code}`]),
  );

  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
