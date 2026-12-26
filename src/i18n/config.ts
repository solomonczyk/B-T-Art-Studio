export const locales = ["ru", "en", "sr", "fr", "uk", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";

export const localeMeta: Record<
  Locale,
  { label: string; short: string; htmlLang: string; ogLocale: string }
> = {
  ru: { label: "Русский", short: "RU", htmlLang: "ru", ogLocale: "ru_RU" },
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
  sr: { label: "Srpski", short: "SR", htmlLang: "sr-Latn", ogLocale: "sr_RS" },
  fr: { label: "Français", short: "FR", htmlLang: "fr", ogLocale: "fr_FR" },
  uk: { label: "Українська", short: "UK", htmlLang: "uk", ogLocale: "uk_UA" },
  de: { label: "Deutsch", short: "DE", htmlLang: "de", ogLocale: "de_DE" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
