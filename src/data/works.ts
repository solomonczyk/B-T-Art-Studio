/**
 * Общие (непереводимые) данные работ: id, год, изображения и их пропорции.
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

/** Обложки направлений — портретные карточки 4:5 (кадрируются через object-cover). */
export const categoriesBase: CategoryBase[] = [
  {
    id: "light",
    index: "01",
    image: "/works/cellulose-pendant/01-dome-light.webp",
    width: 1200,
    height: 1500,
  },
  {
    id: "painting",
    index: "02",
    image: "/works/botanical-triptych/01-monstera.webp",
    width: 1200,
    height: 1500,
  },
  {
    id: "walls",
    index: "03",
    image: "/works/stone-relief/01-niche.webp",
    width: 1200,
    height: 1500,
  },
  {
    id: "planters",
    index: "04",
    image: "/works/planter-wave/01-wave.webp",
    width: 1200,
    height: 1500,
  },
];

export const workIds = [
  "cellulose-pendant",
  "emotion",
  "stone-relief",
  "planter-slab",
  "botanical-triptych",
  "planter-boulder",
  "bottom-of-the-universe",
  "planter-monolith",
  "comet",
  "planter-bowl",
  "planter-wave",
  "milky-drift",
] as const;

export type WorkId = (typeof workIds)[number];

export interface WorkImage {
  src: string;
  width: number;
  height: number;
}

export interface WorkBase {
  id: WorkId;
  number: string;
  category: CategoryId;
  year: string;
  /** Первое изображение — обложка работы. */
  images: WorkImage[];
}

const dir = (id: WorkId) => `/works/${id}`;

function workImages(id: WorkId, files: [string, number, number][]): WorkImage[] {
  return files.map(([file, width, height]) => ({
    src: `${dir(id)}/${file}`,
    width,
    height,
  }));
}

export const worksBase: WorkBase[] = [
  {
    id: "cellulose-pendant",
    number: "01",
    category: "light",
    year: "2026",
    images: workImages("cellulose-pendant", [
      ["01-dome-light.webp", 1152, 864],
      ["02-dark-dome.webp", 1152, 864],
      ["03-light-group.webp", 1152, 864],
      ["04-dark-group.webp", 1152, 864],
      ["05-linear.webp", 1152, 864],
    ]),
  },
  {
    id: "emotion",
    number: "02",
    category: "painting",
    year: "2026",
    images: workImages("emotion", [
      ["01-interior.webp", 1402, 1122],
      ["02-dimensions.webp", 1402, 1122],
    ]),
  },
  {
    id: "stone-relief",
    number: "03",
    category: "walls",
    year: "2026",
    images: workImages("stone-relief", [
      ["01-niche.webp", 735, 985],
      ["02-living-room.webp", 1024, 1024],
      ["03-slate.webp", 736, 1104],
      ["04-interior.webp", 736, 981],
      ["05-process.webp", 736, 736],
    ]),
  },
  {
    id: "planter-slab",
    number: "04",
    category: "planters",
    year: "2026",
    images: workImages("planter-slab", [["01-slab.webp", 735, 420]]),
  },
  {
    id: "botanical-triptych",
    number: "05",
    category: "painting",
    year: "2026",
    images: workImages("botanical-triptych", [
      ["01-monstera.webp", 918, 1280],
      ["02-palm-leaf.webp", 996, 1280],
      ["03-orchid.webp", 960, 1280],
      ["04-palm-detail.webp", 960, 1280],
      ["05-orchid-detail.webp", 960, 1280],
      ["06-bedroom.webp", 1152, 864],
      ["07-cafe.webp", 1280, 720],
      ["08-lounge.webp", 1280, 720],
      ["09-restaurant.webp", 1280, 720],
      ["10-office.webp", 1280, 720],
    ]),
  },
  {
    id: "planter-boulder",
    number: "06",
    category: "planters",
    year: "2026",
    images: workImages("planter-boulder", [["01-boulder.webp", 736, 920]]),
  },
  {
    id: "bottom-of-the-universe",
    number: "07",
    category: "painting",
    year: "2026",
    images: workImages("bottom-of-the-universe", [
      ["01-full.webp", 1280, 960],
      ["02-easel.webp", 1280, 960],
      ["03-view.webp", 960, 1280],
      ["04-detail-01.webp", 960, 1280],
      ["05-detail-02.webp", 960, 1280],
      ["06-detail-03.webp", 960, 1280],
    ]),
  },
  {
    id: "planter-monolith",
    number: "08",
    category: "planters",
    year: "2026",
    images: workImages("planter-monolith", [["01-monolith.webp", 736, 736]]),
  },
  {
    id: "comet",
    number: "09",
    category: "painting",
    year: "2026",
    images: workImages("comet", [["01-comet.webp", 960, 1280]]),
  },
  {
    id: "planter-bowl",
    number: "10",
    category: "planters",
    year: "2026",
    images: workImages("planter-bowl", [["01-bowl.webp", 736, 1308]]),
  },
  {
    id: "planter-wave",
    number: "11",
    category: "planters",
    year: "2026",
    images: workImages("planter-wave", [["01-wave.webp", 735, 919]]),
  },
  {
    id: "milky-drift",
    number: "12",
    category: "painting",
    year: "2026",
    images: workImages("milky-drift", [
      ["01-living-room.webp", 1152, 864],
      ["02-bedroom.webp", 1152, 864],
      ["03-dining-room.webp", 1152, 864],
    ]),
  },
];

/** Обложка работы (первое изображение). */
export function coverOf(work: WorkBase): WorkImage {
  return work.images[0];
}

export const hotspotIds = ["wave", "temperature", "edge", "frame"] as const;
export type HotspotId = (typeof hotspotIds)[number];

export const breakdownBase: {
  workId: WorkId;
  hotspots: { id: HotspotId; x: number; y: number }[];
} = {
  workId: "emotion",
  hotspots: [
    { id: "wave", x: 53.2, y: 30.6 },
    { id: "temperature", x: 46.5, y: 19.5 },
    { id: "edge", x: 53.8, y: 54.6 },
    { id: "frame", x: 67.2, y: 44 },
  ],
};

export interface FragmentItem {
  workId: WorkId;
  imageIndex: number;
}

/** Два бегущих ряда фрагментов в секции «Фрагменты» (работа + индекс фото). */
export const fragmentRows: FragmentItem[][] = [
  [
    { workId: "emotion", imageIndex: 0 },
    { workId: "cellulose-pendant", imageIndex: 4 },
    { workId: "botanical-triptych", imageIndex: 4 },
    { workId: "planter-wave", imageIndex: 0 },
    { workId: "stone-relief", imageIndex: 0 },
  ],
  [
    { workId: "bottom-of-the-universe", imageIndex: 5 },
    { workId: "planter-boulder", imageIndex: 0 },
    { workId: "comet", imageIndex: 0 },
    { workId: "cellulose-pendant", imageIndex: 2 },
    { workId: "milky-drift", imageIndex: 1 },
  ],
];
