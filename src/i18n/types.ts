import type { ContactChannelId, SocialId, VideoItemId } from "@/data/site";
import type { CategoryId, HotspotId, WorkId } from "@/data/works";
import type { Locale } from "./config";

export interface PassportSection {
  title: string;
  text: string;
}

export interface WorkCopy {
  kind: string;
  title: string;
  genre: string;
  size: string;
  materials: string;
  components: string[];
  /** Паспорт работы: 4 блока с одинаковыми заголовками. */
  passport: PassportSection[];
  alt: string;
}

export interface CategoryCopy {
  label: string;
  description: string;
}

export interface Dictionary {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    directions: string;
    gallery: string;
    breakdown: string;
    video: string;
    contact: string;
  };
  ui: {
    skip: string;
    menu: string;
    close: string;
    language: string;
    prev: string;
    next: string;
    openWork: string;
    openVideo: string;
    scroll: string;
    photos: string;
    prevImage: string;
    nextImage: string;
  };
  hero: {
    eyebrow: string;
    titleTop: string;
    titleAccent: string;
    lead: string;
    meta: string[];
    ctaGallery: string;
    ctaVideo: string;
    featuredLabel: string;
    stamp: string;
  };
  ticker: string[];
  manifest: {
    label: string;
    /** Слова в *звёздочках* выделяются курсивом и цветом. */
    statement: string;
    note: string;
    columns: { title: string; text: string }[];
  };
  directions: {
    label: string;
    title: string;
    titleAccent: string;
    description: string;
    hint: string;
    openHint: string;
    endCardIndex: string;
    endCardTitle: string;
    endCardText: string;
    endCardCta: string;
  };
  gallery: {
    label: string;
    title: string;
    titleAccent: string;
    description: string;
    filterLabel: string;
    all: string;
    shownPrefix: string;
    modal: {
      about: string;
      passport: string;
      size: string;
      materials: string;
      components: string;
      genre: string;
      year: string;
      category: string;
    };
  };
  breakdown: {
    label: string;
    title: string;
    titleAccent: string;
    lead: string;
    hint: string;
    listLabel: string;
    caption: string;
    hotspots: Record<HotspotId, { title: string; text: string }>;
  };
  fragments: {
    label: string;
    aria: string;
  };
  video: {
    label: string;
    title: string;
    titleAccent: string;
    description: string;
    youtubeLabel: string;
    youtubeNote: string;
    youtubeCta: string;
    tiktokLabel: string;
    tiktokNote: string;
    tiktokCta: string;
    items: Record<VideoItemId, { title: string; meta: string }>;
  };
  contact: {
    label: string;
    title: string;
    titleAccent: string;
    text: string;
    cardTitle: string;
    cardText: string;
    socialsLabel: string;
    channels: Record<ContactChannelId, { label: string; note: string }>;
    socials: Record<SocialId, { note: string }>;
  };
  footer: {
    demoNotice: string;
    rights: string;
    top: string;
  };
  categories: Record<CategoryId, CategoryCopy>;
  works: Record<WorkId, WorkCopy>;
}
