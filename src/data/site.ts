/**
 * Контакты, ссылки на каналы и видео.
 * Телефон, почта и соцсети — настоящие; карточки видео пока демонстрационные
 * (постеры и подписи — заглушки, ссылки ведут на реальные каналы).
 */

export const contactChannels = [
  {
    id: "telegram",
    href: "https://t.me/bt_art_studio_bot",
    handle: "@bt_art_studio_bot",
  },
  {
    id: "whatsapp",
    href: "https://wa.me/381628633487",
    handle: "+381 62 863 3487",
  },
  {
    id: "email",
    href: "mailto:bt.art.studio1@gmail.com",
    handle: "bt.art.studio1@gmail.com",
  },
] as const;

export type ContactChannelId = (typeof contactChannels)[number]["id"];

export const socialLinks = [
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCxqza1ZvRQQ3z7x1vw00bhQ",
    handle: "@bt_art_studio",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@bt_art_studio",
    handle: "@bt_art_studio",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/bt.art.studio1/",
    handle: "@bt.art.studio1",
  },
  {
    id: "telegram",
    label: "Telegram",
    href: "https://t.me/bt_art_studio_bot",
    handle: "@bt_art_studio_bot",
  },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];

export const videoItems = [
  {
    id: "y1",
    platform: "youtube",
    href: "https://www.youtube.com/channel/UCxqza1ZvRQQ3z7x1vw00bhQ",
    poster: "/works/cellulose-pendant/01-dome-light.webp",
    width: 1152,
    height: 864,
  },
  {
    id: "y2",
    platform: "youtube",
    href: "https://www.youtube.com/channel/UCxqza1ZvRQQ3z7x1vw00bhQ",
    poster: "/works/stone-relief/05-process.webp",
    width: 736,
    height: 736,
  },
  {
    id: "t1",
    platform: "tiktok",
    href: "https://www.tiktok.com/@bt_art_studio",
    poster: "/works/emotion/02-dimensions.webp",
    width: 1402,
    height: 1122,
  },
  {
    id: "t2",
    platform: "tiktok",
    href: "https://www.tiktok.com/@bt_art_studio",
    poster: "/works/botanical-triptych/06-bedroom.webp",
    width: 1152,
    height: 864,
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
