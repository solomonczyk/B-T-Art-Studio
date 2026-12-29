import type { Dictionary, PassportSection } from "./types";

const passportTitles = [
  "Konzept und Charakter",
  "Materialien und Technik",
  "Maße und Besonderheiten",
  "Pflege und Feinheiten",
] as const;

const passport = (texts: [string, string, string, string]): PassportSection[] =>
  texts.map((text, index) => ({ title: passportTitles[index], text }));

export const de: Dictionary = {
  locale: "de",
  seo: {
    title: "B&T Art Studio — Werkstatt für Handarbeit",
    description:
      "Ausstellung der Werkstatt B&T Art Studio: Leuchten, Malerei und Panels, Felsreliefs und Pflanzgefäße — zwölf Arbeiten aus 2026.",
  },
  brand: {
    name: "B&T Art Studio",
    tagline: "Werkstatt für Handarbeit",
  },
  nav: {
    directions: "Richtungen",
    gallery: "Ausstellung",
    breakdown: "Aufbau",
    video: "Video",
    contact: "Kontakt",
  },
  ui: {
    skip: "Zur Ausstellung springen",
    menu: "Menü öffnen",
    close: "Schließen",
    language: "Sprache",
    prev: "Zurück",
    next: "Weiter",
    openWork: "Werkskarte öffnen",
    openVideo: "Video ansehen",
    scroll: "Nach unten scrollen",
    photos: "Fotos",
    prevImage: "Vorheriges Foto",
    nextImage: "Nächstes Foto",
  },
  hero: {
    eyebrow: "Werkstatt für Handarbeit · 2026",
    titleTop: "Handgemachte",
    titleAccent: "Textur",
    lead: "Leuchten, Malerei, Felsreliefs und Pflanzgefäße. Zwölf Arbeiten, von Hand aus Materialien gebaut, die die Spur des Werkzeugs tragen.",
    meta: ["12 Arbeiten", "4 Richtungen", "2026"],
    ctaGallery: "Ausstellung ansehen",
    ctaVideo: "Videos der Arbeiten",
    featuredLabel: "02 — Panel „Emotion“, 2026",
    stamp: "HANDARBEIT · B&T ART STUDIO · ",
  },
  ticker: ["Leuchten", "Malerei", "Wände in Steinoptik", "Pflanzgefäße", "Handgemachte Textur"],
  manifest: {
    label: "00 — Über die Werkstatt",
    statement:
      "Die Werkstatt arbeitet mit Volumen, *Textur* und *Licht*. Schaum, Zellulose, Gips, Metall und Pigment werden zu Leuchten, Panels und Pflanzgefäßen — *Schicht für Schicht*.",
    note: "Keine Oberfläche ist hier zufällig: Jedes Relief, jeder Schnitt und jeder Pinselstrich bleibt so, wie ihn die Hand hinterlassen hat.",
    columns: [
      {
        title: "Material",
        text: "Zellulose, Schaum, Gips, Fliesenkleber, Metall, Holz, Leinwand und Pigment. Der Träger bestimmt, wie sich die Form verhält.",
      },
      {
        title: "Handwerk",
        text: "Schneiden, Formen, Armieren, Modellieren der Textur und Malen. Werkzeugspuren bleiben Teil der Arbeit.",
      },
      {
        title: "Ausstellung",
        text: "Zwölf Arbeiten aus vier Richtungen: vom Licht und der Malerei zu Felsreliefs und Pflanzgefäßen.",
      },
    ],
  },
  directions: {
    label: "01 — Richtungen",
    title: "Vier",
    titleAccent: "Richtungen",
    description:
      "Von Leuchten bis zu Pflanzgefäßen. Jede Richtung hat ihr eigenes Material, ihren Maßstab und ihre Art, mit der Oberfläche zu arbeiten.",
    hint: "Nach unten scrollen — die Reihe läuft seitwärts",
    openHint: "In der Ausstellung zeigen",
    endCardIndex: "05",
    endCardTitle: "Die ganze Ausstellung",
    endCardText: "Alle zwölf Arbeiten in einem Fluss versammeln.",
    endCardCta: "Ausstellung öffnen",
  },
  gallery: {
    label: "02 — Ausstellung",
    title: "Ausgewählte",
    titleAccent: "Arbeiten",
    description:
      "Zwölf Arbeiten aus 2026. Jede Karte zeigt eine Fotogalerie, Maße, Materialien, Bestandteile und den Werkpass.",
    filterLabel: "Richtung",
    all: "Alle",
    shownPrefix: "Gezeigt",
    modal: {
      about: "Über die Arbeit",
      passport: "Werkpass",
      size: "Maße",
      materials: "Materialien",
      components: "Bestandteile",
      genre: "Genre",
      year: "Jahr",
      category: "Richtung",
    },
  },
  breakdown: {
    label: "03 — Aufbau der Arbeit",
    title: "So ist sie gebaut",
    titleAccent: "„Emotion“",
    lead: "Das Panel besteht aus vier wesentlichen Elementen. Klicken Sie auf einen Punkt im Bild oder wählen Sie einen Punkt aus der Liste.",
    hint: "Klicken Sie auf die Punkte im Bild",
    listLabel: "Schlüsselelemente",
    caption: "Panel „Emotion“ · 2026",
    hotspots: {
      wave: {
        title: "Radialwelle",
        text: "Ein leicht über die Mitte verschobener Fluchtpunkt hält die Komposition zusammen: scharfe Strahlen laufen in alle Richtungen und erstarren in tiefem, mehrschichtigem Relief. Ändert sich das Licht, erwachen die Schatten in der Welle zum Leben und verändern den Klang der Arbeit.",
      },
      temperature: {
        title: "Aufeinanderprallen der Temperaturen",
        text: "Feurige gelb-orange Grate schneiden in kühle Felder aus Blau, Indigo und gedämpftem Türkis. Der Kontrast aus Warm und Kalt trägt die Dramaturgie des Panels und lässt das Auge nicht zur Ruhe kommen.",
      },
      edge: {
        title: "Rissige Kante",
        text: "Die Kanten des Panels sind bewusst unregelmäßig und treten aus der Ebene des Trägers heraus. Sie befreien die Arbeit von der Konvention der flachen Leinwand und geben dem Impuls körperliches Gewicht und Volumen.",
      },
      frame: {
        title: "Schattenkastenrahmen",
        text: "Ein 3,5 cm tiefer hölzerner Schattenkastenrahmen (Shadow Box) schützt das Relief von allen Seiten, wirft Schatten entlang des Umfangs und erlaubt es, die Arbeit sofort aufzuhängen.",
      },
    },
  },
  fragments: {
    label: "Ausschnitte",
    aria: "Nahaufnahmen der Arbeiten",
  },
  video: {
    label: "04 — Video",
    title: "Arbeiten",
    titleAccent: "in Bewegung",
    description:
      "Aufnahmen aus der Werkstatt und kurze Videos: der Zusammenbau der Leuchten, Reliefs aus Schaum und Malerei in Nahaufnahme.",
    youtubeLabel: "YouTube",
    youtubeNote: "Videos der Arbeiten",
    youtubeCta: "Auf YouTube ansehen",
    tiktokLabel: "TikTok",
    tiktokNote: "Kurze Videos",
    tiktokCta: "Auf TikTok ansehen",
    items: {
      y1: { title: "Zusammenbau der Zellulose-Leuchte", meta: "YouTube · Video der Arbeit" },
      y2: { title: "Felsrelief: Armierung und Textur", meta: "YouTube · Video der Arbeit" },
      t1: { title: "Die Textur von „Emotion“ in Nahaufnahme", meta: "TikTok · Kurzvideo" },
      t2: { title: "Botanisches Triptychon im Schlafzimmer", meta: "TikTok · Kurzvideo" },
    },
  },
  contact: {
    label: "05 — Kontakt",
    title: "Schreiben Sie",
    titleAccent: "der Werkstatt",
    text: "Nutzen Sie den Kanal, der Ihnen passt. Die Nachrichten liest die Werkstatt.",
    cardTitle: "Kanäle und Netzwerke",
    cardText: "Videos der Arbeiten und kurze Notizen erscheinen auf YouTube, TikTok, Instagram und Telegram.",
    socialsLabel: "Netzwerke",
    channels: {
      telegram: { label: "Telegram", note: "Nachricht" },
      whatsapp: { label: "WhatsApp", note: "Nachricht" },
      email: { label: "E-Mail", note: "Brief" },
    },
    socials: {
      youtube: { note: "Videos der Arbeiten" },
      tiktok: { note: "Kurze Videos" },
      instagram: { note: "Fotos der Arbeiten" },
      telegram: { note: "Notizen aus der Werkstatt" },
    },
  },
  footer: {
    demoNotice: "Demo: Videos und soziale Netzwerke sind Platzhalter.",
    rights: "Werkstatt für Handarbeit",
    top: "Nach oben",
  },
  categories: {
    light: {
      label: "Leuchten",
      description:
        "Hängeleuchten mit von Hand geformten Schirmen: Zellulosemasse, unregelmäßige Kante und warmes Licht.",
    },
    painting: {
      label: "Malerei",
      description: "Malerei und Reliefpanels: Farbe, Textur und Volumen, Schicht für Schicht aufgebaut.",
    },
    walls: {
      label: "Wände in Steinoptik",
      description: "Felsreliefs für Wände: Schaum, Armierungsgewebe und Fliesenkleber in Steinoptik.",
    },
    planters: {
      label: "Pflanzgefäße",
      description:
        "Pflanzgefäße in der Technik des Felsreliefs: leichter Kern und von Hand modellierter Stein im kleinen Maßstab.",
    },
  },
  works: {
    "cellulose-pendant": {
      kind: "Leuchte",
      title: "Leuchte mit Zellulose-Schirm",
      genre: "Hängeleuchte",
      size: "Nicht festgelegt",
      materials:
        "Zellulosemasse aus Eierkartons mit PVA-Binder, Acrylfarben und Pigmente, Schutzlack, Fassung, Pendelkabel, Deckenbefestigung",
      components: [
        "Von Hand geformter Schirm aus Zellulosemasse",
        "Innen und außen von Hand getönt",
        "Elektrische Fassung und Pendelkabel",
        "Deckenbecher und Befestigung",
      ],
      passport: passport([
        "Eine Leuchte mit organischem Schirm aus recycelter Zellulose, der an Naturstein, Rinde oder verwittertes Relief erinnert. Die Handformung verleiht ihm eine unregelmäßige Kante und eine tastbare Oberfläche, daher ist jedes Stück einzigartig. Ausgeschaltet wirkt das Objekt als skulpturaler Akzent, eingeschaltet offenbart es das innere Relief und spendet warmes, weiches Licht ohne harte Kanten.",
        "Der Schirm wird von Hand aus Zellulosemasse auf Basis von Eierkartons und PVA-Binder geformt. Innen- und Außenfläche werden mit Acrylfarben und Pigmenten getönt und mit Schutzlack versehen; in einzelnen Ausführungen kommen Patina und metallisierte Mittel zum Einsatz. Der elektrische Teil besteht aus Fassung, Pendelkabel und Deckenbecher.",
        "Größe und Geometrie sind nicht festgelegt: Kuppel, Halbkugel oder ein langgestreckter linearer Körper, die Kante glatt, wellig oder rissig. Der Schirm ist im Vergleich zu Keramik und Beton extrem leicht; das Licht strahlt nach unten und beleuchtet die Textur seitlich weich. Geeignet für eine einzelne Hängung, eine Kaskade oder eine Gruppe über dem Tisch.",
        "Für Zellulose und PVA eignen sich nur LED-Lampen mit warmem Spektrum (etwa 2200–3000 K) und geringer Wärmeabgabe: Glühlampen und Halogenquellen überhitzen den Schirm. Reinigung mit weichem, trockenem Pinsel oder Staubsauger auf kleinster Stufe, ohne Einweichen und Lösungsmittel. Raum trocken mit normaler Luftfeuchte; Montage und elektrische Sicherheitsprüfung übernimmt ein Fachmann.",
      ]),
      alt: "Hängeleuchte mit strukturiertem Kuppelschirm aus Zellulosemasse: helle Außenfläche mit unregelmäßiger Kante und warmem goldenem Leuchten im Inneren.",
    },
    emotion: {
      kind: "Panel",
      title: "Emotion",
      genre: "Skulpturale Malerei",
      size: "54 × 39 × 3,5 cm",
      materials:
        "Eigene Mineral-Polymer-Reliefpaste, armierter Gipsträger, Acryl, Schutzlack, hölzerner Schattenkastenrahmen",
      components: [
        "Armierter Gipsträger",
        "Mehrschichtiges Relief aus Mineral-Polymer-Paste",
        "Acrylmalerei und Schutzlack",
        "Hölzerner Schattenkastenrahmen (Shadow Box)",
      ],
      passport: passport([
        "Eine tastbare abstrakte Arbeit an der Grenze von Skulptur und Malerei, die einen Moment reinen inneren Impulses sichtbar macht. Die Komposition ist um einen verschobenen Fluchtpunkt gebaut, von dem aus sich eine scharfe Radialwelle in alle Richtungen ausbreitet und in tiefem, mehrschichtigem Relief erstarrt. Die Dramaturgie entsteht aus dem Aufeinanderprallen der Temperaturen: feurige gelb-orange Grate schneiden in die dichte Tiefe von Indigo und gedämpftem Türkis.",
        "Mischtechnik: eigene Mineral-Polymer-Reliefpaste auf armierter Gipsbasis, Acryl und Schutzlack. Die Arbeit sitzt in einem hölzernen Schattenkastenrahmen (Shadow Box) und ist hängfertig. Einzelstück, Original.",
        "54 × 39 × 3,5 cm inklusive Rahmentiefe. Rissige, unregelmäßige Kanten treten aus der Ebene des Trägers heraus und geben dem Gefühl körperliches Gewicht; ändert sich das Licht, erwachen die Schatten im Relief und lassen die Arbeit anders klingen — vom Ausbruch der Expression bis zum leisen Nachklang.",
        "Nur trocken reinigen: weicher Pinsel oder trockenes Mikrofasertuch ohne Druck. Vor Feuchtigkeit, direkter Sonne und Hitze schützen; das vorstehende Relief ist zerbrechlich. Beim Bewegen die Arbeit am Schattenkastenrahmen halten, nicht an der Paste.",
      ]),
      alt: "Panel „Emotion“ an einer Wohnzimmerwand: feurige gelb-orange Strahlen im Relief laufen vom Zentrum über ein dunkles blau-türkises Feld.",
    },
    "stone-relief": {
      kind: "Panel",
      title: "Felsrelief",
      genre: "Wandbasrelief",
      size: "Nicht festgelegt · Tiefe 30–250 mm",
      materials:
        "Schaum, Armierungsgewebe, Fliesenkleber, Gips- und Zementmischungen, Dekorputz, Acryl, Mineralpigmente, Schutzbeschichtung",
      components: [
        "Leichter Träger mit formbildendem Volumen",
        "Armierungsgewebe in Zonen mit tiefen Überhängen",
        "Skulpturschicht aus Fliesenkleber und Mineralmasse",
        "Mehrschichtige Tönung und Schutzbeschichtung",
      ],
      passport: passport([
        "Ein dekoratives Relief, das die Textur von Felswänden, Brüchen und verwittertem Stein nachbildet. Die Arbeit entsteht von Hand, daher wiederholen sich Rissmuster, Tiefe der Absätze und Schattenübergänge nicht. Aufgabe des Objekts ist es, dem Interieur Volumen, Tastbarkeit und ein Gefühl natürlicher Monumentalität zu geben und dabei visuell leicht zu bleiben, besonders in Kombination mit indirektem Licht.",
        "Das Volumen entsteht aus Schaum und kombinierten leichten Füllstoffen; darüber liegen ein Armierungsgewebe und eine Skulpturschicht aus hoch haftendem Fliesenkleber, Gips- und Zementmischungen sowie Dekorputzen. Der Abschluss ist eine mehrschichtige Handtönung mit Acryl und Mineralpigmenten, mit Patinierung und matter Schutzbeschichtung.",
        "Die Größe ist nicht festgelegt: Das Relief folgt der Geometrie der Wand oder eines einzelnen Panels, die Tiefe der Vorsprünge beträgt 30 bis 250 mm. Die Palette reicht von hellen Kalk- und Sandtönen bis zu Graphit, Basalt und Terrakotta. Die Konstruktion erlaubt es, Kanäle für versteckte LED-Beleuchtung und Nischen vorab anzulegen.",
        "Trocken mit weichem Pinsel oder Staubsauger reinigen; geschützte Oberflächen dürfen leicht feucht ohne Scheuermittel und aggressive Chemie abgewischt werden. Für Bäder und Spa-Bereiche wird eine verstärkte wasserabweisende Imprägnierung aufgetragen. Nach dem vollständigen Trocknen ist das Material geruchlos und staubt nicht.",
      ]),
      alt: "Felsrelief in einer Nische mit warmem Licht: voluminöse Absätze und Risse, die an verwitterten Stein erinnern.",
    },
    "planter-slab": {
      kind: "Pflanzgefäß",
      title: "Schicht",
      genre: "Block-Pflanzgefäß",
      size: "Nicht festgelegt",
      materials:
        "Schaum, Armierungsgewebe, Fliesenkleber, dekorative Mineralmassen, Acryl, Pigmente, Schutzbeschichtung",
      components: [
        "Körper aus Schaum",
        "Armierungsgewebe",
        "Skulpturschicht aus Fliesenkleber mit Textur geschichteten Steins",
        "Verdecktes Innengefäß mit Drainage",
        "Schutzbeschichtung",
      ],
      passport: passport([
        "Ein niedriges, langgestrecktes Block-Pflanzgefäß aus horizontalen Steinschichten. Die geschichtete Textur mit Brüchen und Absplitterungen erinnert an nacktes Gestein; die Form hält die Linie eines Parterres oder einer Terrasse und wirkt als eigenständiges skulpturales Objekt.",
        "Dieselbe Technik wie bei den Felsreliefs, aber im kleinen Maßstab: Körper aus Schaum, Armierungsgewebe und eine Skulpturschicht aus Fliesenkleber mit dekorativer Kunststeintextur. Schichten und Risse werden von Hand herausgearbeitet, danach wird die Oberfläche mit Acryl und Mineralpigmenten getönt und mit einer Schutzbeschichtung versiegelt.",
        "Größe und Proportionen sind nicht festgelegt: Die Form folgt der Aufgabe — vom niedrigen Gartenblock bis zum langgestreckten Gefäß. Durch den Schaumkern ist die Konstruktion leicht; im Inneren ist ein verdecktes Gefäß für die Pflanze mit Drainage vorgesehen.",
        "Trocken mit weichem Pinsel reinigen; die geschützte Oberfläche kann mit leicht feuchtem Tuch ohne Scheuermittel abgewischt werden. Kein stehendes Wasser auf der Oberfläche und keine Staunässe im Substrat zulassen; im Freien sollte das Pflanzgefäß im Winter besser in einen trockenen Raum gestellt werden.",
      ]),
      alt: "Pflanzgefäß „Schicht“: ein niedriger grauer Block mit geschichteter Steintextur und tiefen Rissen.",
    },
    "botanical-triptych": {
      kind: "Triptychon",
      title: "Botanisches Triptychon",
      genre: "Set aus 3D-Reliefpanels",
      size: "3 Panels · je 40 × 60 cm",
      materials: "Kiefer, Kork, Metall, Designkarton, Acrylfarben, Lack",
      components: [
        "Panel „Monstera“",
        "Panel „Palmblatt“",
        "Panel „Cymbidium-Orchidee“",
        "Metallgerüst der Blätter und Blüten",
        "Dünne Kiefernrahmen",
      ],
      passport: passport([
        "Ein Set aus drei strukturierten Reliefpanels mit tropischen Motiven: Monstera-Blätter, ein Palmblatt und eine Cymbidium-Orchidee. Jedes Element ist von Hand gefertigt und künstlerisch bemalt; die plastischen Blätter und Blüten werfen Schatten, sodass sich die Panels im Tagesverlauf mit dem Licht verändern.",
        "Mischtechnik: Kiefer, Kork, Designkarton, Metallgerüst und Acrylmalerei mit Schutzlack. Blätter und Blüten am Metallgerüst lassen sich leicht biegen und verändern so das Relief; dünne Kiefernrahmen verbinden die drei Panels zu einem Set. Die Arbeit existiert als Einzelstück.",
        "Drei Panels von je 40 × 60 cm in dünnen Rahmen. Die Panels lassen sich senkrecht oder waagerecht anordnen und ergeben 4–6 verschiedene Kompositionen; im Interieur kann das Set mit einem tiefen Rahmen und eingebautem LED-Modul ergänzt werden, das die Panels in ein Lichtobjekt verwandelt.",
        "Trocken mit weichem Pinsel oder Mikrofasertuch reinigen; vor Feuchtigkeit, direkter Sonne und Hitze schützen. Die Reliefblätter und -blüten sind zerbrechlich — beim Bewegen das Panel am Rahmen halten, nicht an den vorstehenden Elementen.",
      ]),
      alt: "Botanisches Triptychon: drei Reliefpanels mit goldenen Monstera- und Palmblättern und einer Orchidee in dünnen Rahmen.",
    },
    "planter-boulder": {
      kind: "Pflanzgefäß",
      title: "Findling",
      genre: "Bodenpflanzgefäß",
      size: "Nicht festgelegt",
      materials:
        "Schaum, Armierungsgewebe, Fliesenkleber, dekorative Mineralmassen, Acryl, Pigmente, Schutzbeschichtung",
      components: [
        "Körper aus Schaum",
        "Armierungsgewebe",
        "Skulpturschicht aus Fliesenkleber mit Textur gebrochenen Steins",
        "Verdecktes Innengefäß mit Drainage",
        "Schutzbeschichtung",
      ],
      passport: passport([
        "Ein Pflanzgefäß in Form eines großen gespaltenen Findlings mit tiefen Rissen und Absplitterungen. Der warme Sandstein kontrastiert mit dem Grün einer Nadelpflanze; das Objekt bildet eine Terrassen- oder Eingangskomposition und wirkt wie ein Naturfund, nicht wie ein Gefäß.",
        "Der Schaumkern wird mit Gewebe armiert und mit Fliesenkleber beschichtet; die Kunststeintextur mit Brüchen und Adern entsteht von Hand. Der Abschluss ist eine mehrschichtige Tönung mit Acryl und Mineralpigmenten in warmem Sandstein und eine matte Schutzbeschichtung.",
        "Die Größe ist nicht festgelegt: Proportionen und Risstiefe richten sich nach der Pflanze und dem Maßstab des Raums. Die Konstruktion ist leicht, wirkt aber massiv; im Inneren befindet sich ein verdecktes Gefäß mit Drainage.",
        "Trocken mit weichem Pinsel reinigen, geschützte Oberflächen mit leicht feuchtem Tuch ohne Scheuermittel abwischen. Auf die Drainage achten und stehendes Wasser vermeiden; bei Aufstellung im Freien im Winter in einen trockenen Raum stellen.",
      ]),
      alt: "Pflanzgefäß „Findling“: ein gespaltener Sandsteinfindling mit Rissen, in dem ein Nadelbaum wächst.",
    },
    "bottom-of-the-universe": {
      kind: "Gemälde",
      title: "Am Grund des Universums",
      genre: "Abstrakte Malerei",
      size: "30 × 40 cm",
      materials: "Leinwand, Acryl, Mischtechnik, Schutzlack",
      components: [
        "Leinwand auf Keilrahmen",
        "Acryl und plastische Pinselstriche",
        "Punktmalerei und Spritzer",
        "Schutzlack",
      ],
      passport: passport([
        "Eine abstrakte Komposition, die wie die Karte einer anderen Welt wirkt: Türkis- und tiefblaue Ströme treffen auf feurig rote und gelbe Wirbel, weiße Spritzer und verstreute schwarze und weiße Punkte. Die Leinwand kann waagerecht oder senkrecht gehängt werden — ein Wechsel der Ausrichtung verändert das Muster und den Sammelpunkt der Komposition.",
        "Leinwand, Acryl, Mischtechnik. Die Farbe wird mit Pinsel und Spachtel aufgetragen, kombiniert mit plastischen Strichen, Spritzern und Punktmalerei; die Textur tritt stellenweise über die Leinwandfläche hinaus. Abschluss — Schutzlack.",
        "30 × 40 cm. Ohne Rahmen oder in dünnem Rahmen ausgestellt; dichte Textur und satte Farbe machen die Arbeit zum Akzent an heller oder dunkler Wand. Ausrichtung — waagerecht oder senkrecht.",
        "Trocken mit weichem Pinsel oder trockenem Mikrofasertuch reinigen, ohne Feuchtigkeit und Reinigungsmittel. Vor direkter Sonne und Hitze schützen; beim Transport die vorstehende Textur nicht drücken.",
      ]),
      alt: "Gemälde „Am Grund des Universums“: türkise, blaue, feurig rote und gelbe Ströme mit weißen Spritzern und schwarzen Punkten.",
    },
    "planter-monolith": {
      kind: "Pflanzgefäß",
      title: "Monolith",
      genre: "Bodenpflanzgefäß",
      size: "Nicht festgelegt",
      materials:
        "Schaum, Armierungsgewebe, Fliesenkleber, dekorative Mineralmassen, Acryl, Pigmente, Schutzbeschichtung",
      components: [
        "Körper aus Schaum",
        "Armierungsgewebe",
        "Skulpturschicht aus Fliesenkleber mit Textur abgeschlagenen Steins",
        "Verdecktes Innengefäß mit Drainage",
        "Schutzbeschichtung",
      ],
      passport: passport([
        "Ein quadratisches Monolith-Pflanzgefäß mit rauer, abgeschlagener Oberfläche aus hellem Stein. Die offene Geometrie des Würfels und tiefe Risse entlang der Kanten erinnern an einen aus dem Fels gehauenen Block; Sukkulenten und hängende Triebe mildern die strenge Form.",
        "Der Schaumkörper wird mit Gewebe armiert und mit Fliesenkleber beschichtet; große Abschläge, Risse und Unregelmäßigkeiten des Kunststeins entstehen von Hand. Tönung mit Acryl und Mineralpigmenten in hellem Kalkstein, Abschluss — matte Schutzbeschichtung.",
        "Die Größe ist nicht festgelegt: in der gezeigten Variante ein hoher quadratischer Block für mehrere Pflanzen. Der leichte Schaumkern ist durch eine Armierungsschicht und ein verdecktes Innengefäß mit Drainage ergänzt.",
        "Trocken mit weichem Pinsel reinigen, die geschützte Oberfläche kann mit leicht feuchtem Tuch abgewischt werden. Sukkulenten brauchen mäßiges Gießen und guten Abzug, ohne stehendes Wasser; im Winter wird das Pflanzgefäß im Freien in einen trockenen Raum gestellt.",
      ]),
      alt: "Pflanzgefäß „Monolith“: ein quadratischer Block aus hellem Stein mit Rissen, in dem Sukkulenten und hängende Triebe wachsen.",
    },
    comet: {
      kind: "Gemälde",
      title: "Komet",
      genre: "Abstrakte Malerei",
      size: "30 × 40 cm",
      materials: "Leinwand, Acryl, Mischtechnik, Schutzlack",
      components: [
        "Leinwand auf Keilrahmen",
        "Pastose Striche und gekratzte Rillen",
        "Goldene Spritzer und Akzente",
        "Schutzlack",
      ],
      passport: passport([
        "Eine explosive Abstraktion, in der goldene Strahlen aus einer dunklen Mitte hervorstieben und ein türkis-blaues Feld sowie einen rosa-roten Strom durchschneiden. Die Komposition lebt vom Kontrast zwischen kaltem Himmel und warmem Schweif und erinnert an einen Kometen, erstarrt im Moment des Aufleuchtens.",
        "Leinwand, Acryl, Mischtechnik. Dichte pastose Textur, gekratzte Rillen und goldene Spritzer; die Striche sind mit Spachtel und Pinsel in mehreren Schichten aufgetragen. Abschluss — Schutzlack.",
        "30 × 40 cm, Hochformat. Textur und goldene Akzente lesen sich bei Tageslicht und warmem Kunstlicht unterschiedlich; die Arbeit braucht keinen Rahmen.",
        "Trocken mit weichem Pinsel oder trockenem Mikrofasertuch reinigen, ohne Feuchtigkeit und Lösungsmittel. Vor direkter Sonne und Hitze schützen; die vorstehende Textur beim Transport nicht drücken.",
      ]),
      alt: "Gemälde „Komet“: goldene Strahlen und schwarze Adern laufen vom Zentrum über ein türkis-blaues und rosa-rotes Feld.",
    },
    "planter-bowl": {
      kind: "Pflanzgefäß",
      title: "Schale",
      genre: "Schalen-Pflanzgefäß",
      size: "Nicht festgelegt",
      materials:
        "Schaum, Armierungsgewebe, Fliesenkleber, dekorative Mineralmassen, Acryl, Pigmente, Schutzbeschichtung",
      components: [
        "Körper aus Schaum",
        "Armierungsgewebe",
        "Skulpturschicht aus Fliesenkleber mit Textur warmen Steins",
        "Verdecktes Innengefäß mit Drainage",
        "Schutzbeschichtung",
      ],
      passport: passport([
        "Ein rundes Schalen-Pflanzgefäß, das an einen großen Flusskiesel oder einen Steinmörser erinnert. Die ruhige, geschlossene Form mit strukturierter Oberfläche in warmem Stein sammelt den Raum um sich und wirkt besonders gut mit Bäumen und Sträuchern.",
        "Der Schaumkern wird mit Gewebe armiert und mit Fliesenkleber beschichtet; Sprenkel, Abschläge und Rauheit des Kunststeins entstehen von Hand. Abschluss — mehrschichtige Tönung mit Acryl und Mineralpigmenten in warmem Sandstein und matte Schutzbeschichtung.",
        "Die Größe ist nicht festgelegt: Die Schale kann niedrig und breit oder hoch und kompakt sein — die Proportionen richten sich nach dem Wurzelwerk der Pflanze. Das Innengefäß ist verborgen, Drainage ist vorgesehen.",
        "Trocken mit weichem Pinsel reinigen; die geschützte Oberfläche kann mit leicht feuchtem Tuch ohne Scheuermittel abgewischt werden. Drainage kontrollieren, stehendes Wasser vermeiden; im Freien wird das Pflanzgefäß im Winter in einen trockenen Raum gestellt.",
      ]),
      alt: "Pflanzgefäß „Schale“: ein runder strukturierter Stein in warmem Ton mit einem Olivenbaum im Hof.",
    },
    "planter-wave": {
      kind: "Pflanzgefäß",
      title: "Welle",
      genre: "Skulpturales Pflanzgefäß",
      size: "Nicht festgelegt",
      materials:
        "Schaum, Armierungsgewebe, Fliesenkleber, dekorative Mineralmassen, Acryl, Pigmente, Schutzbeschichtung",
      components: [
        "Körper aus Schaum",
        "Armierungsgewebe",
        "Skulpturschicht aus Fliesenkleber mit wellenförmigen Rippen",
        "Verdecktes Innengefäß mit Drainage",
        "Schutzbeschichtung",
      ],
      passport: passport([
        "Ein skulpturales Pflanzgefäß mit fließenden Rippen, als hätte Wasser sie aus Sandstein geschliffen. Sanfte Wellen steigen spiralförmig von der Basis zum breiten Rand auf; warmer Stein und lebendige Blätter betonen den natürlichen Charakter der Form.",
        "Schaum, Armierungsgewebe und Fliesenkleber; eine dekorative Schicht in Sandsteinoptik. Die wellenförmigen Rippen werden von Hand geformt und geschnitten, dann mit Acryl und Mineralpigmenten getönt und mit einer Schutzbeschichtung versiegelt.",
        "Die Größe ist nicht festgelegt; in der gezeigten Variante ein hoher, nach unten schmaler werdender Körper mit offener Oberseite. Der leichte Kern und das verdeckte Innengefäß mit Drainage erlauben den Einsatz sowohl im Interieur als auch auf der Terrasse.",
        "Trocken mit weichem Pinsel reinigen, die geschützte Oberfläche kann mit leicht feuchtem Tuch abgewischt werden. Stehendes Wasser und Staunässe vermeiden; bei Aufstellung im Freien im Winter in einen trockenen Raum stellen.",
      ]),
      alt: "Pflanzgefäß „Welle“: ein hohes sandfarbenes Pflanzgefäß mit weichen wellenförmigen Rippen und Grün an der Oberseite.",
    },
    "milky-drift": {
      kind: "Panel",
      title: "Milchdrift",
      genre: "Abstraktes, strukturiertes Wandpanel",
      size: "93 × 56 cm",
      materials:
        "Strukturpaste (Modelliermasse), Acryl, metallisierte Pigmente, Blattgold und Blattbronze, halbmatter Acryllack; Leinwand mit Sperrholz verstärkt",
      components: [
        "Leinwand, rückseitig mit Sperrholz verstärkt",
        "Relief aus Strukturpaste",
        "Acryl, metallisierte Pigmente sowie Blattgold und Blattbronze",
        "Halbmatte Acryllack-Schicht",
      ],
      passport: passport([
        "Ein abstraktes, strukturiertes Panel, inspiriert von Tiefraumbildern des Hubble-Teleskops. Der türkisfarbene Streifen in der Mitte erinnert an leuchtendes interstellares Gas, das sich durch dichte dunkle Wolken bahnt, während goldene und bronzene Akzente wie Sternenstaub wirken. Das Hochformat und der tiefe dunkle Hintergrund sammeln die Komposition um die leuchtende Mitte.",
        "Mischtechnik: Strukturpaste (Modelliermasse), Acryl, metallisierte Pigmente sowie Blattgold und Blattbronze in Gold- und Bronzetönen. Der Träger ist eine Leinwand, die rückseitig mit aufgeklebtem Sperrholz verstärkt ist; der Abschluss ist ein halbmatter Acryllack. Die Arbeit existiert als Einzelstück (1/1, Original).",
        "93 × 56 cm (Höhe × Breite), Hochformat. Relief und goldene Akzente fangen das Licht unterschiedlich ein: Gerichtetes Seiten- oder Oberlicht bringt die Textur am besten zur Geltung — Volumen und der Eindruck von Sternenstaub verändern sich je nach Licht im Raum.",
        "In trockenen Räumen, fern von direkter Feuchtigkeit und Heizkörpern aufstellen. Pflege: weicher Trockenpinsel oder Federstaubwedel, ohne Feuchtigkeit und Reinigungsmittel; beim Bewegen das Relief nicht drücken oder biegen.",
      ]),
      alt: "Panel „Milchdrift“ mit türkisfarbenem Streifen und goldenen Akzenten auf dunklem Grund in einem hellen Wohnzimmer-Interieur.",
    },
  },
};
