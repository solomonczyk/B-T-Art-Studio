import type { Dictionary, PassportSection } from "./types";

const passportTitles = [
  "Concept et caractère",
  "Matériaux et technique",
  "Dimensions et particularités",
  "Entretien et nuances",
] as const;

const passport = (texts: [string, string, string, string]): PassportSection[] =>
  texts.map((text, index) => ({ title: passportTitles[index], text }));

export const fr: Dictionary = {
  locale: "fr",
  seo: {
    title: "B&T Art Studio — atelier d’objets faits main",
    description:
      "Exposition de l’atelier B&T Art Studio : luminaires, peintures et panneaux, reliefs rocheux et cache-pots — douze œuvres de 2026.",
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
    photos: "photos",
    prevImage: "Photo précédente",
    nextImage: "Photo suivante",
  },
  hero: {
    eyebrow: "Atelier d’objets faits main · 2026",
    titleTop: "Matière",
    titleAccent: "façonnée",
    lead: "Luminaires, peinture, reliefs rocheux et cache-pots. Douze œuvres assemblées à la main dans des matières qui gardent la trace de l’outil.",
    meta: ["12 œuvres", "4 directions", "2026"],
    ctaGallery: "Voir l’exposition",
    ctaVideo: "Vidéos des œuvres",
    featuredLabel: "02 — Panneau « Émotion », 2026",
    stamp: "FAIT MAIN · B&T ART STUDIO · ",
  },
  ticker: ["Luminaires", "Peinture", "Murs de pierre", "Cache-pots", "Matière façonnée"],
  manifest: {
    label: "00 — À propos de l’atelier",
    statement:
      "L’atelier travaille le volume, la *matière* et la *lumière*. Mousse, cellulose, plâtre, métal et pigment deviennent luminaires, panneaux et cache-pots — *couche après couche*.",
    note: "Aucune surface n’est ici accidentelle : chaque relief, chaque coupe et chaque touche garde la marque de la main.",
    columns: [
      {
        title: "Matière",
        text: "Cellulose, mousse, plâtre, colle à carrelage, métal, bois, toile et pigment. Le support décide du comportement de la forme.",
      },
      {
        title: "Savoir-faire",
        text: "Découpe, moulage, armature, modelage de la matière et peinture. Les traces de l’outil font partie de l’œuvre.",
      },
      {
        title: "Exposition",
        text: "Douze œuvres en quatre directions : de la lumière et de la peinture aux reliefs rocheux et aux cache-pots.",
      },
    ],
  },
  directions: {
    label: "01 — Directions",
    title: "Quatre",
    titleAccent: "directions",
    description:
      "Des luminaires aux cache-pots. Chaque direction a sa matière, son échelle et sa façon de travailler la surface.",
    hint: "Faites défiler — la ligne avance horizontalement",
    openHint: "Montrer dans l’exposition",
    endCardIndex: "05",
    endCardTitle: "Toute l’exposition",
    endCardText: "Réunir les douze œuvres dans un même flux.",
    endCardCta: "Ouvrir l’exposition",
  },
  gallery: {
    label: "02 — Exposition",
    title: "Œuvres",
    titleAccent: "choisies",
    description:
      "Douze œuvres de 2026. Chaque fiche réunit une galerie de photos, les dimensions, les matériaux, les composants et le passeport de l’œuvre.",
    filterLabel: "Direction",
    all: "Toutes",
    shownPrefix: "Affichées",
    modal: {
      about: "À propos de l’œuvre",
      passport: "Passeport de l’œuvre",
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
    title: "Comment est construite",
    titleAccent: "« Émotion »",
    lead: "Le panneau se compose de quatre éléments clés. Cliquez sur un point de l’image ou choisissez un élément dans la liste.",
    hint: "Cliquez sur les points de l’image",
    listLabel: "Éléments clés",
    caption: "Panneau « Émotion » · 2026",
    hotspots: {
      wave: {
        title: "Vague radiale",
        text: "Un point de fuite décentré, juste au-dessus du centre, rassemble la composition : des rayons nets rayonnent dans toutes les directions et se figent dans un relief profond et multicouche. Quand la lumière change, les ombres à l’intérieur de la vague s’animent et modifient la sonorité de l’œuvre.",
      },
      temperature: {
        title: "Choc des températures",
        text: "Des crêtes incandescentes jaune-orange mordent les champs froids de bleu, d’indigo et de turquoise sourde. Le contraste entre chaud et froid porte la dramaturgie du panneau et empêche le regard de s’arrêter.",
      },
      edge: {
        title: "Bord déchiré",
        text: "Les bords du panneau sont volontairement irréguliers et dépassent du plan du support. Ils libèrent l’œuvre de la convention de la toile plate et donnent à l’impulsion un poids physique et du volume.",
      },
      frame: {
        title: "Cadre caisse",
        text: "Un cadre caisse en bois (shadow box) de 3,5 cm de profondeur protège le relief sur tous les côtés, ajoute des ombres sur le pourtour et permet d’accrocher l’œuvre immédiatement.",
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
      "Des tournages à l’atelier et des vidéos courtes : assemblage des luminaires, reliefs en mousse et peinture en gros plan.",
    youtubeLabel: "YouTube",
    youtubeNote: "Vidéos des œuvres",
    youtubeCta: "Voir sur YouTube",
    tiktokLabel: "TikTok",
    tiktokNote: "Vidéos courtes",
    tiktokCta: "Voir sur TikTok",
    items: {
      y1: { title: "Assemblage de la suspension en cellulose", meta: "YouTube · vidéo de l’œuvre" },
      y2: { title: "Relief rocheux : armature et matière", meta: "YouTube · vidéo de l’œuvre" },
      t1: { title: "La matière d’« Émotion » en gros plan", meta: "TikTok · vidéo courte" },
      t2: { title: "Le triptyque botanique dans la chambre", meta: "TikTok · vidéo courte" },
    },
  },
  contact: {
    label: "05 — Contact",
    title: "Écrire à",
    titleAccent: "l’atelier",
    text: "Utilisez le canal qui vous convient. L’atelier lit les messages.",
    cardTitle: "Canaux et réseaux",
    cardText: "Les vidéos des œuvres et de courtes notes paraissent sur YouTube, TikTok, Instagram et Telegram.",
    socialsLabel: "Réseaux",
    channels: {
      telegram: { label: "Telegram", note: "Message" },
      whatsapp: { label: "WhatsApp", note: "Message" },
      email: { label: "E-mail", note: "Lettre" },
    },
    socials: {
      youtube: { note: "Vidéos des œuvres" },
      tiktok: { note: "Vidéos courtes" },
      instagram: { note: "Photos des œuvres" },
      telegram: { note: "Notes de l’atelier" },
    },
  },
  footer: {
    demoNotice: "Démo : les vidéos et les réseaux sociaux sont des exemples.",
    rights: "Atelier d’objets faits main",
    top: "Vers le haut",
  },
  categories: {
    light: {
      label: "Luminaires",
      description:
        "Suspensions à abat-jour façonnés à la main : pâte de cellulose, bord irrégulier et lumière chaude.",
    },
    painting: {
      label: "Peinture",
      description: "Peinture et panneaux en relief : couleur, matière et volume construits couche après couche.",
    },
    walls: {
      label: "Murs de pierre",
      description:
        "Reliefs rocheux muraux : mousse, filet d’armature et colle à carrelage pour une matière de pierre.",
    },
    planters: {
      label: "Cache-pots",
      description:
        "Cache-pots réalisés avec la technique du relief rocheux : base légère et pierre modelée à la main, en petit format.",
    },
  },
  works: {
    "cellulose-pendant": {
      kind: "Suspension",
      title: "Suspension en cellulose",
      genre: "Luminaire suspendu",
      size: "Non fixées",
      materials:
        "Pâte de cellulose issue de boîtes d’œufs liée au PVA, peintures acryliques et pigments, vernis protecteur, douille, câble de suspension, fixation au plafond",
      components: [
        "Abat-jour façonné en pâte de cellulose",
        "Mise en teinte manuelle intérieure et extérieure",
        "Douille électrique et câble de suspension",
        "Coupelle et fixation de plafond",
      ],
      passport: passport([
        "Une suspension à l’abat-jour organique en cellulose recyclée, qui évoque la pierre naturelle, l’écorce ou un relief érodé. Le façonnage manuel lui donne un bord irrégulier et une surface tactile : chaque pièce est donc unique. Éteinte, elle agit comme un accent sculptural ; allumée, elle révèle le relief intérieur et diffuse une lumière chaude et douce, sans bords nets.",
        "L’abat-jour est façonné à la main dans une pâte de cellulose à base de boîtes d’œufs et de liant PVA. Les surfaces intérieure et extérieure sont teintées aux peintures acryliques et aux pigments, puis recouvertes d’un vernis protecteur ; certaines versions utilisent la patine et des finitions métallisées. La partie électrique comprend une douille, un câble de suspension et une coupelle de plafond.",
        "La taille et la géométrie ne sont pas fixées : dôme, demi-sphère ou corps linéaire allongé, bord lisse, ondulé ou déchiré. L’abat-jour est ultraléger comparé à la céramique ou au béton ; la lumière descend avec un éclairage latéral doux de la matière. Convient à une suspension seule, en cascade ou en groupe au-dessus d’une table.",
        "Pour la cellulose et le PVA, n’utilisez que des ampoules LED à spectre chaud (environ 2200–3000 K) à faible dégagement de chaleur : les ampoules à incandescence et halogènes surchauffent l’abat-jour. Nettoyage au pinceau doux sec ou à l’aspirateur en puissance minimale, sans trempage ni solvants. Pièce sèche à humidité normale ; l’installation et le contrôle de sécurité électrique sont confiés à un spécialiste.",
      ]),
      alt: "Suspension à l’abat-jour en pâte de cellulose texturé en forme de dôme : surface extérieure claire au bord irrégulier et lueur dorée chaude à l’intérieur.",
    },
    emotion: {
      kind: "Panneau",
      title: "Émotion",
      genre: "Peinture sculpturale",
      size: "54 × 39 × 3,5 cm",
      materials:
        "Pâte en relief minérale-polymère d’auteur, support en plâtre armé, acrylique, vernis protecteur, cadre caisse en bois",
      components: [
        "Support en plâtre armé",
        "Relief multicouche en pâte minérale-polymère",
        "Peinture acrylique et vernis protecteur",
        "Cadre caisse en bois (shadow box)",
      ],
      passport: passport([
        "Une œuvre abstraite tactile à la frontière de la sculpture et de la peinture, qui rend visible un instant d’impulsion intérieure pure. La composition s’organise autour d’un point de fuite décentré d’où se déploie dans toutes les directions une vague radiale nette, figée dans un relief profond et multicouche. La dramaturgie naît de la rencontre des températures : des crêtes incandescentes jaune-orange mordent la profondeur dense de l’indigo et d’une turquoise sourde.",
        "Technique mixte : pâte en relief minérale-polymère d’auteur sur support en plâtre armé, acrylique et vernis protecteur. L’œuvre est placée dans un cadre caisse en bois (shadow box) et prête à être accrochée. Pièce unique, originale.",
        "54 × 39 × 3,5 cm profondeur du cadre comprise. Des bords irréguliers et déchirés dépassent du plan du support et donnent au sentiment un poids physique ; quand la lumière change, les ombres à l’intérieur du relief s’animent et font résonner l’œuvre différemment, de l’éclat d’expression à une arrière-pensée silencieuse.",
        "Nettoyage à sec uniquement : pinceau doux ou microfibre sèche, sans appuyer. Protéger de l’humidité, du soleil direct et de la chaleur ; le relief en saillie est fragile. Pour déplacer l’œuvre, la tenir par le cadre caisse et non par la pâte.",
      ]),
      alt: "Panneau « Émotion » sur un mur de salon : des rayons en relief jaune-orange incandescents rayonnent depuis le centre sur un fond bleu-turquoise sombre.",
    },
    "stone-relief": {
      kind: "Panneau",
      title: "Relief rocheux",
      genre: "Bas-relief mural",
      size: "Non fixées · profondeur 30–250 mm",
      materials:
        "Mousse, filet d’armature, colle à carrelage, mélanges de plâtre et de ciment, enduit décoratif, acrylique, pigments minéraux, revêtement protecteur",
      components: [
        "Base légère avec volume de forme",
        "Filet d’armature dans les zones de forte saillie",
        "Couche sculpturale de colle à carrelage et de mélanges minéraux",
        "Mise en teinte multicouche et revêtement protecteur",
      ],
      passport: passport([
        "Un relief décoratif qui reprend la matière des parois rocheuses, des failles et de la pierre érodée. L’œuvre est réalisée à la main : le dessin des fissures, la profondeur des ressauts et les transitions d’ombre ne se répètent pas. Son rôle est d’apporter à l’intérieur du volume, de la tactilité et un sentiment de monumentalité naturelle, tout en restant visuellement léger, surtout avec un éclairage indirect.",
        "Le volume est formé de mousse et de charges légères combinées ; par-dessus sont posés un filet d’armature et une couche sculpturale de colle à carrelage haute adhérence, de mélanges de plâtre et de ciment et d’enduits décoratifs. La finition est une mise en teinte manuelle multicouche à l’acrylique et aux pigments minéraux, avec patine et revêtement protecteur mat.",
        "La taille n’est pas fixée : le relief s’adapte à la géométrie du mur ou d’un panneau séparé, avec une profondeur de saillie de 30 à 250 mm. La palette va des tons clairs de calcaire et de sable au graphite, au basalte et à la terracotta. La construction permet de prévoir des passages pour un éclairage LED indirect et des niches.",
        "Dépoussiérage au pinceau doux ou à l’aspirateur ; les surfaces protégées supportent un essuyage humide léger, sans abrasifs ni produits agressifs. Pour les salles de bains et les espaces spa, une imprégnation hydrofuge renforcée est appliquée. Une fois complètement sec, le matériau est sans odeur et ne poussière pas.",
      ]),
      alt: "Relief rocheux dans une niche avec éclairage chaud : ressauts volumineux et fissures évoquant la pierre érodée.",
    },
    "planter-slab": {
      kind: "Cache-pot",
      title: "Strate",
      genre: "Cache-pot bloc",
      size: "Non fixées",
      materials:
        "Mousse, filet d’armature, colle à carrelage, mélanges minéraux décoratifs, acrylique, pigments, revêtement protecteur",
      components: [
        "Corps en mousse",
        "Filet d’armature",
        "Couche sculpturale de colle à carrelage à la matière de pierre feuilletée",
        "Réservoir intérieur caché avec drainage",
        "Revêtement protecteur",
      ],
      passport: passport([
        "Un cache-pot bloc bas et allongé, composé de strates horizontales de pierre. La matière feuilletée, avec ses failles et ses éclats, évoque la roche à nu ; la forme tient la ligne d’une plate-bande ou d’une terrasse et fonctionne comme une sculpture à part entière.",
        "La même technique que les reliefs rocheux, mais en petit format : corps en mousse, filet d’armature et couche sculpturale de colle à carrelage à la matière décorative de pierre artificielle. Les strates et les fissures sont travaillées à la main, puis la surface est teintée à l’acrylique et aux pigments minéraux et scellée d’un revêtement protecteur.",
        "La taille et les proportions ne sont pas fixées : la forme suit l’usage, du bloc bas de jardin au bac allongé. La construction est légère grâce à la base en mousse ; à l’intérieur se trouve un réservoir caché pour la plante, avec drainage.",
        "Nettoyage au pinceau doux sec ; la surface protégée peut être essuyée avec un chiffon légèrement humide, sans abrasifs. Éviter l’eau stagnante en surface et le substrat détrempé ; dehors, mieux vaut rentrer le cache-pot dans une pièce sèche pour l’hiver.",
      ]),
      alt: "Cache-pot « Strate » : un bloc gris bas à la matière de pierre feuilletée et aux fissures profondes.",
    },
    "botanical-triptych": {
      kind: "Triptyque",
      title: "Triptyque botanique",
      genre: "Ensemble de panneaux 3D en relief",
      size: "3 panneaux · 40 × 60 cm chacun",
      materials: "Pin, liège, métal, carton design, peintures acryliques, vernis",
      components: [
        "Panneau « Monstera »",
        "Panneau « Feuille de palmier »",
        "Panneau « Orchidée cymbidium »",
        "Armature métallique des feuilles et des fleurs",
        "Fins cadres en pin",
      ],
      passport: passport([
        "Un ensemble de trois panneaux en relief texturés aux motifs tropicaux : feuilles de monstera, feuille de palmier et orchidée cymbidium. Chaque élément est fait main et peint ; les feuilles et les fleurs en volume projettent des ombres, si bien que les panneaux changent au fil du jour avec la lumière.",
        "Technique mixte : pin, liège, carton design, armature métallique et peinture acrylique avec vernis protecteur. Les feuilles et les fleurs sur armature métallique peuvent se plier légèrement pour modifier le relief ; de fins cadres en pin réunissent les trois panneaux en un ensemble. L’œuvre existe en un seul exemplaire.",
        "Trois panneaux de 40 × 60 cm chacun dans de fins cadres. Les panneaux peuvent être disposés verticalement ou horizontalement, formant 4 à 6 compositions différentes ; dans un intérieur, l’ensemble peut être complété par un cadre profond avec module LED intégré, transformant le panneau en objet lumineux.",
        "Nettoyage au pinceau doux ou au chiffon microfibre ; protéger de l’humidité, du soleil direct et de la chaleur. Les feuilles et les fleurs en relief sont fragiles : pour déplacer un panneau, le tenir par le cadre et non par les éléments en saillie.",
      ]),
      alt: "Triptyque botanique : trois panneaux en relief aux feuilles dorées de monstera et de palmier, avec une orchidée, dans de fins cadres.",
    },
    "planter-boulder": {
      kind: "Cache-pot",
      title: "Bloc",
      genre: "Cache-pot sur pied",
      size: "Non fixées",
      materials:
        "Mousse, filet d’armature, colle à carrelage, mélanges minéraux décoratifs, acrylique, pigments, revêtement protecteur",
      components: [
        "Corps en mousse",
        "Filet d’armature",
        "Couche sculpturale de colle à carrelage à la matière de pierre fendue",
        "Réservoir intérieur caché avec drainage",
        "Revêtement protecteur",
      ],
      passport: passport([
        "Un cache-pot en forme de grand bloc fendu, aux fissures et aux éclats profonds. La pierre chaude couleur sable contraste avec la verdure d’un conifère ; la pièce construit une composition de terrasse ou d’entrée et se lit comme une trouvaille naturelle plutôt que comme un contenant.",
        "La base en mousse est armée d’un filet et recouverte de colle à carrelage ; la matière de pierre artificielle, avec ses fêlures et ses veines, est façonnée à la main. Finition : mise en teinte multicouche à l’acrylique et aux pigments minéraux dans un ton de grès sable chaud, avec revêtement protecteur mat.",
        "La taille n’est pas fixée : les proportions et la profondeur des fissures sont choisies selon la plante et l’échelle de l’espace. La construction est légère mais visuellement massive ; à l’intérieur, un réservoir caché avec drainage.",
        "Nettoyage au pinceau doux sec ; les surfaces protégées s’essuient au chiffon légèrement humide, sans abrasifs. Surveiller le drainage et éviter l’eau stagnante ; en extérieur, rentrer le cache-pot dans une pièce sèche pour l’hiver.",
      ]),
      alt: "Cache-pot « Bloc » : un bloc de grès sable fendu, aux fissures profondes, où pousse un conifère.",
    },
    "bottom-of-the-universe": {
      kind: "Tableau",
      title: "Au fond de l’univers",
      genre: "Peinture abstraite",
      size: "30 × 40 cm",
      materials: "Toile, acrylique, technique mixte, vernis protecteur",
      components: [
        "Toile sur châssis",
        "Acrylique et touches en volume",
        "Peinture au point et éclaboussures",
        "Vernis protecteur",
      ],
      passport: passport([
        "Une composition abstraite qui ressemble à la carte d’un autre monde : des flux turquoise et bleu profond rencontrent des tourbillons rouge feu et jaunes, des éclaboussures blanches et une pluie de points noirs et blancs. La toile peut être accrochée horizontalement ou verticalement — changer d’orientation modifie le dessin et le point de rassemblement de la composition.",
        "Toile, acrylique, technique mixte. La peinture est posée au pinceau et au couteau, combinée à des touches en volume, des éclaboussures et une peinture au point ; la matière dépasse par endroits de la surface de la toile. Finition : vernis protecteur.",
        "30 × 40 cm. S’expose sans cadre ou dans un fin cadre ; la matière dense et la couleur saturée en font un accent sur un mur clair ou sombre. Orientation horizontale ou verticale.",
        "Nettoyage au pinceau doux sec ou à la microfibre sèche, sans humidité ni produits d’entretien. Protéger du soleil direct et de la chaleur ; lors du transport, ne pas comprimer la matière en saillie.",
      ]),
      alt: "Tableau « Au fond de l’univers » : flux turquoise, bleus, rouge feu et jaunes avec éclaboussures blanches et points noirs.",
    },
    "planter-monolith": {
      kind: "Cache-pot",
      title: "Monolithe",
      genre: "Cache-pot sur pied",
      size: "Non fixées",
      materials:
        "Mousse, filet d’armature, colle à carrelage, mélanges minéraux décoratifs, acrylique, pigments, revêtement protecteur",
      components: [
        "Corps en mousse",
        "Filet d’armature",
        "Couche sculpturale de colle à carrelage à la matière de pierre éclatée",
        "Réservoir intérieur caché avec drainage",
        "Revêtement protecteur",
      ],
      passport: passport([
        "Un cache-pot monolithe carré à la surface brute et éclatée de pierre claire. La géométrie ouverte du cube et les fissures profondes le long des arêtes évoquent un bloc taillé dans la roche ; les succulentes et les pousses retombantes adoucissent la forme stricte.",
        "Le corps en mousse est armé d’un filet et recouvert de colle à carrelage ; les grands éclats, les fissures et les irrégularités de la pierre artificielle sont formés à la main. Mise en teinte à l’acrylique et aux pigments minéraux dans un ton de calcaire clair, finition au revêtement protecteur mat.",
        "La taille n’est pas fixée : dans la version présentée, un bloc carré haut prévu pour plusieurs plantes. La base en mousse légère est complétée par une couche d’armature et un réservoir intérieur caché avec drainage.",
        "Nettoyage au pinceau doux sec ; la surface protégée peut être essuyée avec un chiffon légèrement humide. Les succulentes demandent un arrosage modéré et un bon drainage, sans eau stagnante ; en hiver, rentrer le cache-pot dans une pièce sèche.",
      ]),
      alt: "Cache-pot « Monolithe » : un bloc carré de pierre claire fissuré, où poussent des succulentes et des tiges retombantes.",
    },
    comet: {
      kind: "Tableau",
      title: "Comète",
      genre: "Peinture abstraite",
      size: "30 × 40 cm",
      materials: "Toile, acrylique, technique mixte, vernis protecteur",
      components: [
        "Toile sur châssis",
        "Touches empâtées et sillons rayés",
        "Éclaboussures et accents dorés",
        "Vernis protecteur",
      ],
      passport: passport([
        "Une abstraction explosive où des rayons dorés jaillissent d’un centre sombre, fendant un champ turquoise-bleu et un flux rose-rouge. La composition repose sur le contraste entre un ciel froid et une traîne chaude, évoquant une comète figée à l’instant de son éclat.",
        "Toile, acrylique, technique mixte. Matière empâtée dense, sillons rayés et éclaboussures dorées ; les touches sont superposées au couteau et au pinceau en plusieurs couches. Finition : vernis protecteur.",
        "30 × 40 cm, format vertical. La matière et les accents dorés se lisent différemment à la lumière du jour et sous une lumière artificielle chaude ; l’œuvre ne demande pas de cadre.",
        "Nettoyage au pinceau doux sec ou à la microfibre sèche, sans humidité ni solvants. Protéger du soleil direct et de la chaleur ; ne pas comprimer la matière en saillie lors du transport.",
      ]),
      alt: "Tableau « Comète » : rayons dorés et veines noires rayonnant depuis le centre sur un champ turquoise-bleu et rose-rouge.",
    },
    "planter-bowl": {
      kind: "Cache-pot",
      title: "Coupe",
      genre: "Cache-pot coupe",
      size: "Non fixées",
      materials:
        "Mousse, filet d’armature, colle à carrelage, mélanges minéraux décoratifs, acrylique, pigments, revêtement protecteur",
      components: [
        "Corps en mousse",
        "Filet d’armature",
        "Couche sculpturale de colle à carrelage à la matière de pierre chaude",
        "Réservoir intérieur caché avec drainage",
        "Revêtement protecteur",
      ],
      passport: passport([
        "Un cache-pot en forme de coupe arrondie, évoquant un gros galet de rivière ou un mortier de pierre. La forme calme et fermée, à la surface texturée couleur pierre chaude, rassemble l’espace autour d’elle et s’accorde avec les arbres et les arbustes.",
        "La base en mousse est armée d’un filet et recouverte de colle à carrelage ; les mouchetures, les éclats et la rugosité de la pierre artificielle sont créés à la main. Finition : mise en teinte multicouche à l’acrylique et aux pigments minéraux dans un ton de grès sable chaud, avec revêtement protecteur mat.",
        "La taille n’est pas fixée : la coupe peut être basse et large ou haute et compacte — les proportions suivent le système racinaire de la plante. Le réservoir intérieur est caché, le drainage est prévu.",
        "Nettoyage au pinceau doux sec ; la surface protégée peut être essuyée avec un chiffon légèrement humide, sans abrasifs. Surveiller le drainage, éviter l’eau stagnante ; en extérieur, rentrer le cache-pot dans une pièce sèche pour l’hiver.",
      ]),
      alt: "Cache-pot « Coupe » : une pierre arrondie et texturée aux tons chauds portant un olivier dans une cour.",
    },
    "planter-wave": {
      kind: "Cache-pot",
      title: "Vague",
      genre: "Cache-pot sculptural",
      size: "Non fixées",
      materials:
        "Mousse, filet d’armature, colle à carrelage, mélanges minéraux décoratifs, acrylique, pigments, revêtement protecteur",
      components: [
        "Corps en mousse",
        "Filet d’armature",
        "Couche sculpturale de colle à carrelage aux nervures ondulées",
        "Réservoir intérieur caché avec drainage",
        "Revêtement protecteur",
      ],
      passport: passport([
        "Un cache-pot sculptural aux nervures coulantes, comme taillé dans le grès par l’eau. Les vagues douces montent en spirale de la base vers le large bord ; la pierre chaude et les feuilles vivantes soulignent le caractère naturel de la forme.",
        "Mousse, filet d’armature et colle à carrelage ; couche décorative façon grès. Les nervures ondulées sont formées et incisées à la main, puis teintées à l’acrylique et aux pigments minéraux et scellées d’un revêtement protecteur.",
        "La taille n’est pas fixée ; dans la version présentée, un corps haut et effilé vers la base, à l’ouverture large. La base légère et le réservoir intérieur caché avec drainage permettent d’utiliser le cache-pot aussi bien en intérieur que sur une terrasse.",
        "Nettoyage au pinceau doux sec ; la surface protégée peut être essuyée avec un chiffon légèrement humide. Éviter l’eau stagnante et le substrat détrempé ; en extérieur, rentrer le cache-pot dans une pièce sèche pour l’hiver.",
      ]),
      alt: "Cache-pot « Vague » : un haut cache-pot couleur sable aux nervures ondulées et à la verdure en surface.",
    },
    "milky-drift": {
      kind: "Panneau",
      title: "Dérive laiteuse",
      genre: "Panneau d’intérieur texturé · abstraction",
      size: "93 × 56 cm",
      materials:
        "Pâte structurale (modelée), acrylique, pigments métallisés, feuille d’or et de bronze, vernis acrylique semi-mat ; toile renforcée par du contreplaqué",
      components: [
        "Toile renforcée au dos par du contreplaqué",
        "Relief en pâte structurale",
        "Acrylique, pigments métallisés et feuille d’or et de bronze",
        "Vernis acrylique semi-mat",
      ],
      passport: passport([
        "Un panneau abstrait texturé inspiré des images du cosmos lointain prises par le télescope Hubble. La bande turquoise au centre évoque un gaz interstellaire lumineux perçant des nuages sombres et denses, tandis que les accents or et bronze se lisent comme une poussière d’étoiles. Le format vertical et le fond sombre profond rassemblent la composition autour du centre lumineux.",
        "Technique mixte : pâte structurale (modelée), acrylique, pigments métallisés et feuille aux tons or et bronze. Le support est une toile renforcée au revers par du contreplaqué collé ; la finition est un vernis acrylique semi-mat. L’œuvre existe en un seul original (1/1).",
        "93 × 56 cm (hauteur × largeur), orientation verticale. Le relief et les accents dorés captent la lumière différemment : un éclairage dirigé latéral ou zénithal révèle au mieux la texture — le volume et la sensation de poussière d’étoiles changent selon la lumière de la pièce.",
        "Placer dans des pièces sèches, à l’écart de l’humidité directe et des appareils de chauffage. Entretien : pinceau doux sec ou plumeau, sans humidité ni produits nettoyants ; lors du déplacement, ne pas comprimer ni plier le relief.",
      ]),
      alt: "Panneau « Dérive laiteuse » à la bande turquoise et aux accents dorés sur fond sombre, dans un intérieur clair de salon.",
    },
  },
};
