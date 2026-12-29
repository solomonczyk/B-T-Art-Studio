import type { Dictionary, PassportSection } from "./types";

const passportTitles = [
  "Koncept i karakter",
  "Materijali i tehnika",
  "Dimenzije i posebnosti",
  "Nega i nijanse",
] as const;

const passport = (texts: [string, string, string, string]): PassportSection[] =>
  texts.map((text, index) => ({ title: passportTitles[index], text }));

export const sr: Dictionary = {
  locale: "sr",
  seo: {
    title: "B&T Art Studio — radionica ručnog rada",
    description:
      "Postavka studija B&T Art Studio: svetiljke, slikarstvo i paneli, kameni reljefi i saksije — dvanaest radova iz 2026.",
  },
  brand: {
    name: "B&T Art Studio",
    tagline: "radionica ručnog rada",
  },
  nav: {
    directions: "Pravci",
    gallery: "Postavka",
    breakdown: "Detalji",
    video: "Video",
    contact: "Kontakt",
  },
  ui: {
    skip: "Pređi na postavku",
    menu: "Otvori meni",
    close: "Zatvori",
    language: "Jezik",
    prev: "Nazad",
    next: "Napred",
    openWork: "Otvori karticu rada",
    openVideo: "Pogledaj video",
    scroll: "Skrolujte nadole",
    photos: "fotografija",
    prevImage: "Prethodna fotografija",
    nextImage: "Sledeća fotografija",
  },
  hero: {
    eyebrow: "Radionica ručnog rada · 2026.",
    titleTop: "Ručna",
    titleAccent: "tekstura",
    lead: "Svetiljke, slikarstvo, kameni reljefi i saksije. Dvanaest radova sastavljenih ručno od materijala koji čuva trag alata.",
    meta: ["12 radova", "4 pravca", "2026."],
    ctaGallery: "Pogledaj postavku",
    ctaVideo: "Video radova",
    featuredLabel: "02 — Panel „Emocija“, 2026.",
    stamp: "RUČNI RAD · B&T ART STUDIO · ",
  },
  ticker: ["Svetiljke", "Slikarstvo", "Zidovi u kamenu", "Saksije", "Ručna tekstura"],
  manifest: {
    label: "00 — O radionici",
    statement:
      "Radionica radi sa volumenom, *teksturom* i *svetlošću*. Stiropor, celuloza, gips, metal i pigment postaju svetiljke, paneli i saksije — *sloj po sloj*.",
    note: "Ovde nijedna površina nije slučajna: svaki reljef, rez i potez ostaje onakav kakvim ga je ruka ostavila.",
    columns: [
      {
        title: "Materijal",
        text: "Celuloza, stiropor, gips, lepak za pločice, metal, drvo, platno i pigment. Osnova određuje kako će se forma ponašati.",
      },
      {
        title: "Zanat",
        text: "Rezanje, oblikovanje, armiranje, modelovanje teksture i slikanje. Tragovi alata ostaju deo rada.",
      },
      {
        title: "Postavka",
        text: "Dvanaest radova u četiri pravca: od svetlosti i slikarstva do kamenih reljefa i saksija.",
      },
    ],
  },
  directions: {
    label: "01 — Pravci",
    title: "Četiri",
    titleAccent: "pravca",
    description:
      "Od svetiljki do saksija. Svaki pravac ima svoj materijal, razmeru i način rada sa površinom.",
    hint: "Skrolujte nadole — niz se kreće u stranu",
    openHint: "Prikaži u postavci",
    endCardIndex: "05",
    endCardTitle: "Cela postavka",
    endCardText: "Sakupite svih dvanaest radova u jedan niz.",
    endCardCta: "Otvori postavku",
  },
  gallery: {
    label: "02 — Postavka",
    title: "Izabrani",
    titleAccent: "radovi",
    description:
      "Dvanaest radova iz 2026. U kartici — galerija fotografija, dimenzije, materijali, sastavni delovi i pasoš rada.",
    filterLabel: "Pravac",
    all: "Svi",
    shownPrefix: "Prikazano",
    modal: {
      about: "O radu",
      passport: "Pasoš rada",
      size: "Dimenzije",
      materials: "Materijali",
      components: "Sastavni delovi",
      genre: "Žanr",
      year: "Godina",
      category: "Pravac",
    },
  },
  breakdown: {
    label: "03 — Detalji rada",
    title: "Kako je građena",
    titleAccent: "„Emocija“",
    lead: "Panel se sastoji od četiri ključna elementa. Kliknite na tačku na snimku ili izaberite stavku sa liste.",
    hint: "Kliknite na tačke na slici",
    listLabel: "Ključni elementi",
    caption: "Panel „Emocija“ · 2026.",
    hotspots: {
      wave: {
        title: "Radijalni talas",
        text: "Pomerena tačka nedogleda malo iznad centra okuplja kompoziciju: oštri zraci razilaze se na sve strane i zaustavljaju u dubokom višeslojnom reljefu. Kada se svetlo promeni, senke unutar talasa ožive i menjaju zvučanje rada.",
      },
      temperature: {
        title: "Sudar temperatura",
        text: "Vatreni žuto-narandžasti grebeni zasecaju hladna polja plave, indigo i prigušene tirkizne. Kontrast toplog i hladnog drži dramatiku panela i ne da oku da se zaustavi.",
      },
      edge: {
        title: "Razderana ivica",
        text: "Ivice panela su namerno neravne i izlaze iz ravni osnove. One oslobađaju rad od konvencije ravne slike i daju impulsu fizičku težinu i volumen.",
      },
      frame: {
        title: "Kutija-okvir",
        text: "Drveni kutija-okvir (shadow box) dubine 3,5 cm štiti reljef sa svih strana, dodaje senke po obodu i omogućava da se rad odmah okači na zid.",
      },
    },
  },
  fragments: {
    label: "Fragmenti",
    aria: "Uvećani fragmenti radova",
  },
  video: {
    label: "04 — Video",
    title: "Radovi",
    titleAccent: "u pokretu",
    description:
      "Snimci iz radionice i kratki videozapisi: sastavljanje svetiljki, reljefi od stiropora i slikarstvo izbliza.",
    youtubeLabel: "YouTube",
    youtubeNote: "Video radova",
    youtubeCta: "Pogledaj na YouTube",
    tiktokLabel: "TikTok",
    tiktokNote: "Kratki videozapisi",
    tiktokCta: "Pogledaj na TikTok",
    items: {
      y1: { title: "Sastavljanje svetiljke s celuloznim abažurom", meta: "YouTube · video rada" },
      y2: { title: "Kameni reljef: armiranje i tekstura", meta: "YouTube · video rada" },
      t1: { title: "Tekstura „Emocije“ izbliza", meta: "TikTok · kratak video" },
      t2: { title: "Botanički triptih u spavaćoj sobi", meta: "TikTok · kratak video" },
    },
  },
  contact: {
    label: "05 — Kontakt",
    title: "Pišite",
    titleAccent: "radionici",
    text: "Za kontakt koristite kanal koji vam odgovara. Poruke čita majstor.",
    cardTitle: "Kanali i mreže",
    cardText: "Video radova i kratke beleške izlaze na YouTube, TikTok, Instagram i Telegram.",
    socialsLabel: "Društvene mreže",
    channels: {
      telegram: { label: "Telegram", note: "Poruka" },
      whatsapp: { label: "WhatsApp", note: "Poruka" },
      email: { label: "Imejl", note: "Pismo" },
    },
    socials: {
      youtube: { note: "Video radova" },
      tiktok: { note: "Kratki videozapisi" },
      instagram: { note: "Fotografije radova" },
      telegram: { note: "Beleške iz radionice" },
    },
  },
  footer: {
    demoNotice: "Demo: videozapisi i društvene mreže su privremeni podaci.",
    rights: "Radionica ručnog rada",
    top: "Na vrh",
  },
  categories: {
    light: {
      label: "Svetiljke",
      description:
        "Viseće svetiljke s ručno oblikovanim abažurima: celulozna masa, neravna ivica i toplo svetlo.",
    },
    painting: {
      label: "Slikarstvo",
      description: "Slikarstvo i reljefni paneli: boja, tekstura i volumen sastavljeni sloj po sloj.",
    },
    walls: {
      label: "Zidovi u kamenu",
      description:
        "Kameni reljefi za zidove: stiropor, armaturna mrežica i lepak za pločice pod teksturom kamena.",
    },
    planters: {
      label: "Saksije",
      description:
        "Saksije u tehnici kamenog reljefa: lagana osnova i ručno modelovan kamen u maloj razmeri.",
    },
  },
  works: {
    "cellulose-pendant": {
      kind: "Svetiljka",
      title: "Svetiljka s celuloznim abažurom",
      genre: "Viseća svetiljka",
      size: "Nije fiksirana",
      materials:
        "Celulozna masa od kutija za jaja na vezivnom PVA, akrilne boje i pigmenti, zaštitni lak, grlo, viseći kabl, plafonski nosač",
      components: [
        "Oblikovan abažur od celulozne mase",
        "Unutrašnje i spoljašnje ručno toniranje",
        "Električno grlo i viseći kabl",
        "Plafonska čaša i nosač",
      ],
      passport: passport([
        "Svetiljka s organskim abažurom od reciklirane celuloze koji podseća na prirodni kamen, koru ili izvetreli reljef. Ručno oblikovanje daje neravnu ivicu i taktilnu površinu, pa je svaki primerak jedinstven. Danju objekat radi kao skulpturalni akcenat, a kada se uključi otkriva unutrašnji reljef i daje toplo, meko svetlo bez oštrih granica.",
        "Abažur se ručno oblikuje od celulozne mase na bazi kutija za jaja i vezivnog PVA. Unutrašnja i spoljašnja površina toniraju se akrilnim bojama i pigmentima i prekrivaju zaštitnim lakom; u pojedinim izvedbama koriste se patina i metalizirani sastavi. Električni deo — grlo, viseći kabl i plafonska čaša.",
        "Dimenzija i geometrija nisu fiksirane: kupola, polusfera ili izduženo linearno telo, ivica — ravna, talasasta ili razderana. Abažur je izuzetno lagan u odnosu na keramiku i beton; svetlo je usmereno nadole uz meko bočno osvetljenje teksture. Pogodna je za pojedinačno vešanje, kaskadu ili grupu iznad stola.",
        "Za celulozu i PVA odgovaraju samo LED sijalice toplog spektra (oko 2200–3000 K) sa malim oslobađanjem toplote: sijalice sa žarnom niti i halogene pregrejavaju abažur. Čišćenje — suvom mekom četkom ili usisivačem na minimalnoj snazi, bez potapanja i rastvarača. Prostorija — suva, sa normalnom vlažnošću; montažu i proveru električne bezbednosti obavlja stručnjak.",
      ]),
      alt: "Viseća svetiljka s teksturiranim kupolastim abažurom od celulozne mase: svetla spoljašnja površina s neravnom ivicom i toplo zlatno svetlo unutra.",
    },
    emotion: {
      kind: "Panel",
      title: "Emocija",
      genre: "Skulpturalno slikarstvo",
      size: "54 × 39 × 3,5 cm",
      materials:
        "Autorska mineralno-polimerna reljefna pasta, armirana gipsana osnova, akril, zaštitni lak, drveni kutija-okvir",
      components: [
        "Armirana gipsana osnova",
        "Višeslojni reljef od mineralno-polimerne paste",
        "Akrilno slikanje i zaštitni lak",
        "Drveni kutija-okvir (shadow box)",
      ],
      passport: passport([
        "Taktilno apstraktno delo na granici skulpture i slikarstva koje vizualizuje trenutak čistog unutrašnjeg impulsa. Kompozicija je izgrađena oko pomerene tačke nedogleda od koje se na sve strane razilazi oštar radijalni talas, zaustavljen u dubokom višeslojnom reljefu. Dramaturgija se gradi na sudaru temperatura: vatreni žuto-narandžasti grebeni zasecaju gustu dubinu indiga i prigušene tirkizne.",
        "Mešovita tehnika: autorska mineralno-polimerna reljefna pasta na armiranoj gipsanoj osnovi, akril i zaštitni lak. Rad je uokviren drvenim kutija-okvirom (shadow box) i spreman za vešanje. Jedinstven primerak, original.",
        "54 × 39 × 3,5 cm s obzirom na dubinu okvira. Razderane neravne ivice izlaze iz ravni osnove i daju doživljaju fizičku težinu; kada se svetlo promeni, senke unutar reljefa ožive i teraju rad da zvuči drugačije — od eksplozije ekspresije do tihog odjeka.",
        "Samo suvo čišćenje: meka četka ili suva mikrofibra bez pritiska. Čuvati od vlage, direktne sunčeve svetlosti i zagrevanja; izbočeni reljef je krhak. Pri pomeranju držati rad za kutija-okvir, a ne za pastu.",
      ]),
      alt: "Panel „Emocija“ na zidu dnevne sobe: reljefni vatreni žuto-narandžasti zraci razilaze se iz centra po tamnom plavo-tirkiznom polju.",
    },
    "stone-relief": {
      kind: "Panel",
      title: "Kameni reljef",
      genre: "Zidni bareljef",
      size: "Nije fiksiran · dubina 30–250 mm",
      materials:
        "Stiropor, armaturna mrežica, lepak za pločice, gipsane i cementne mešavine, dekorativni malter, akril, mineralni pigmenti, zaštitni premaz",
      components: [
        "Lagana osnova sa formirajućim volumenom",
        "Armaturna mrežica u zonama dubokih izbočina",
        "Skulpturalni sloj od lepka za pločice i mineralnih sastava",
        "Višeslojno toniranje i zaštitni premaz",
      ],
      passport: passport([
        "Dekorativni reljef koji ponavlja teksturu kamenih stena, rascepa i izvetrelog kamena. Rad nastaje ručno, pa se crtež pukotina, dubina useka i prelazi senki ne ponavljaju. Zadatak objekta je da enterijeru doda volumen, taktilnost i osećaj prirodne monumentalnosti, zadržavajući vizuelnu lakoću, naročito u kombinaciji sa skrivenim osvetljenjem.",
        "Volumen se oblikuje od stiropora i kombinovanih lakih punjenja; preko njega se postavlja armaturna mrežica i skulpturalni sloj od lepka za pločice visoke fiksacije, gipsanih i cementnih mešavina, dekorativnih maltera. Završna obrada — višeslojno ručno toniranje akrilom i mineralnim pigmentima sa patiniranjem i mat zaštitnim premazom.",
        "Dimenzija nije fiksirana: reljef se gradi prema geometriji zida ili zasebnog panela, dubina izbočina — od 30 do 250 mm. Paleta — od svetlih krečnjačkih i peščanih tonova do grafita, bazalta i terakote. Konstrukcija omogućava da se unapred predvide kanali za skriveno LED osvetljenje i niše.",
        "Suvo čišćenje mekom četkom ili usisivačem; zaštićene površine dozvoljavaju lagano vlažno brisanje bez abraziva i agresivne hemije. Za kupatila i SPA zone nanosi se pojačana vodootporna impregnacija. Nakon potpunog sušenja materijal nema miris i ne praši.",
      ]),
      alt: "Kameni reljef u niši sa toplim osvetljenjem: voluminozni useci i pukotine koji podsećaju na izvetreli kamen.",
    },
    "planter-slab": {
      kind: "Saksija",
      title: "Sloj",
      genre: "Saksija-blok",
      size: "Nije fiksirana",
      materials:
        "Stiropor, armaturna mrežica, lepak za pločice, dekorativni mineralni sastavi, akril, pigmenti, zaštitni premaz",
      components: [
        "Telo od stiropora",
        "Armaturna mrežica",
        "Skulpturalni sloj od lepka za pločice sa teksturom slojevitog kamena",
        "Skrivena unutrašnja posuda sa drenažom",
        "Zaštitni premaz",
      ],
      passport: passport([
        "Niska izdužena saksija-blok sastavljena od horizontalnih kamenih slojeva. Slojevita tekstura sa rascepima i odlomcima podseća na ogoljenu stenu; forma drži liniju partera ili terase i deluje kao samostalan skulpturalni objekat.",
        "Ista tehnologija kao kod kamenih reljefa, ali u maloj razmeri: telo od stiropora, armaturna mrežica i skulpturalni sloj od lepka za pločice sa dekorativnom teksturom veštačkog kamena. Slojevi i pukotine se obrađuju ručno, zatim se površina tonira akrilom i mineralnim pigmentima i zatvara zaštitnim sastavom.",
        "Dimenzija i proporcije nisu fiksirane: forma prati zadatak — od niskog baštenskog bloka do izdužene posude. Konstrukcija je lagana zahvaljujući stiropor osnovi, unutra je predviđena skrivena posuda za biljku sa drenažom.",
        "Suvo čišćenje mekom četkom; zaštićena površina može se brisati blago vlažnom krpom bez abraziva. Ne dozvoliti zadržavanje vode na površini i prekomernu vlažnost zemljišta; spoljnu saksiju je zimi bolje preneti u suvu prostoriju.",
      ]),
      alt: "Saksija „Sloj“: nizak sivi blok sa slojevitom teksturom kamena i dubokim pukotinama.",
    },
    "botanical-triptych": {
      kind: "Triptih",
      title: "Botanički triptih",
      genre: "Komplet reljefnih 3D panela",
      size: "3 panela · 40 × 60 cm svaki",
      materials: "Bor, pluta, metal, dizajnerski karton, akrilne boje, lak",
      components: [
        "Panel „Monstera“",
        "Panel „Palmin list“",
        "Panel „Orhideja cimbidijum“",
        "Metalni okvir listova i cveća",
        "Tanki borovi ramovi",
      ],
      passport: passport([
        "Komplet od tri teksturirana reljefna panela sa tropskim motivima: listovi monstere, palmin list i orhideja cimbidijum. Svaki element je ručno izrađen i umetnički oslikan; voluminozni listovi i cveće bacaju senke, pa se paneli menjaju tokom dana zajedno sa svetlom.",
        "Mešovita tehnika: bor, pluta, dizajnerski karton, metalni okvir i akrilno slikanje sa zaštitnim lakom. Listovi i cveće na metalnom okviru mogu se blago savijati, menjajući reljef; tanki borovi ramovi spajaju tri panela u jedan komplet. Rad postoji u jednom primerku.",
        "Tri panela 40 × 60 cm svaki u tankim ramovima. Paneli se mogu postavljati uspravno ili vodoravno, sklapajući 4–6 različitih kompozicija; u enterijeru se komplet može dopuniti dubokim ramom sa ugrađenim LED modulom, pretvarajući panel u svetlosni objekat.",
        "Suvo čišćenje mekom četkom ili krpom od mikrofibre; čuvati od vlage, direktne sunčeve svetlosti i zagrevanja. Reljefni listovi i cveće su krhki — pri pomeranju držati panel za ram, a ne za izbočene elemente.",
      ]),
      alt: "Botanički triptih: tri reljefna panela sa zlatnim listovima monstere, palme i orhidejom u tankim ramovima.",
    },
    "planter-boulder": {
      kind: "Saksija",
      title: "Gromada",
      genre: "Podna saksija",
      size: "Nije fiksirana",
      materials:
        "Stiropor, armaturna mrežica, lepak za pločice, dekorativni mineralni sastavi, akril, pigmenti, zaštitni premaz",
      components: [
        "Telo od stiropora",
        "Armaturna mrežica",
        "Skulpturalni sloj od lepka za pločice sa teksturom rascepljenog kamena",
        "Skrivena unutrašnja posuda sa drenažom",
        "Zaštitni premaz",
      ],
      passport: passport([
        "Saksija u obliku krupne rascepljene gromade sa dubokim pukotinama i odlomcima. Topli peščani kamen je u kontrastu sa zelenilom četinarske biljke; objekat gradi kompoziciju terase ili ulaza i čita se kao prirodni nalaz, a ne kao posuda.",
        "Stiropor osnova se armira mrežicom i prekriva slojem lepka za pločice; tekstura veštačkog kamena sa rascepima i žilama oblikuje se ručno. Završna obrada — višeslojno toniranje akrilom i mineralnim pigmentima pod topao peščar i mat zaštitni premaz.",
        "Dimenzija nije fiksirana: proporcije i dubina pukotina biraju se prema biljci i razmeri prostora. Konstrukcija je lagana, ali vizuelno masivna; unutra — skrivena posuda sa drenažom.",
        "Suvo čišćenje mekom četkom, zaštićene površine — blago vlažnom krpom bez abraziva. Pratiti drenažu i ne dozvoliti zadržavanje vode; pri spoljnom postavljanju zimi preneti u suvu prostoriju.",
      ]),
      alt: "Saksija „Gromada“: rascepljena peščana gromada sa pukotinama u kojoj raste četinarsko drvo.",
    },
    "bottom-of-the-universe": {
      kind: "Slika",
      title: "Na dnu svemira",
      genre: "Apstraktno slikarstvo",
      size: "30 × 40 cm",
      materials: "Platno, akril, mešovita tehnika, zaštitni lak",
      components: [
        "Platno na ramu",
        "Akril i reljefni potezi",
        "Tačkasto slikanje i prskanje",
        "Zaštitni lak",
      ],
      passport: passport([
        "Apstraktna kompozicija koja podseća na mapu drugog sveta: tirkizni i duboko plavi tokovi sudaraju se sa vatrenim crvenim i žutim vrtlozima, belim prskanjem i rasutim crnim i belim tačkama. Platno može da se okači vodoravno ili uspravno — promena orijentacije menja crtež i tačku okupljanja kompozicije.",
        "Platno, akril, mešovita tehnika. Boja se nanosi četkom i špahtlom, kombinuje sa reljefnim potezima, prskanjem i tačkastim slikanjem; tekstura mestimično izlazi iznad površine platna. Završna obrada — zaštitni lak.",
        "30 × 40 cm. Izlaže se bez rama ili u tankom ramu; gusta tekstura i zasićena boja čine rad akcentom na svetlom ili tamnom zidu. Orijentacija — vodoravna ili uspravna.",
        "Suvo čišćenje mekom četkom ili suvom mikrofibrom, bez vlage i sredstava za čišćenje. Čuvati od direktne sunčeve svetlosti i zagrevanja; pri transportu ne pritiskati izbočenu teksturu.",
      ]),
      alt: "Slika „Na dnu svemira“: tirkizni, plavi, vatreno-crveni i žuti tokovi sa belim prskanjem i crnim tačkama.",
    },
    "planter-monolith": {
      kind: "Saksija",
      title: "Monolit",
      genre: "Podna saksija",
      size: "Nije fiksirana",
      materials:
        "Stiropor, armaturna mrežica, lepak za pločice, dekorativni mineralni sastavi, akril, pigmenti, zaštitni premaz",
      components: [
        "Telo od stiropora",
        "Armaturna mrežica",
        "Skulpturalni sloj od lepka za pločice sa teksturom okrhnutog kamena",
        "Skrivena unutrašnja posuda sa drenažom",
        "Zaštitni premaz",
      ],
      passport: passport([
        "Kvadratna saksija-monolit sa grubom okrhnutom površinom svetlog kamena. Otvorena geometrija kocke i duboke pukotine duž ivica podsećaju na blok isklesan iz stene; sukulenti i padajući izdanci ublažavaju strogu formu.",
        "Stiropor telo se armira mrežicom i prekriva lepkom za pločice; krupni odlomci, pukotine i neujednačenost veštačkog kamena oblikuju se ručno. Toniranje akrilom i mineralnim pigmentima pod svetli krečnjak, završna obrada — mat zaštitni sastav.",
        "Dimenzija nije fiksirana: u prikazanoj varijanti — visok kvadratni blok predviđen za nekoliko biljaka. Lagana stiropor osnova dopunjena je armirajućim slojem i skrivenom unutrašnjom posudom sa drenažom.",
        "Suvo čišćenje mekom četkom, zaštićena površina može se brisati blago vlažnom krpom. Sukulentima je potrebno umereno zalivanje i dobra drenaža, bez zadržavanja vode; zimi se spoljna saksija prenosi u suvu prostoriju.",
      ]),
      alt: "Saksija „Monolit“: kvadratni blok svetlog kamena sa pukotinama u kome rastu sukulenti i padajući izdanci.",
    },
    comet: {
      kind: "Slika",
      title: "Kometa",
      genre: "Apstraktno slikarstvo",
      size: "30 × 40 cm",
      materials: "Platno, akril, mešovita tehnika, zaštitni lak",
      components: [
        "Platno na ramu",
        "Pastozni potezi i izgrebani žlebovi",
        "Zlatni prskovi i akcenti",
        "Zaštitni lak",
      ],
      passport: passport([
        "Eksplozivna apstrakcija u kojoj se zlatni zraci razleću iz tamnog centra, presecajući tirkizno-plavo polje i roze-crveni tok. Kompozicija se gradi na kontrastu hladnog neba i toplog traga, podsećajući na kometu zaustavljenu u trenutku bljeska.",
        "Platno, akril, mešovita tehnika. Gusta pastozna tekstura, izgrebani žlebovi i zlatni prskovi; potezi su nanošeni špahtlom i četkom u više slojeva. Završna obrada — zaštitni lak.",
        "30 × 40 cm, uspravni format. Tekstura i zlatni akcenti različito se čitaju na dnevnom i toplom veštačkom svetlu; rad ne zahteva ram.",
        "Suvo čišćenje mekom četkom ili suvom mikrofibrom, bez vlage i rastvarača. Čuvati od direktne sunčeve svetlosti i zagrevanja; izbočenu teksturu ne pritiskati pri transportu.",
      ]),
      alt: "Slika „Kometa“: zlatni zraci i crne žile razilaze se iz centra po tirkizno-plavom i roze-crvenom polju.",
    },
    "planter-bowl": {
      kind: "Saksija",
      title: "Zdela",
      genre: "Saksija-zdela",
      size: "Nije fiksirana",
      materials:
        "Stiropor, armaturna mrežica, lepak za pločice, dekorativni mineralni sastavi, akril, pigmenti, zaštitni premaz",
      components: [
        "Telo od stiropora",
        "Armaturna mrežica",
        "Skulpturalni sloj od lepka za pločice sa teksturom toplog kamena",
        "Skrivena unutrašnja posuda sa drenažom",
        "Zaštitni premaz",
      ],
      passport: passport([
        "Zaobljena saksija-zdela koja podseća na krupni rečni oblutak ili kamenu stu. Mirna zatvorena forma sa teksturiranom površinom pod topao kamen okuplja prostor oko sebe i dobro izgleda sa drvećem i žbunjem.",
        "Stiropor osnova se armira mrežicom i prekriva lepkom za pločice; tačkice, odlomci i hrapavost veštačkog kamena stvaraju se ručno. Završna obrada — višeslojno toniranje akrilom i mineralnim pigmentima pod topao peščar i zaštitni mat premaz.",
        "Dimenzija nije fiksirana: zdela može biti niska i široka ili visoka i kompaktna — proporcije se biraju prema korenovom sistemu biljke. Unutrašnja posuda je skrivena, predviđena je drenaža.",
        "Suvo čišćenje mekom četkom; zaštićena površina može se brisati blago vlažnom krpom bez abraziva. Pratiti drenažu, ne dozvoliti zadržavanje vode; spoljna saksija se zimi prenosi u suvu prostoriju.",
      ]),
      alt: "Saksija „Zdela“: zaobljen teksturiran kamen toplog tona sa maslinovim drvetom u dvorištu.",
    },
    "planter-wave": {
      kind: "Saksija",
      title: "Talas",
      genre: "Skulpturalna saksija",
      size: "Nije fiksirana",
      materials:
        "Stiropor, armaturna mrežica, lepak za pločice, dekorativni mineralni sastavi, akril, pigmenti, zaštitni premaz",
      components: [
        "Telo od stiropora",
        "Armaturna mrežica",
        "Skulpturalni sloj od lepka za pločice sa talasastim rebrima",
        "Skrivena unutrašnja posuda sa drenažom",
        "Zaštitni premaz",
      ],
      passport: passport([
        "Skulpturalna saksija sa tečnim rebrima, kao da ih je voda izvajala iz peščara. Blagi talasi se spiralno uzdižu od osnove ka širokoj ivici; topao kamen i živo lišće naglašavaju prirodni karakter forme.",
        "Stiropor, armaturna mrežica i lepak za pločice; dekorativni sloj pod peščar. Talasasta rebra se oblikuju i usecaju ručno, zatim se toniraju akrilom i mineralnim pigmentima i zatvaraju zaštitnim sastavom.",
        "Dimenzija nije fiksirana; u prikazanoj varijanti — visoko telo koje se sužava ka dnu sa otvorenim vrhom. Lagana osnova i skrivena unutrašnja posuda sa drenažom omogućavaju upotrebu saksije kako u enterijeru, tako i na terasi.",
        "Suvo čišćenje mekom četkom, zaštićena površina može se brisati blago vlažnom krpom. Ne dozvoliti zadržavanje vode i prekomernu vlažnost zemljišta; pri spoljnom postavljanju zimi preneti u suvu prostoriju.",
      ]),
      alt: "Saksija „Talas“: visoka peščana saksija sa glatkim talasastim rebrima i zelenilom na vrhu.",
    },
    "milky-drift": {
      kind: "Panel",
      title: "Mlečnost",
      genre: "Interijerni reljefni panel · apstrakcija",
      size: "93 × 56 cm",
      materials:
        "Strukturna (modelirajuća) pasta, akril, metalizirani pigmenti, listići zlata i bronze, polumatni akrilni lak; platno ojačano šperpločom",
      components: [
        "Platno ojačano sa zadnje strane šperpločom",
        "Reljef od strukturne paste",
        "Akril, metalizirani pigmenti i listići zlata i bronze",
        "Polumatni akrilni lak",
      ],
      passport: passport([
        "Apstraktni reljefni panel inspirisan snimcima dubokog svemira teleskopa „Habbl“. Tirkizna traka u centru podseća na svetleći međuzvezdani gas koji se probija kroz guste tamne oblake, a zlatni i bronzani akcenti — na zvezdanu prašinu. Uspravni format i duboka tamna pozadina okupljaju kompoziciju oko svetlećeg centra.",
        "Mešovita tehnika: strukturna (modelirajuća) pasta, akril, metalizirani pigmenti i listići zlata i bronze. Osnova je platno ojačano sa zadnje strane nalepljenom šperpločom; završni premaz — polumatni akrilni lak. Rad postoji u jednom primerku (1/1, original).",
        "93 × 56 cm (visina × širina), uspravna orijentacija. Reljef i zlatni akcenti različito hvataju svetlost: za najbolje otkrivanje teksture preporučuje se usmereno bočno ili gornje osvetljenje — volumen i osećaj zvezdane prašine menjaju se u zavisnosti od svetla u prostoriji.",
        "Postaviti u suve prostorije dalje od direktne vlage i grejnih uređaja. Nega — suva meka četka ili peruška, bez vlage i sredstava za čišćenje; pri pomeranju ne pritiskati i ne savijati reljef.",
      ]),
      alt: "Panel „Mlečnost“ sa tirkiznom trakom i zlatnim akcentima na tamnoj podlozi u svetlom enterijeru dnevne sobe.",
    },
  },
};
