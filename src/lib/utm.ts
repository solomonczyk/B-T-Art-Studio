/**
 * UTM-разметка исходящих ссылок с сайта на внешние площадки.
 * Позволяет отличать переходы из сайта в статистике YouTube/TikTok/Instagram/Telegram.
 */
const UTM_SOURCE = "site";
const UTM_MEDIUM = "social";
const UTM_CAMPAIGN = "portfolio";

export function withUtm(href: string, campaign: string = UTM_CAMPAIGN): string {
  try {
    const url = new URL(href);
    if (url.protocol !== "http:" && url.protocol !== "https:") return href;
    if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", UTM_SOURCE);
    if (!url.searchParams.has("utm_medium")) url.searchParams.set("utm_medium", UTM_MEDIUM);
    if (!url.searchParams.has("utm_campaign")) url.searchParams.set("utm_campaign", campaign);
    return url.toString();
  } catch {
    return href;
  }
}
