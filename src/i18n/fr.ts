import type { Dictionary } from "./types";

export const fr: Dictionary = {
  locale: "fr",
  seo: {
    title: "B&T Art Studio — atelier d’objets faits main",
    description:
      "Exposition de l’atelier B&T Art Studio : lustres, peintures, murs de pierre et cache-pots en matières texturées.",
  },
  brand: {
    name: "B&T Art Studio",
    tagline: "atelier d’objets faits main",
  },
  nav: {
    directions: "Directions",
    gallery: "Exposition",
    breakdown: "Anatomie",
    video: "Vidéo",
    contact: "Contact",
  },
  ui: {
    skip: "Aller à l’exposition",
    menu: "Ouvrir le menu",
    close: "Fermer",
    language: "Langue",
    prev: "Précédent",
    next: "Suivant",
    openWork: "Ouvrir la fiche de l’œuvre",
    openVideo: "Regarder la vidéo",
    scroll: "Faire défiler",
  },
  hero: {
    eyebrow: "Atelier d’objets faits main · 2024—2026",
    titleTop: "Matière",
    titleAccent: "façonnée",
    lead: "Lustres, peintures, murs de pierre et cache-pots. Des pièces assemblées à la main dans des matières qui gardent la trace de l’outil.",
    meta: ["10 œuvres", "4 directions", "2024—2026"],
    ctaGallery: "Voir l’exposition",
    ctaVideo: "Vidéos des œuvres",
    featuredLabel: "01 — Lustre « Tectonique », 2026",
    stamp: "FAIT MAIN · B&T ART STUDIO · ",
  },
  ticker: ["Luminaires", "Peinture", "Murs de pierre", "Cache-pots", "Matière façonnée"],
  manifest: {
    label: "00 — À propos de l’atelier",
    statement:
      "L’atelier travaille le volume, la *matière* et la *lumière*. Mousse, plâtre, métal et pigment deviennent lustres, panneaux et toiles — *couche après couche*.",
    note: "Aucune surface n’est ici accidentelle : chaque relief, chaque coupe et chaque touche garde la marque de la main.",
    columns: [
      {
        title: "Matière",
        text: "Mousse, plâtre, métal, bois, toile et pigment. Le support décide du comportement de la forme.",
      },
      {
        title: "Savoir-faire",
        text: "Découpe, moulage, enduit, ponçage et peinture. Les traces de l’outil font partie de l’œuvre.",
      },
      {
        title: "Exposition",
        text: "Dix œuvres en quatre directions, montrées comme un seul flux : de la lumière à la peinture et retour.",
      },
    ],
  },
  directions: {
    label: "01 — Directions",
    title: "Quatre",
    titleAccent: "directions",
    description:
      "Des lustres aux reliefs muraux. Chaque direction a sa matière, son échelle et sa façon de travailler la surface.",
    hint: "Faites défiler — la ligne avance horizontalement",
    openHint: "Montrer dans l’exposition",
    endCardIndex: "05",
    endCardTitle: "Toute l’exposition",
    endCardText: "Réunir les dix œuvres dans un même flux.",
    endCardCta: "Ouvrir l’exposition",
  },
  gallery: {
    label: "02 — Exposition",
    title: "Œuvres",
    titleAccent: "choisies",
    description:
      "Dix œuvres de 2024 à 2026. Ouvrez une fiche pour voir les dimensions, les matériaux, les composants et la description.",
    filterLabel: "Direction",
    all: "Toutes",
    shownPrefix: "Affichées",
    modal: {
      about: "À propos de l’œuvre",
      size: "Dimensions",
      materials: "Matériaux",
      components: "Composants",
      genre: "Genre",
      year: "Année",
      category: "Direction",
    },
  },
  breakdown: {
    label: "03 — Anatomie de l’œuvre",
    title: "Comment il est assemblé",
    titleAccent: "« Tectonique »",
    lead: "Le lustre se compose de quatre parties essentielles. Cliquez sur un point de l’image ou choisissez un composant dans la liste.",
    hint: "Cliquez sur les points de l’image",
    listLabel: "Composants",
    caption: "Lustre « Tectonique » · 2026",
    hotspots: {
      axis: {
        title: "Axe lumineux",
        text: "Trois sphères chaudes sur une même verticale : celle du haut se niche au cœur des pétales, celle du bas pend sur une attache séparée. La lumière traverse les diffuseurs mats et se rassemble en une tache douce.",
      },
      petals: {
        title: "Pétales",
        text: "Huit plaques moulées s’ouvrent autour de l’axe. Les nervures sont creusées et patinées à la main : chaque pétale porte donc un dessin différent.",
      },
      suspension: {
        title: "Suspension",
        text: "Deux fins câbles métalliques se rejoignent dans la coupelle de plafond. Cet ensemble porte la structure et fixe la hauteur de suspension.",
      },
      lower: {
        title: "Étage inférieur",
        text: "Trois sphères à des hauteurs différentes prolongent l’axe vers le bas. Elles diffusent une lumière chaude sous le lustre et équilibrent les grands pétales.",
      },
    },
  },
  fragments: {
    label: "Fragments",
    aria: "Fragments des œuvres en gros plan",
  },
  video: {
    label: "04 — Vidéo",
    title: "Les œuvres",
    titleAccent: "en mouvement",
    description:
      "Des tournages à l’atelier et des vidéos courtes : assemblage des luminaires, reliefs en mousse et peintures en gros plan.",
    youtubeLabel: "YouTube",
    youtubeNote: "Vidéos des œuvres",
    youtubeCta: "Voir sur YouTube",
    tiktokLabel: "TikTok",
    tiktokNote: "Vidéos courtes",
    tiktokCta: "Voir sur TikTok",
    items: {
      y1: { title: "Assemblage de « Méridien »", meta: "YouTube · vidéo de l’œuvre" },
      y2: { title: "Relief de « La Falaise » : du bloc à la matière", meta: "YouTube · vidéo de l’œuvre" },
      t1: { title: "Les couches de « Halo »", meta: "TikTok · vidéo courte" },
      t2: { title: "La matière de « Strate » en gros plan", meta: "TikTok · vidéo courte" },
    },
  },
  contact: {
    label: "05 — Contact",
    title: "Écrire à",
    titleAccent: "l’atelier",
    text: "Utilisez le canal qui vous convient. L’atelier lit les messages.",
    cardTitle: "Canaux et réseaux",
    cardText: "Les vidéos des œuvres et de courtes notes paraissent sur YouTube, TikTok et Telegram.",
    socialsLabel: "Réseaux",
    channels: {
      telegram: { label: "Telegram", note: "Message" },
      whatsapp: { label: "WhatsApp", note: "Message" },
      email: { label: "E-mail", note: "Lettre" },
    },
    socials: {
      youtube: { note: "Vidéos des œuvres" },
      tiktok: { note: "Vidéos courtes" },
      telegram: { note: "Notes de l’atelier" },
    },
  },
  footer: {
    demoNotice:
      "Version de démonstration : les titres des œuvres, les images, les vidéos et les contacts sont des exemples à remplacer.",
    rights: "Atelier d’objets faits main",
    top: "Vers le haut",
  },
  categories: {
    light: {
      label: "Luminaires",
      description: "Lustres suspendus où pétales, anneaux et strates rassemblent une lumière chaude.",
    },
    painting: {
      label: "Peinture",
      description: "Toiles abstraites : couleur, rythme et ligne construits en plusieurs couches de pigment.",
    },
    walls: {
      label: "Murs de pierre",
      description: "Panneaux en relief en mousse, texture de pierre, d’argile et d’ardoise.",
    },
    planters: {
      label: "Cache-pots",
      description: "Formes massives en mousse : base légère et surface pierreuse.",
    },
  },
  works: {
    tektonika: {
      kind: "Lustre",
      title: "Tectonique",
      genre: "Luminaire spatial",
      size: "Ø 980 × 1 260 mm",
      materials: "Plastique moulé, plâtre, sable de quartz, métal",
      components: [
        "Huit pétales moulés",
        "Six diffuseurs mats",
        "Structure et câbles en métal",
        "Coupelle de plafond",
      ],
      description:
        "Un lustre suspendu construit autour d’un axe lumineux. Huit pétales s’ouvrent vers l’extérieur et révèlent trois diffuseurs en haut et trois en bas ; chaque pétale est travaillé à la main.",
      alt: "Lustre « Tectonique » : huit pétales texturés s’ouvrent autour d’un axe lumineux avec six sphères chaudes.",
    },
    utes: {
      kind: "Panneau",
      title: "La Falaise",
      genre: "Panneau en relief",
      size: "1 800 × 1 200 × 110 mm",
      materials: "Mousse, plâtre, sable de quartz, acrylique, pigments",
      components: [
        "Huit arêtes verticales",
        "Deux blocs arrondis",
        "Base en mousse",
        "Couche de plâtre sablé",
      ],
      description:
        "Un panneau en relief aux arêtes verticales, avec deux blocs arrondis à la base. Chaque élément est taillé dans la mousse, enduit de plâtre et de sable, puis teinté comme un grès clair.",
      alt: "Panneau « La Falaise » : arêtes verticales couleur grès et deux blocs arrondis à la base.",
    },
    "sloi-tishiny": {
      kind: "Tableau",
      title: "Couches de silence",
      genre: "Peinture abstraite",
      size: "900 × 1 150 mm",
      materials: "Toile, acrylique, enduit, pigment",
      components: [
        "Une toile",
        "Trois couches de peinture",
        "Touches texturées au couteau",
        "Bord de toile apprêté",
      ],
      description:
        "Le tableau repose sur une alternance lente de bandes chaudes et froides. La peinture est posée en larges touches, laissant apparaître l’apprêt entre les couches.",
      alt: "Tableau « Couches de silence » : bandes ocre et terracotta sur fond gris-beige.",
    },
    opora: {
      kind: "Cache-pot",
      title: "L’Appui",
      genre: "Cache-pot sur pied",
      size: "420 × 420 × 560 mm",
      materials: "Mousse, plâtre, sable de quartz, acrylique",
      components: [
        "Corps en mousse",
        "Réserve intérieure cachée",
        "Enduit façon pierre claire",
        "Fissures et éclats taillés à la main",
      ],
      description:
        "Un cache-pot en forme de coupe haute sur un socle massif. Le corps en mousse est enduit comme une pierre claire ; le récipient intérieur reste invisible.",
      alt: "Cache-pot « L’Appui » : haut corps sable clair aux fissures en relief, avec un pot en terre cuite et des branches à l’intérieur.",
    },
    meridian: {
      kind: "Lustre",
      title: "Méridien",
      genre: "Suspension",
      size: "1 100 × 140 × 520 mm",
      materials: "Plastique moulé, plâtre, sable de quartz, métal",
      components: [
        "Corps allongé en plâtre",
        "Deux câbles métalliques",
        "Ligne lumineuse sur le bord inférieur",
        "Fixations au plafond",
      ],
      description:
        "Un luminaire horizontal en forme de lame, suspendu par deux câbles. La lumière descend en un bandeau doux ; le jour, le corps en plâtre se lit comme un relief.",
      alt: "Lustre « Méridien » : lame lumineuse allongée suspendue par deux fins câbles au-dessus d’une table.",
    },
    "severny-veter": {
      kind: "Tableau",
      title: "Vent du nord",
      genre: "Peinture abstraite",
      size: "1 200 × 900 mm",
      materials: "Toile, acrylique, couteau, pigment, cadre en chêne",
      components: [
        "Une toile",
        "Six couches d’acrylique",
        "Touches diagonales au couteau",
        "Glacis ocre",
      ],
      description:
        "Une composition abstraite dans une gamme froide de bleus et de turquoise. Des touches diagonales claires traversent les vagues sombres, tandis que les accents ocre et terracotta retiennent le mouvement.",
      alt: "Tableau « Vent du nord » : vagues bleu-turquoise traversées de touches diagonales claires et d’accents ocre.",
    },
    grot: {
      kind: "Cache-pot",
      title: "Grotte",
      genre: "Cache-pot coupe",
      size: "460 × 460 × 280 mm",
      materials: "Mousse, plâtre, sable de quartz, acrylique",
      components: [
        "Corps rond en mousse",
        "Réserve intérieure cachée",
        "Surface texturée façon pierre claire",
        "Patine à la main",
      ],
      description:
        "Un cache-pot bas en forme de coupe arrondie. Le corps en mousse est couvert d’un plâtre texturé, fissuré et éclaté ; le bord reste volontairement irrégulier.",
      alt: "Cache-pot « Grotte » : coupe claire et arrondie portant de grandes feuilles vertes.",
    },
    plast: {
      kind: "Panneau",
      title: "Strate",
      genre: "Panneau en relief",
      size: "900 × 1 500 × 80 mm",
      materials: "Mousse, plâtre, sable de quartz, acrylique, pigments",
      components: [
        "Base en mousse",
        "Douze strates horizontales",
        "Couche de plâtre sablé",
        "Patine acrylique",
      ],
      description:
        "Un panneau en relief fait de strates horizontales. Les bandes claires, terracotta et grises alternent comme des couches de roche ; fissures et éclats sont taillés à la main.",
      alt: "Panneau « Strate » : strates horizontales de pierre claire, de terracotta et d’ardoise grise.",
    },
    oreol: {
      kind: "Lustre",
      title: "Halo",
      genre: "Luminaire annulaire",
      size: "Ø 1 060 × 1 320 mm",
      materials: "Anneau moulé, plâtre, métal, acrylique",
      components: [
        "Corps annulaire moulé",
        "Couronne en plâtre rainurée",
        "Sept sphères-diffuseurs suspendues",
        "Deux câbles métalliques",
      ],
      description:
        "Un lustre annulaire au large rebord texturé. Une lumière chaude court le long du bord intérieur de l’anneau, tandis que sept sphères à différentes hauteurs prolongent la forme vers le bas.",
      alt: "Lustre « Halo » : large anneau texturé à la lumière chaude et sept sphères suspendues.",
    },
    "liniya-berega": {
      kind: "Tableau",
      title: "Ligne de rivage",
      genre: "Paysage abstrait",
      size: "1 000 × 700 mm",
      materials: "Toile, acrylique, pigment, cadre en chêne",
      components: [
        "Une toile",
        "Cinq couches de peinture",
        "Touches au couteau",
        "Cadre caisse en chêne",
      ],
      description:
        "Un rivage minimal : ciel clair, bande de mer gris-bleu, banc de sable et fine ligne terracotta de ressac.",
      alt: "Tableau « Ligne de rivage » : ciel clair, mer turquoise, sable et ligne de ressac terracotta dans un cadre en chêne.",
    },
  },
};
