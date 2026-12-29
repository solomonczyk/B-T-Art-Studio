import type { Dictionary, PassportSection } from "./types";

const passportTitles = [
  "Concept and character",
  "Materials and technique",
  "Dimensions and features",
  "Care and nuances",
] as const;

const passport = (texts: [string, string, string, string]): PassportSection[] =>
  texts.map((text, index) => ({ title: passportTitles[index], text }));

export const en: Dictionary = {
  locale: "en",
  seo: {
    title: "B&T Art Studio — handmade studio",
    description:
      "Exhibition of B&T Art Studio: lighting, paintings and panels, stone reliefs and planters — twelve works from 2026.",
  },
  brand: {
    name: "B&T Art Studio",
    tagline: "handmade studio",
  },
  nav: {
    directions: "Directions",
    gallery: "Exhibition",
    breakdown: "Breakdown",
    video: "Video",
    contact: "Contact",
  },
  ui: {
    skip: "Skip to the exhibition",
    menu: "Open menu",
    close: "Close",
    language: "Language",
    prev: "Previous",
    next: "Next",
    openWork: "Open work card",
    openVideo: "Watch video",
    scroll: "Scroll down",
    photos: "photos",
    prevImage: "Previous photo",
    nextImage: "Next photo",
  },
  hero: {
    eyebrow: "Handmade studio · 2026",
    titleTop: "Handmade",
    titleAccent: "texture",
    lead: "Lighting, painting, stone reliefs and planters. Twelve works assembled by hand from material that keeps the trace of the tool.",
    meta: ["12 works", "4 directions", "2026"],
    ctaGallery: "View the exhibition",
    ctaVideo: "Work videos",
    featuredLabel: "02 — Panel “Emotion”, 2026",
    stamp: "HANDMADE · B&T ART STUDIO · ",
  },
  ticker: ["Lighting", "Painting", "Stone walls", "Planters", "Handmade texture"],
  manifest: {
    label: "00 — About the studio",
    statement:
      "The studio works with volume, *texture* and *light*. Foam, cellulose, plaster, metal and pigment become lighting, panels and planters — *layer by layer*.",
    note: "No surface here is accidental: every relief, cut and brushstroke is left as the hand made it.",
    columns: [
      {
        title: "Material",
        text: "Cellulose, foam, plaster, tile adhesive, metal, wood, canvas and pigment. The base determines how the form behaves.",
      },
      {
        title: "Craft",
        text: "Cutting, forming, reinforcing, sculpting texture and painting. Tool marks remain part of the work.",
      },
      {
        title: "Exhibition",
        text: "Twelve works in four directions: from light and painting to stone reliefs and planters.",
      },
    ],
  },
  directions: {
    label: "01 — Directions",
    title: "Four",
    titleAccent: "directions",
    description:
      "From lighting to planters. Each direction has its own material, scale and way of working with the surface.",
    hint: "Scroll down — the ribbon moves sideways",
    openHint: "Show in the exhibition",
    endCardIndex: "05",
    endCardTitle: "The whole exhibition",
    endCardText: "Gather all works into a single stream.",
    endCardCta: "Open the exhibition",
  },
  gallery: {
    label: "02 — Exhibition",
    title: "Selected",
    titleAccent: "works",
    description:
      "Twelve works from 2026. Each card holds a photo gallery, dimensions, materials, components and the work’s passport.",
    filterLabel: "Direction",
    all: "All",
    shownPrefix: "Shown",
    modal: {
      about: "About the work",
      passport: "Work passport",
      size: "Size",
      materials: "Materials",
      components: "Components",
      genre: "Genre",
      year: "Year",
      category: "Direction",
    },
  },
  breakdown: {
    label: "03 — Work breakdown",
    title: "Anatomy of",
    titleAccent: "“Emotion”",
    lead: "The panel is built from four key elements. Tap a point on the image or choose an item from the list.",
    hint: "Tap the points on the image",
    listLabel: "Key elements",
    caption: "Panel “Emotion” · 2026",
    hotspots: {
      wave: {
        title: "Radial wave",
        text: "An off-centre vanishing point just above the middle holds the composition together: sharp ridges radiate in every direction and freeze in deep, multi-layered relief. As the light changes, shadows inside the wave come alive and change the work’s tone.",
      },
      temperature: {
        title: "Clash of temperatures",
        text: "Fiery yellow-orange crests cut into cool fields of blue, indigo and muted turquoise. The contrast between warm and cold drives the panel’s drama and keeps the eye moving.",
      },
      edge: {
        title: "Fractured edge",
        text: "The panel’s edges are deliberately uneven and break out of the flat plane of the base. They free the work from the convention of flat canvas and give the impulse physical weight and volume.",
      },
      frame: {
        title: "Shadow box frame",
        text: "A 3.5 cm deep wooden shadow box frame protects the relief on all sides, adds shadows along the perimeter and lets the work hang straight away.",
      },
    },
  },
  fragments: {
    label: "Fragments",
    aria: "Close-up fragments of the works",
  },
  video: {
    label: "04 — Video",
    title: "Works",
    titleAccent: "in motion",
    description:
      "Workshop footage and short videos: assembling lights, foam reliefs and painting close up.",
    youtubeLabel: "YouTube",
    youtubeNote: "Work videos",
    youtubeCta: "Watch on YouTube",
    tiktokLabel: "TikTok",
    tiktokNote: "Short videos",
    tiktokCta: "Watch on TikTok",
    items: {
      y1: { title: "Assembling the cellulose pendant light", meta: "YouTube · work video" },
      y2: { title: "Stone relief: reinforcing and texture", meta: "YouTube · work video" },
      t1: { title: "“Emotion” texture close up", meta: "TikTok · short video" },
      t2: { title: "Botanical triptych in the bedroom", meta: "TikTok · short video" },
    },
  },
  contact: {
    label: "05 — Contact",
    title: "Write to",
    titleAccent: "the studio",
    text: "Use any channel that suits you. The artist reads every message.",
    cardTitle: "Channels and socials",
    cardText: "Work videos and short notes are published on YouTube, TikTok, Instagram and Telegram.",
    socialsLabel: "Socials",
    channels: {
      telegram: { label: "Telegram", note: "Message" },
      whatsapp: { label: "WhatsApp", note: "Message" },
      email: { label: "Email", note: "Letter" },
    },
    socials: {
      youtube: { note: "Work videos" },
      tiktok: { note: "Short videos" },
      instagram: { note: "Work photos" },
      telegram: { note: "Notes from the studio" },
    },
  },
  footer: {
    demoNotice: "Demo: videos and social links are placeholders.",
    rights: "Handmade studio",
    top: "Back to top",
  },
  categories: {
    light: {
      label: "Lighting",
      description:
        "Pendant lights with hand-formed shades: cellulose pulp, an uneven edge and warm light.",
    },
    painting: {
      label: "Painting",
      description: "Painting and relief panels: colour, texture and volume built up layer by layer.",
    },
    walls: {
      label: "Stone walls",
      description:
        "Stone reliefs for walls: foam, reinforcing mesh and tile adhesive shaped like stone.",
    },
    planters: {
      label: "Planters",
      description:
        "Planters made with the stone-relief technique: a light base and hand-sculpted stone on a small scale.",
    },
  },
  works: {
    "cellulose-pendant": {
      kind: "Pendant light",
      title: "Cellulose pendant light",
      genre: "Pendant light",
      size: "Not fixed",
      materials:
        "Moulded cellulose pulp from egg cartons with PVA binder, acrylic paints and pigments, protective varnish, lamp holder, pendant cable, ceiling mount",
      components: [
        "Hand-formed cellulose pulp shade",
        "Hand-tinted inner and outer surfaces",
        "Lamp holder and pendant cable",
        "Ceiling cup and mount",
      ],
      passport: passport([
        "A pendant light with an organic shade made from recycled cellulose that resembles natural stone, bark or weathered relief. Hand forming gives it an uneven edge and a tactile surface, so every piece is unique. Switched off, it works as a sculptural accent; switched on, it reveals the inner relief and glows with warm, soft light without harsh edges.",
        "The shade is hand-formed from cellulose pulp based on egg cartons and a PVA binder. Inner and outer surfaces are tinted with acrylic paints and pigments and sealed with protective varnish; some versions use patina and metallic finishes. The electrical part consists of a lamp holder, pendant cable and ceiling cup.",
        "Size and geometry are not fixed: dome, hemisphere or an elongated linear body, with a smooth, wavy or torn edge. The shade is ultralight compared with ceramic or concrete; light is directed downward with soft side illumination of the texture. Suitable for a single pendant, a cascade or a group above a table.",
        "Cellulose and PVA require low-heat warm-spectrum LED bulbs only (around 2200–3000 K): incandescent and halogen lamps overheat the shade. Clean with a soft dry brush or a vacuum on minimum power, never soak or use solvents. Use in dry rooms with normal humidity; installation and electrical safety checks are carried out by a specialist.",
      ]),
      alt: "Pendant light with a textured domed cellulose shade: light outer surface with an uneven edge and a warm golden glow inside.",
    },
    emotion: {
      kind: "Panel",
      title: "Emotion",
      genre: "Sculptural painting",
      size: "54 × 39 × 3.5 cm",
      materials:
        "Artist’s mineral-polymer relief paste, reinforced gypsum board, acrylic, protective varnish, wooden shadow box frame",
      components: [
        "Reinforced gypsum board",
        "Multi-layered mineral-polymer relief paste",
        "Acrylic painting and protective varnish",
        "Wooden shadow box frame",
      ],
      passport: passport([
        "A tactile abstract piece at the intersection of sculpture and painting, capturing a moment of pure inner impulse. The composition is built around an off-centre vanishing point from which a sharp radial wave spreads in all directions, frozen in deep multi-layered relief. The drama comes from a clash of temperatures: fiery yellow-orange crests cut into the dense depth of indigo and muted turquoise.",
        "Mixed media: artist’s mineral-polymer relief paste on reinforced gypsum board, acrylic and protective varnish. The work is set in a wooden shadow box frame and ready to hang. A unique original, one of one.",
        "54 × 39 × 3.5 cm including the frame depth. Deliberately fractured edges break out of the flat plane of the base and give the feeling physical weight; as ambient light shifts, shadows inside the relief come alive, making the piece sound different — from a burst of expression to a quiet afterimage.",
        "Dry cleaning only: a soft brush or dry microfibre without pressure. Keep away from moisture, direct sunlight and heat; the protruding relief is fragile. When moving the work, hold the shadow box frame, not the paste.",
      ]),
      alt: "Panel “Emotion” on a living room wall: embossed fiery yellow-orange rays radiate from the centre across a dark blue-turquoise field.",
    },
    "stone-relief": {
      kind: "Panel",
      title: "Stone relief",
      genre: "Wall bas-relief",
      size: "Not fixed · depth 30–250 mm",
      materials:
        "Foam, reinforcing mesh, tile adhesive, gypsum and cement mixes, decorative plaster, acrylic, mineral pigments, protective coating",
      components: [
        "Lightweight base with a shaping volume",
        "Reinforcing mesh in deep overhang zones",
        "Sculptural layer of tile adhesive and mineral mixes",
        "Multi-layer tinting and protective coating",
      ],
      passport: passport([
        "A decorative relief that echoes the texture of rock formations, faults and weathered stone. The work is made by hand, so the pattern of cracks, the depth of ledges and the transitions of shadow never repeat. Its task is to bring volume, tactility and a sense of natural monumentality into an interior while staying visually light, especially with concealed lighting.",
        "The volume is formed from foam and combined lightweight fillers; reinforcing mesh and a sculptural layer of high-grip tile adhesive, gypsum and cement mixes and decorative plasters are applied on top. The finish is a multi-layer hand tinting with acrylic and mineral pigments, patination and a matte protective coating.",
        "Size is not fixed: the relief is built to the geometry of a wall or a separate panel, with protrusions from 30 to 250 mm deep. The palette ranges from pale limestone and sand tones to graphite, basalt and terracotta. The construction allows concealed LED lighting channels and niches to be planned in advance.",
        "Dust with a soft brush or a vacuum; protected surfaces may be wiped lightly with a damp cloth without abrasives or harsh chemicals. For bathrooms and spa areas a strengthened water-repellent impregnation is applied. Once fully dry, the material is odourless and does not shed dust.",
      ]),
      alt: "Stone relief in a niche with warm backlight: voluminous ledges and cracks resembling weathered rock.",
    },
    "planter-slab": {
      kind: "Planter",
      title: "Slab",
      genre: "Block planter",
      size: "Not fixed",
      materials:
        "Foam, reinforcing mesh, tile adhesive, decorative mineral mixes, acrylic, pigments, protective coating",
      components: [
        "Foam body",
        "Reinforcing mesh",
        "Sculptural layer of tile adhesive with layered stone texture",
        "Concealed inner container with drainage",
        "Protective coating",
      ],
      passport: passport([
        "A low, elongated block planter built from horizontal stone slabs. The layered texture of faults and chips resembles exposed rock; the form anchors a parterre or terrace line and works as a sculptural object in its own right.",
        "The same technique as the stone reliefs, but on a small scale: a foam body, reinforcing mesh and a sculptural layer of tile adhesive with a decorative artificial-stone texture. Layers and cracks are worked by hand, then the surface is tinted with acrylic and mineral pigments and sealed with a protective coat.",
        "Size and proportions are not fixed: the form follows the task, from a low garden block to an elongated planter. The foam base keeps the construction light, and a concealed container with drainage sits inside.",
        "Dust with a soft dry brush; the protected surface may be wiped with a slightly damp cloth without abrasives. Avoid standing water on the surface and waterlogged soil; outdoors, move the planter to a dry room for the winter.",
      ]),
      alt: "Planter “Slab”: a low grey block with layered stone texture and deep cracks.",
    },
    "botanical-triptych": {
      kind: "Triptych",
      title: "Botanical triptych",
      genre: "Set of relief 3D panels",
      size: "3 panels · 40 × 60 cm each",
      materials: "Pine, cork, metal, designer cardboard, acrylic paints, varnish",
      components: [
        "“Monstera” panel",
        "“Palm leaf” panel",
        "“Cymbidium orchid” panel",
        "Metal armature of leaves and flowers",
        "Thin pine frames",
      ],
      passport: passport([
        "A set of three textured relief panels with tropical motifs: monstera leaves, a palm leaf and a cymbidium orchid. Every element is made by hand and artistically painted; the three-dimensional leaves and flowers cast shadows, so the panels change throughout the day with the light.",
        "Mixed media: pine, cork, designer cardboard, metal armature and acrylic painting with protective varnish. Leaves and flowers on the metal armature can bend slightly to alter the relief; thin pine frames unite the three panels into a single set. The work exists as a single copy.",
        "Three panels, 40 × 60 cm each, in thin frames. The panels can be hung vertically or horizontally, forming 4–6 different compositions; in an interior the set can be completed with a deep frame and a built-in LED module, turning the panels into a light object.",
        "Dust with a soft brush or microfibre cloth; keep away from moisture, direct sunlight and heat. The relief leaves and flowers are fragile — when moving a panel, hold it by the frame, not by the protruding elements.",
      ]),
      alt: "Botanical triptych: three relief panels with golden monstera and palm leaves and an orchid in thin frames.",
    },
    "planter-boulder": {
      kind: "Planter",
      title: "Boulder",
      genre: "Floor planter",
      size: "Not fixed",
      materials:
        "Foam, reinforcing mesh, tile adhesive, decorative mineral mixes, acrylic, pigments, protective coating",
      components: [
        "Foam body",
        "Reinforcing mesh",
        "Sculptural layer of tile adhesive with fractured stone texture",
        "Concealed inner container with drainage",
        "Protective coating",
      ],
      passport: passport([
        "A planter shaped like a large split boulder with deep cracks and chips. The warm sandstone tone contrasts with the greenery of a conifer; the piece builds a terrace or entrance composition and reads as a natural find rather than a container.",
        "The foam base is reinforced with mesh and coated with tile adhesive; the artificial stone texture with fractures and veins is formed by hand. The finish is a multi-layer tinting with acrylic and mineral pigments to a warm sandstone tone and a matte protective coating.",
        "Size is not fixed: proportions and crack depth are chosen for the plant and the scale of the space. The construction is light yet visually massive; inside is a concealed container with drainage.",
        "Dust with a soft brush, and wipe protected surfaces with a slightly damp cloth without abrasives. Keep drainage clear and avoid standing water; when placed outdoors, move the planter to a dry room for the winter.",
      ]),
      alt: "Planter “Boulder”: a split sandstone boulder with cracks, holding a conifer tree.",
    },
    "bottom-of-the-universe": {
      kind: "Painting",
      title: "At the Bottom of the Universe",
      genre: "Abstract painting",
      size: "30 × 40 cm",
      materials: "Canvas, acrylic, mixed media, protective varnish",
      components: [
        "Canvas on stretcher",
        "Acrylic and raised brushstrokes",
        "Dot painting and splashes",
        "Protective varnish",
      ],
      passport: passport([
        "An abstract composition resembling a map of another world: turquoise and deep blue streams collide with fiery red and yellow vortices, white splashes and a scattering of black and white dots. The canvas can be hung horizontally or vertically — changing the orientation changes the pattern and the focal point of the composition.",
        "Canvas, acrylic, mixed media. Paint is applied with brush and palette knife, combined with raised strokes, splashes and dot painting; the texture rises above the canvas surface in places. Finish — protective varnish.",
        "30 × 40 cm. Displayed without a frame or in a thin frame; the dense texture and saturated colour make the work an accent on a light or dark wall. Orientation — horizontal or vertical.",
        "Dust with a soft dry brush or dry microfibre, without moisture or cleaning products. Keep away from direct sunlight and heat; do not press the raised texture when transporting.",
      ]),
      alt: "Painting “At the Bottom of the Universe”: turquoise, blue, fiery red and yellow streams with white splashes and black dots.",
    },
    "planter-monolith": {
      kind: "Planter",
      title: "Monolith",
      genre: "Floor planter",
      size: "Not fixed",
      materials:
        "Foam, reinforcing mesh, tile adhesive, decorative mineral mixes, acrylic, pigments, protective coating",
      components: [
        "Foam body",
        "Reinforcing mesh",
        "Sculptural layer of tile adhesive with chipped stone texture",
        "Concealed inner container with drainage",
        "Protective coating",
      ],
      passport: passport([
        "A square monolith planter with the rough chipped surface of pale stone. The open geometry of the cube and deep cracks along the edges recall a block quarried from rock; succulents and trailing shoots soften the strict form.",
        "The foam body is reinforced with mesh and coated with tile adhesive; large chips, cracks and irregularities of the artificial stone are formed by hand. Tinted with acrylic and mineral pigments to pale limestone, finished with a matte protective coat.",
        "Size is not fixed: the version shown is a tall square block designed for several plants. The light foam base is completed with a reinforcing layer and a concealed inner container with drainage.",
        "Dust with a soft brush; the protected surface may be wiped with a slightly damp cloth. Succulents need moderate watering and good drainage, with no standing water; outdoors, move the planter to a dry room for the winter.",
      ]),
      alt: "Planter “Monolith”: a square pale stone block with cracks, planted with succulents and trailing shoots.",
    },
    comet: {
      kind: "Painting",
      title: "Comet",
      genre: "Abstract painting",
      size: "30 × 40 cm",
      materials: "Canvas, acrylic, mixed media, protective varnish",
      components: [
        "Canvas on stretcher",
        "Impasto strokes and scratched grooves",
        "Golden splashes and accents",
        "Protective varnish",
      ],
      passport: passport([
        "An explosive abstraction in which golden rays fly out from a dark centre, cutting through a turquoise-blue field and a pink-red stream. The composition is built on the contrast between cold sky and a warm trail, recalling a comet frozen at the moment of its flash.",
        "Canvas, acrylic, mixed media. Dense impasto texture, scratched grooves and golden splashes; strokes are layered with a palette knife and brush. Finish — protective varnish.",
        "30 × 40 cm, vertical format. The texture and golden accents read differently in daylight and warm artificial light; the work needs no frame.",
        "Dust with a soft dry brush or dry microfibre, without moisture or solvents. Keep away from direct sunlight and heat; do not press the raised texture when transporting.",
      ]),
      alt: "Painting “Comet”: golden rays and black veins radiate from the centre across a turquoise-blue and pink-red field.",
    },
    "planter-bowl": {
      kind: "Planter",
      title: "Bowl",
      genre: "Bowl planter",
      size: "Not fixed",
      materials:
        "Foam, reinforcing mesh, tile adhesive, decorative mineral mixes, acrylic, pigments, protective coating",
      components: [
        "Foam body",
        "Reinforcing mesh",
        "Sculptural layer of tile adhesive with warm stone texture",
        "Concealed inner container with drainage",
        "Protective coating",
      ],
      passport: passport([
        "A rounded bowl planter resembling a large river stone or a stone mortar. The calm, enclosed form with a textured surface in warm stone gathers the space around it and looks especially good with trees and shrubs.",
        "The foam base is reinforced with mesh and coated with tile adhesive; speckles, chips and roughness of the artificial stone are created by hand. Finish — multi-layer tinting with acrylic and mineral pigments to warm sandstone and a matte protective coating.",
        "Size is not fixed: the bowl can be low and wide or tall and compact — proportions follow the plant’s root system. The inner container is concealed and drainage is provided.",
        "Dust with a soft dry brush; the protected surface may be wiped with a slightly damp cloth without abrasives. Keep drainage clear and avoid standing water; outdoors, move the planter to a dry room for the winter.",
      ]),
      alt: "Planter “Bowl”: a rounded textured warm-toned stone with an olive tree in a courtyard.",
    },
    "planter-wave": {
      kind: "Planter",
      title: "Wave",
      genre: "Sculptural planter",
      size: "Not fixed",
      materials:
        "Foam, reinforcing mesh, tile adhesive, decorative mineral mixes, acrylic, pigments, protective coating",
      components: [
        "Foam body",
        "Reinforcing mesh",
        "Sculptural layer of tile adhesive with wave-like ribs",
        "Concealed inner container with drainage",
        "Protective coating",
      ],
      passport: passport([
        "A sculptural planter with flowing ribs as if carved from sandstone by water. Smooth waves spiral up from the base to a wide rim; warm stone and living leaves emphasise the natural character of the form.",
        "Foam, reinforcing mesh and tile adhesive; a decorative sandstone-like layer. The wave-shaped ribs are formed and cut by hand, then tinted with acrylic and mineral pigments and sealed with a protective coat.",
        "Size is not fixed; the version shown is a tall body tapering towards the base with an open top. The light base and concealed inner container with drainage let the planter work both indoors and on a terrace.",
        "Dust with a soft dry brush; the protected surface may be wiped with a slightly damp cloth. Avoid standing water and waterlogged soil; when placed outdoors, move the planter to a dry room for the winter.",
      ]),
      alt: "Planter “Wave”: a tall sandstone planter with smooth wave-like ribs and greenery on top.",
    },
    "milky-drift": {
      kind: "Panel",
      title: "Milky Drift",
      genre: "Textured interior panel · abstraction",
      size: "93 × 56 cm",
      materials:
        "Structural (modelling) paste, acrylic, metallic pigments, gold and bronze leaf, semi-matt acrylic varnish; canvas reinforced with plywood",
      components: [
        "Canvas reinforced from the back with plywood",
        "Relief of structural paste",
        "Acrylic, metallic pigments and gold and bronze leaf",
        "Semi-matt acrylic varnish",
      ],
      passport: passport([
        "An abstract textured panel inspired by deep-space images from the Hubble telescope. A turquoise band in the centre evokes glowing interstellar gas breaking through dense dark clouds, while gold and bronze accents read as stardust. The vertical format and deep dark background gather the composition around the luminous centre.",
        "Mixed media: structural (modelling) paste, acrylic, metallic pigments and gold- and bronze-toned leaf. The base is canvas reinforced on the reverse with glued plywood; the finish is a semi-matt acrylic varnish. The work exists as a single original (1/1).",
        "93 × 56 cm (height × width), vertical orientation. The relief and gold accents catch light differently: directional side or top lighting brings out the texture best, as the volume and the sense of stardust shift with the light in the room.",
        "Place in dry rooms away from direct moisture and heating appliances. Clean with a soft dry brush or a feather duster, without moisture or cleaning products; when moving, do not press or bend the relief.",
      ]),
      alt: "Milky Drift panel with a turquoise band and gold accents on a dark ground in a bright living room interior.",
    },
  },
};
