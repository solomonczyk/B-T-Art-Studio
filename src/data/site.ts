/**
 * Контакты, ссылки на каналы и видео.
 * Все значения ниже — демонстрационные заглушки. Замените их на настоящие.
 */

export const contactChannels = [
  {
    id: "telegram",
    href: "https://t.me/bt_art_studio",
    handle: "@bt_art_studio",
  },
  {
    id: "whatsapp",
    href: "https://wa.me/79000000000",
    handle: "+7 900 000-00-00",
  },
  {
    id: "email",
    href: "mailto:hello@bt-art-studio.example",
    handle: "hello@bt-art-studio.example",
  },
] as const;

export type ContactChannelId = (typeof contactChannels)[number]["id"];

export const socialLinks = [
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@bt-art-studio",
    handle: "@bt-art-studio",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@bt-art-studio",
    handle: "@bt-art-studio",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/bt_art_studio",
    handle: "@bt_art_studio",
  },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];

export const videoItems = [
  {
    id: "y1",
    platform: "youtube",
    href: "https://www.youtube.com/@bt-art-studio",
    poster: "/works/meridian.webp",
    width: 1400,
    height: 1050,
  },
  {
    id: "y2",
    platform: "youtube",
    href: "https://www.youtube.com/@bt-art-studio",
    poster: "/works/utes.webp",
    width: 1400,
    height: 1050,
  },
  {
    id: "t1",
    platform: "tiktok",
    href: "https://www.tiktok.com/@bt-art-studio",
    poster: "/works/oreol.webp",
    width: 1200,
    height: 1500,
  },
  {
    id: "t2",
    platform: "tiktok",
    href: "https://www.tiktok.com/@bt-art-studio",
    poster: "/works/plast.webp",
    width: 1200,
    height: 1500,
  },
] as const;

export type VideoItemId = (typeof videoItems)[number]["id"];

export const navItems = [
  { id: "directions", href: "#directions" },
  { id: "gallery", href: "#gallery" },
  { id: "breakdown", href: "#breakdown" },
  { id: "video", href: "#video" },
  { id: "contact", href: "#contact" },
] as const;

export const sectionIds = {
  top: "top",
  directions: "directions",
  gallery: "gallery",
  breakdown: "breakdown",
  video: "video",
  contact: "contact",
} as const;
