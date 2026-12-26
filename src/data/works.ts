/**
 * Общие (непереводимые) данные работ: id, год, файл изображения, пропорции.
 * Тексты для каждого языка лежат в src/i18n/<locale>.ts и привязаны к этим id.
 */

export const categoryIds = ["light", "painting", "walls", "planters"] as const;
export type CategoryId = (typeof categoryIds)[number];

export interface CategoryBase {
  id: CategoryId;
  index: string;
  image: string;
  width: number;
  height: number;
}

export const categoriesBase: CategoryBase[] = [
  { id: "light", index: "01", image: "/works/oreol.webp", width: 1200, height: 1500 },
  { id: "painting", index: "02", image: "/works/sloi-tishiny.webp", width: 1200, height: 1500 },
  { id: "walls", index: "03", image: "/works/utes.webp", width: 1400, height: 1050 },
  { id: "planters", index: "04", image: "/works/opora.webp", width: 1200, height: 1500 },
];

export const workIds = [
  "tektonika",
  "utes",
  "sloi-tishiny",
  "opora",
  "meridian",
  "severny-veter",
  "grot",
  "plast",
  "oreol",
  "liniya-berega",
] as const;

export type WorkId = (typeof workIds)[number];

export interface WorkBase {
  id: WorkId;
  number: string;
  category: CategoryId;
  year: string;
  image: string;
  width: number;
  height: number;
}

export const worksBase: WorkBase[] = [
  { id: "tektonika", number: "01", category: "light", year: "2026", image: "/works/tektonika.webp", width: 1200, height: 1350 },
  { id: "utes", number: "02", category: "walls", year: "2025", image: "/works/utes.webp", width: 1400, height: 1050 },
  { id: "sloi-tishiny", number: "03", category: "painting", year: "2025", image: "/works/sloi-tishiny.webp", width: 1200, height: 1500 },
  { id: "opora", number: "04", category: "planters", year: "2026", image: "/works/opora.webp", width: 1200, height: 1500 },
  { id: "meridian", number: "05", category: "light", year: "2025", image: "/works/meridian.webp", width: 1400, height: 1050 },
  { id: "severny-veter", number: "06", category: "painting", year: "2024", image: "/works/severny-veter.webp", width: 1400, height: 1050 },
  { id: "grot", number: "07", category: "planters", year: "2025", image: "/works/grot.webp", width: 1200, height: 1200 },
  { id: "plast", number: "08", category: "walls", year: "2025", image: "/works/plast.webp", width: 1200, height: 1500 },
  { id: "oreol", number: "09", category: "light", year: "2024", image: "/works/oreol.webp", width: 1200, height: 1500 },
  { id: "liniya-berega", number: "10", category: "painting", year: "2024", image: "/works/liniya-berega.webp", width: 1400, height: 1050 },
];

export const hotspotIds = ["axis", "petals", "suspension", "lower"] as const;
export type HotspotId = (typeof hotspotIds)[number];

export const breakdownBase: {
  workId: WorkId;
  hotspots: { id: HotspotId; x: number; y: number }[];
} = {
  workId: "tektonika",
  hotspots: [
    { id: "axis", x: 50, y: 35.2 },
    { id: "petals", x: 26.5, y: 43.8 },
    { id: "suspension", x: 63.5, y: 18.5 },
    { id: "lower", x: 50, y: 67.2 },
  ],
};

/** Два бегущих ряда фрагментов в секции «Фрагменты». */
export const fragmentRows: WorkId[][] = [
  ["tektonika", "plast", "liniya-berega", "opora", "sloi-tishiny"],
  ["grot", "utes", "meridian", "oreol", "severny-veter"],
];
