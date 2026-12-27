import type { LocalizedText } from "./catalogs";

const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export interface RelatedSupplierLink {
  slug: string;
  label: LocalizedText;
}

export interface SubCategory {
  id: string;
  title: LocalizedText;
  img: string;
  brandSlugs: string[];
  relatedSuppliers?: RelatedSupplierLink[];
}

export interface MacroCategory {
  id: string;
  coverImg: string;
  /** true per foto ambientate a pieno formato (object-fit: cover), false per scontorni studio */
  coverIsPhoto?: boolean;
  shortTitle: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  /** Eventuale ID di CAT_GROUPS da cui ereditare il banner promozionale (es. Conto Termico) */
  bannerFromGroup?: string;
  subcats: SubCategory[];
}

export interface ShowcaseAsset {
  img: string;
  /** true = foto ambientata full-bleed (cover, senza padding); false = scontorno trasparente su fondo studio */
  isPhoto?: boolean;
}

/**
 * Immagini dedicate per la scheda apribile di ciascun marchio:
 * foto ufficiali prodotto / ambientazioni dal produttore o scatti dedicati.
 * Per La Nordica-Extraflame e Rizzoli usiamo fuoco vivo e cucina a legna in uso
 * per non ripetere le miniature dei cataloghi già visibili sotto.
 */
export const BRAND_SHOWCASE: Record<string, ShowcaseAsset> = {
  // Stufe & Calore (7)
  "la-nordica-extraflame": { img: "/images/brands/cat-stufe-fuoco.jpg", isPhoto: true },
  rizzoli: { img: "/images/brands/cat-cucina-legna-uso.jpg", isPhoto: true },
  mcz: { img: "/images/brands/prod-mcz.png" },
  nobis: { img: "/images/brands/prod-nobis.jpg", isPhoto: true },
  lacunza: { img: "/images/brands/prod-lacunza.jpg", isPhoto: true },
  "salzburg-pellets": { img: "/images/brands/salzburg_pellets.webp" },
  "de-marinis": { img: "/images/brands/demarinis-tubo.png" },

  // Elettrodomestici & Clima (10)
  electrolux: { img: "/images/brands/electrolux-forno.png" },
  aeg: { img: "/images/brands/aeg-forno.png" },
  "la-germania": { img: "/images/brands/lagermania-forno.png" },
  candy: { img: "/images/brands/candy-lavatrice.png" },
  smeg: { img: "/images/brands/prod-smeg.jpg", isPhoto: true },
  beko: { img: "/images/brands/prod-beko.png" },
  delonghi: { img: "/images/brands/prod-delonghi.png" },
  argo: { img: "/images/brands/prod-argo.png" },
  ardes: { img: "/images/brands/prod-ardes.png" },
  reber: { img: "/images/brands/prod-reber.jpg", isPhoto: true },

  // Cucina, Tavola & Enologia (13 active + Le Creuset EOL)
  "pentole-agnelli": { img: "/images/brands/prod-pentole-agnelli.png" },
  lagostina: { img: "/images/brands/lagostina-pentola.png", isPhoto: true },
  bialetti: { img: "/images/brands/moka_express.webp" },
  ilsa: { img: "/images/brands/prod-ilsa.png" },
  "la-cucinotta": { img: "/images/brands/prod-la-cucinotta.png" },
  victorinox: { img: "/images/brands/prod-victorinox-sak.png" },
  sanelli: { img: "/images/brands/prod-sanelli.png" },
  opinel: { img: "/images/brands/prod-opinel.png" },
  "fontana-forni": { img: "/images/brands/fontana-forno.png", isPhoto: true },
  ooni: { img: "/images/brands/prod-ooni.png" },
  campingaz: { img: "/images/brands/prod-campingaz.png" },
  "birra-ferrari": { img: "/images/brands/birra-ferrari.png" },

  // Utensileria & Ferramenta (30)
  makita: { img: "/images/brands/makita-dtd173.png" },
  bosch: { img: "/images/brands/prod-bosch.png" },
  ryobi: { img: "/images/brands/prod-ryobi.png" },
  telwin: { img: "/images/brands/prod-telwin.png" },
  krino: { img: "/images/brands/prod-krino.png" },
  usag: { img: "/images/brands/prod-usag.png" },
  beta: { img: "/images/brands/prod-beta.png" },
  stanley: { img: "/images/brands/prod-stanley.png" },
  knipex: { img: "/images/brands/prod-knipex.png" },
  stabila: { img: "/images/brands/prod-stabila.png" },
  "facal-scale": { img: "/images/brands/prod-facal-scale.png" },
  mass: { img: "/images/brands/prod-mass.png" },
  cisa: { img: "/images/brands/prod-cisa.png" },
  silca: { img: "/images/brands/prod-silca.jpg", isPhoto: true },
  viro: { img: "/images/brands/prod-viro.png" },
  mottura: { img: "/images/brands/prod-mottura.png" },
  "linea-cali": { img: "/images/brands/lineacali-maniglia.png", isPhoto: true },
  cottali: { img: "/images/brands/prod-cottali.png" },
  galbusera: { img: "/images/brands/prod-galbusera.jpg", isPhoto: true },
  fischer: { img: "/images/brands/prod-fischer.png" },
  friulsider: { img: "/images/brands/friulsider-viti.png" },
  bostik: { img: "/images/brands/prod-bostik.png" },
  uhu: { img: "/images/brands/prod-uhu.png" },
  vinavil: { img: "/images/brands/prod-vinavil.png" },
  "cera-novecento": { img: "/images/brands/cera-legno.png" },
  "eco-service": { img: "/images/brands/ecoservice-prodotti.png" },
  "x-lira": { img: "/images/brands/prod-x-lira.png" },
  duracell: { img: "/images/brands/prod-duracell.png" },
  "delta-plus": { img: "/images/brands/prod-delta-plus.png" },
  camp: { img: "/images/brands/prod-camp.png" },

  // Giardino, Bosco & Pulizia (9)
  "oleo-mac": { img: "/images/brands/prod-oleo-mac.png" },
  "makita-giardino": { img: "/images/brands/prod-makita-chainsaw.png" },
  "ambrogio-robot": { img: "/images/brands/ambrogio-l60.webp" },
  falci: { img: "/images/brands/prod-falci.png" },
  rinaldi: { img: "/images/brands/prod-rinaldi.png" },
  claber: { img: "/images/brands/prod-claber.jpg", isPhoto: true },
  ipierre: { img: "/images/brands/prod-ipierre.png" },
  felco: { img: "/images/brands/prod-felco.png" },
  karcher: { img: "/images/brands/subcat-pulizia.png" },

  // Grossisti & Fornitori (10)
  machieraldo: { img: "/images/brands/machieraldo-ferramenta.jpg", isPhoto: true },
  "viglietta-guido": { img: "/images/brands/viglietta-catalogo.jpg", isPhoto: true },
  vuemme: { img: "/images/brands/prod-vuemme.png" },
  "fissore-domenico": { img: "/images/brands/prod-fissore-domenico.jpg" },
  "malfatti-tacchini": { img: "/images/brands/prod-malfatti-tacchini.jpg", isPhoto: true },
  vigor: { img: "/images/brands/prod-vigor.png" },
  kaufgut: { img: "/images/brands/prod-kaufgut.jpg", isPhoto: true },
  maniver: { img: "/images/brands/prod-maniver.png" },
  sicutool: { img: "/images/brands/prod-sicutool.jpg", isPhoto: true },
  "abc-tools": { img: "/images/brands/prod-abc-tools.png" },
};

/**
 * Struttura dell'Indice per categoria: 6 macro-categorie chiare -> 19 sottocategorie
 * con miniature scontornate coerenti e rimando diretto alla sezione sotto.
 */
export const CATALOG_CATEGORIES: MacroCategory[] = [
  {
    id: "stufe",
    coverImg: "/images/brands/subcat-stufe-calore.png",
    shortTitle: L("Stufe & Calore", "Öfen & Wärme", "Stoves & Heating", "Poêles & Chaleur"),
    title: L("Stufe, cucine a legna e calore", "Öfen, Holzherde & Wärme", "Stoves, wood cookers & heating", "Poêles, cuisinières & chauffage"),
    intro: L(
      "Stufe a legna e pellet, cucine economiche, pellet certificato e sistemi fumari con consulenza, installazione e pratiche Conto Termico.",
      "Holz- und Pelletöfen, Küchenherde, zertifizierte Pellets und Schornsteinsysteme mit Beratung und Montage.",
      "Wood and pellet stoves, wood cookstoves, certified pellets and chimney flues with advice and installation.",
      "Poêles à bois et granulés, cuisinières, granulés certifiés et conduits de fumée avec conseil et installation."
    ),
    bannerFromGroup: "stufe",
    subcats: [
      {
        id: "stufe-cucine",
        title: L(
          "Stufe e cucine a legna / pellet",
          "Holz- & Pelletöfen, Herde",
          "Wood & pellet stoves & cookers",
          "Poêles et cuisinières bois / granulés"
        ),
        img: "/images/brands/prod-mcz.png",
        brandSlugs: ["la-nordica-extraflame", "rizzoli", "mcz", "nobis", "lacunza"],
      },
      {
        id: "pellet",
        title: L("Pellet certificato", "Zertifizierte Pellets", "Certified wood pellets", "Granulés certifiés"),
        img: "/images/brands/salzburg_pellets.webp",
        brandSlugs: ["salzburg-pellets"],
      },
      {
        id: "canne-fumarie",
        title: L(
          "Canne fumarie e sistemi fumari",
          "Schornsteine & Abgassysteme",
          "Flues & chimney systems",
          "Conduits de fumée"
        ),
        img: "/images/brands/demarinis-tubo.png",
        brandSlugs: ["de-marinis"],
      },
    ],
  },

  {
    id: "elettrodomestici",
    coverImg: "/images/brands/subcat-piccoli-elettro.png",
    shortTitle: L("Elettrodomestici & Clima", "Elektrogeräte & Klima", "Appliances & Climate", "Électroménager & Climat"),
    title: L("Elettrodomestici e climatizzazione", "Elektrogeräte & Klimatisierung", "Home appliances & climate", "Électroménager et climatisation"),
    intro: L(
      "Grandi elettrodomestici da incasso e libera installazione, macchine da caffè, climatizzazione domestica e trasformazione alimentare.",
      "Einbau- und Standgeräte, Kaffeemaschinen, Raumklima und Lebensmittelverarbeitung.",
      "Built-in and freestanding appliances, coffee machines, home climate control and food processing.",
      "Gros électroménager encastrable et pose libre, machines à café, climatisation et préparation culinaire."
    ),
    subcats: [
      {
        id: "grandi-elettrodomestici",
        title: L(
          "Grandi elettrodomestici & incasso",
          "Großgeräte & Einbaugeräte",
          "Large & built-in appliances",
          "Gros électroménager & encastrable"
        ),
        img: "/images/brands/aeg-forno.png",
        brandSlugs: ["electrolux", "aeg", "la-germania", "candy", "smeg", "beko"],
      },
      {
        id: "piccoli-elettrodomestici",
        title: L(
          "Piccoli elettrodomestici & clima",
          "Kleingeräte & Klima",
          "Small appliances & climate",
          "Petit électroménager & climat"
        ),
        img: "/images/brands/subcat-piccoli-elettro.png",
        brandSlugs: ["delonghi", "argo", "ardes", "reber"],
      },
    ],
  },

  {
    id: "cucina",
    coverImg: "/images/brands/subcat-pentole-cucina.png",
    shortTitle: L("Cucina, Tavola & Enologia", "Küche, Tisch & Weinbau", "Kitchen, Table & Wine", "Cuisine, Table & Œnologie"),
    title: L("Cucina, coltelleria, forni ed enologia", "Küche, Messer, Öfen & Weinbau", "Cookware, cutlery, ovens & winemaking", "Cuisine, coutellerie, fours & œnologie"),
    intro: L(
      "Pentolame italiano e professionale, caffettiere, coltelli da cucina e da tasca, forni per pizza, barbecue e tutto per vino e birra fatti in casa.",
      "Italienisches Kochgeschirr, Espressokocher, Küchen- und Taschenmesser, Pizzaöfen, Grills und Weinbau-Bedarf.",
      "Italian and professional cookware, moka pots, kitchen and pocket knives, pizza ovens, BBQ and winemaking supplies.",
      "Batteries de cuisine, cafetières, couteaux de cuisine et de poche, fours à pizza, BBQ et matériel d'œnologie."
    ),
    subcats: [
      {
        id: "pentole-cucina",
        title: L(
          "Pentole, caffettiere e articoli cucina",
          "Töpfe, Espressokocher & Küche",
          "Cookware, coffee makers & kitchen",
          "Batterie de cuisine & cafetières"
        ),
        img: "/images/brands/subcat-pentole-cucina.png",
        brandSlugs: ["pentole-agnelli", "lagostina", "bialetti", "ilsa", "le-creuset", "la-cucinotta"],
        relatedSuppliers: [
          {
            slug: "kaufgut",
            label: L(
              "Kaufgut (Casalinghi & Cucina)",
              "Kaufgut (Haushalt & Küche)",
              "Kaufgut (Houseware & Kitchen)",
              "Kaufgut (Arts ménagers & Cuisine)"
            ),
          },
          {
            slug: "machieraldo",
            label: L(
              "Machieraldo (Casalinghi & Ferramenta)",
              "Machieraldo (Haushalt & Eisenwaren)",
              "Machieraldo (Homeware & Hardware)",
              "Machieraldo (Maison & Quincaillerie)"
            ),
          },
        ],
      },
      {
        id: "coltelleria",
        title: L("Coltelleria e taglio", "Messer & Schneidwaren", "Cutlery & knives", "Coutellerie"),
        img: "/images/brands/prod-victorinox-sak.png",
        brandSlugs: ["victorinox", "sanelli", "opinel"],
      },
      {
        id: "forni-bbq",
        title: L(
          "Forni pizza, BBQ & campeggio",
          "Pizzaöfen, Grill & Camping",
          "Pizza ovens, BBQ & camping",
          "Fours à pizza, BBQ & camping"
        ),
        img: "/images/brands/prod-ooni.png",
        brandSlugs: ["fontana-forni", "ooni", "campingaz"],
      },
      {
        id: "enologia",
        title: L(
          "Enologia e birra fatta in casa",
          "Weinbau & Hausbrauen",
          "Winemaking & homebrewing",
          "Œnologie & brassage maison"
        ),
        img: "/images/brands/subcat-enologia.png",
        brandSlugs: ["birra-ferrari"],
      },
    ],
  },

  {
    id: "ferramenta",
    coverImg: "/images/brands/subcat-elettroutensili.png",
    shortTitle: L("Utensileria & Ferramenta", "Werkzeug & Eisenwaren", "Tools & Hardware", "Outillage & Quincaillerie"),
    title: L("Utensileria, ferramenta e sicurezza", "Werkzeug, Eisenwaren & Arbeitsschutz", "Power tools, hardware & safety", "Outillage, quincaillerie & sécurité"),
    intro: L(
      "Elettroutensili professionali, chiavi e pinze, serrature e duplicazione chiavi, fissaggi, colle, vernici e abbigliamento da lavoro.",
      "Profi-Elektrowerkzeuge, Handwerkzeuge, Schlösser & Schlüssel, Befestigung, Kleber, Pflege und Arbeitsschutz.",
      "Professional power tools, hand tools, locks and key cutting, fixings, adhesives, finishes and safety gear.",
      "Outillage électroportatif, outils à main, serrures et clés, fixations, colles, finitions et équipements de sécurité."
    ),
    subcats: [
      {
        id: "elettroutensili",
        title: L(
          "Elettroutensili e saldatura",
          "Elektrowerkzeuge & Schweißen",
          "Power tools & welding",
          "Outillage électrique & soudure"
        ),
        img: "/images/brands/subcat-elettroutensili.png",
        brandSlugs: ["makita", "bosch", "ryobi", "telwin", "krino"],
      },
      {
        id: "utensili-manuali",
        title: L(
          "Utensili manuali, cantiere e scale",
          "Handwerkzeuge, Baustelle & Leitern",
          "Hand tools, job-site & ladders",
          "Outillage à main, chantier & échelles"
        ),
        img: "/images/brands/subcat-utensili-manuali.png",
        brandSlugs: ["usag", "beta", "stanley", "knipex", "stabila", "facal-scale", "mass"],
      },
      {
        id: "serrature-maniglie",
        title: L(
          "Serrature, chiavi e maniglie",
          "Schlösser, Schlüssel & Griffe",
          "Locks, keys & door handles",
          "Serrures, clés & poignées"
        ),
        img: "/images/brands/subcat-serrature-chiavi.png",
        brandSlugs: ["cisa", "silca", "viro", "mottura", "linea-cali", "cottali", "galbusera"],
      },
      {
        id: "fissaggi-vernici",
        title: L(
          "Fissaggi, colle, vernici e cura legno",
          "Befestigung, Kleber & Holzpflege",
          "Fixings, adhesives, paints & wood care",
          "Fixations, colles, peintures & bois"
        ),
        img: "/images/brands/subcat-fissaggi-vernici.png",
        brandSlugs: ["fischer", "friulsider", "bostik", "uhu", "vinavil", "cera-novecento", "eco-service", "x-lira", "duracell"],
      },
      {
        id: "antinfortunistica",
        title: L(
          "Antinfortunistica e lavoro in quota",
          "Arbeitsschutz & Höhenarbeit",
          "Workwear, safety & height gear",
          "Sécurité, EPI & travail en hauteur"
        ),
        img: "/images/brands/subcat-antinfortunistica.png",
        brandSlugs: ["delta-plus", "camp"],
      },
    ],
  },

  {
    id: "giardino",
    coverImg: "/images/brands/subcat-giardino-bosco.png",
    shortTitle: L("Giardino, Bosco & Pulizia", "Garten, Forst & Reinigung", "Garden, Forestry & Cleaning", "Jardin, Forêt & Nettoyage"),
    title: L("Giardino, bosco, irrigazione e pulizia", "Garten, Forst, Bewässerung & Reinigung", "Garden, forestry, watering & cleaning", "Jardin, forêt, arrosage & nettoyage"),
    intro: L(
      "Macchine da bosco e giardino con assistenza interna, robot tagliaerba, irrigazione, forbici da potatura forgiate e idropulitrici.",
      "Forst- und Gartengeräte mit eigener Werkstatt, Mähroboter, Bewässerung, geschmiedete Scheren und Hochdruckreiniger.",
      "Forestry and garden machines with in-house workshop, robotic mowers, irrigation, forged pruners and pressure washers.",
      "Machines de forêt et jardin avec atelier interne, robots tondeuses, arrosage, sécateurs forgés et nettoyeurs haute pression."
    ),
    subcats: [
      {
        id: "giardino-bosco",
        title: L(
          "Motoseghe, bosco e robot tagliaerba",
          "Motorsägen, Forst & Mähroboter",
          "Chainsaws, forestry & robot mowers",
          "Tronçonneuses, forêt & robots tondeuses"
        ),
        img: "/images/brands/subcat-giardino-bosco.png",
        brandSlugs: ["oleo-mac", "makita-giardino", "ambrogio-robot", "falci", "rinaldi"],
      },
      {
        id: "irrigazione-potatura",
        title: L(
          "Irrigazione e potatura",
          "Bewässerung & Schnittwerkzeuge",
          "Irrigation & pruning",
          "Arrosage & taille"
        ),
        img: "/images/brands/prod-felco.png",
        brandSlugs: ["claber", "ipierre", "felco"],
      },
      {
        id: "pulizia",
        title: L(
          "Idropulitrici e pulizia",
          "Hochdruckreiniger & Reinigung",
          "Pressure washers & cleaning",
          "Nettoyeurs haute pression & nettoyage"
        ),
        img: "/images/brands/subcat-pulizia.png",
        brandSlugs: ["karcher"],
      },
    ],
  },

  {
    id: "grossisti",
    coverImg: "/images/brands/subcat-utensili-manuali.png",
    shortTitle: L("Grossisti & Fornitori", "Großhändler & Lieferanten", "Wholesalers & Suppliers", "Grossistes & Fournisseurs"),
    title: L("Grossisti e fornitori su ordinazione", "Großhändler & Bestellkataloge", "Wholesalers & special-order catalogues", "Grossistes et catalogues sur commande"),
    intro: L(
      "Migliaia di referenze extra ordinabili rapidamente tramite i nostri distributori storici di ferramenta, casa e utensileria industriale.",
      "Tausende Zusatzartikel schnell bestellbar über unsere langjährigen Fachgroßhändler für Eisenwaren, Haushalt und Industrie.",
      "Thousands of extra items quickly available to order through our trusted hardware, homeware and industrial tool distributors.",
      "Des milliers de références supplémentaires commandables rapidement via nos grossistes partenaires."
    ),
    subcats: [
      {
        id: "grossisti-generali",
        title: L(
          "Cataloghi generali ferramenta e casa",
          "Gesamtkataloge Eisenwaren & Haushalt",
          "General hardware & home catalogues",
          "Catalogues généraux quincaillerie & maison"
        ),
        img: "/images/brands/subcat-grossisti-generali.png",
        brandSlugs: ["machieraldo", "viglietta-guido", "vuemme", "fissore-domenico", "malfatti-tacchini", "vigor", "kaufgut", "maniver"],
      },
      {
        id: "grossisti-tecnici",
        title: L(
          "Utensileria tecnica professionale",
          "Professionelle Werkzeuggroßhändler",
          "Technical & industrial tool suppliers",
          "Outillage technique professionnel"
        ),
        img: "/images/brands/subcat-grossisti-tecnici.png",
        brandSlugs: ["sicutool", "abc-tools"],
      },
    ],
  },
];

export const INDEX_UI = {
  title: L("Indice per categoria", "Kategorien-Übersicht", "Browse by category", "Index par catégorie"),
  subPrompt: L("Scegli una sottocategoria", "Unterkategorie wählen", "Choose a subcategory", "Choisissez une sous-catégorie"),
  goToSection: L("Vai alla sezione", "Zum Bereich", "Jump to section", "Aller à la section"),
  openCatalog: L("Sfoglia catalogo", "Katalog öffnen", "Browse catalogue", "Voir le catalogue"),
  askWa: L("Chiedi su WhatsApp", "Per WhatsApp anfragen", "Ask on WhatsApp", "Demander sur WhatsApp"),
  moreFromSuppliers: L(
    "Altri articoli casa e cucina ordinabili dai nostri fornitori:",
    "Weitere Haushalts- & Küchenartikel über unsere Großhändler bestellbar:",
    "More kitchen & homeware available to order from our suppliers:",
    "Plus d'articles cuisine et maison sur commande via nos fournisseurs :"
  ),
};
