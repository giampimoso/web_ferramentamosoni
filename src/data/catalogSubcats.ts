import type { LocalizedText } from "./catalogs";

const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export interface SubCategory {
  id: string;
  title: LocalizedText;
  img: string;
  brandSlugs: string[];
}

export interface MacroMeta {
  coverImg: string;
  shortTitle: LocalizedText;
  subcats: SubCategory[];
}

/** Immagini specifiche per singolo marchio (quando disponibile oltre a b.products) */
export const BRAND_SHOWCASE_IMG: Record<string, string> = {
  "la-nordica-extraflame": "/images/brands/nordica-stufe-legna.webp",
  rizzoli: "/images/brands/rizzoli-cucina.png",
  "salzburg-pellets": "/images/brands/salzburg-pellet.png",
  "de-marinis": "/images/brands/demarinis-tubo.png",
  "fontana-forni": "/images/brands/fontana-forno.png",
  ooni: "/images/brands/ooni-forno.png",
  electrolux: "/images/brands/electrolux-forno.png",
  aeg: "/images/brands/aeg-forno.png",
  "la-germania": "/images/brands/lagermania-forno.png",
  candy: "/images/brands/candy-lavatrice.png",
  lagostina: "/images/brands/lagostina-pentola.png",
  bialetti: "/images/brands/moka_express.webp",
  ballarini: "/images/brands/ballarini-padella.png",
  victorinox: "/images/brands/victorinox-coltelli.png",
  "birra-ferrari": "/images/brands/birra-ferrari.png",
  makita: "/images/brands/makita-dtd173.png",
  ryobi: "/images/brands/ryobi-tools.png",
  karcher: "/images/karcher-k3.jpg",
  "ambrogio-robot": "/images/brands/ambrogio-l60.webp",
  "delta-plus": "/images/giacca-delta-catarifrangente.jpeg",
  "cera-novecento": "/images/brands/cera-legno.png",
  "eco-service": "/images/brands/ecoservice-prodotti.png",
  friulsider: "/images/brands/friulsider-viti.png",
  "linea-cali": "/images/brands/lineacali-maniglia.png",
  machieraldo: "/images/brands/machieraldo-ferramenta.jpg",
  "viglietta-guido": "/images/brands/viglietta-catalogo.jpg",
};

/** Struttura dell'Indice (Proposta 1): 4 macro-blocchi -> sottocategorie con rimando diretto */
export const CATALOG_INDEX: Record<string, MacroMeta> = {
  stufe: {
    coverImg: "/images/stufa-rizzoli.jpg",
    shortTitle: L("Stufe & Calore", "Öfen & Wärme", "Stoves & Heating", "Poêles & Chaleur"),
    subcats: [
      {
        id: "stufe-cucine",
        title: L(
          "Stufe e cucine a legna / pellet",
          "Holz- & Pelletöfen, Herde",
          "Wood & pellet stoves & cookers",
          "Poêles et cuisinières bois / granulés"
        ),
        img: "/images/brands/nordica-stufe-legna.webp",
        brandSlugs: ["la-nordica-extraflame", "rizzoli", "mcz", "nobis", "lacunza"],
      },
      {
        id: "pellet",
        title: L("Pellet certificato", "Zertifizierte Pellets", "Certified wood pellets", "Granulés certifiés"),
        img: "/images/brands/salzburg-pellet.png",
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

  casalinghi: {
    coverImg: "/images/negozio-casalinghi.jpg",
    shortTitle: L("Casalinghi & Cucina", "Haushalt & Küche", "Home & Kitchen", "Maison & Cuisine"),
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
      {
        id: "pentole-cucina",
        title: L(
          "Pentole, caffettiere e articoli cucina",
          "Töpfe, Espressokocher & Küche",
          "Cookware, coffee makers & kitchen",
          "Batterie de cuisine & cafetières"
        ),
        img: "/images/brands/lagostina-pentola.png",
        brandSlugs: ["pentole-agnelli", "lagostina", "bialetti", "ballarini", "ilsa", "le-creuset"],
      },
      {
        id: "coltelleria",
        title: L("Coltelleria e taglio", "Messer & Schneidwaren", "Cutlery & knives", "Coutellerie"),
        img: "/images/brands/victorinox-coltelli.png",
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
        img: "/images/brands/fontana-forno.png",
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
        img: "/images/brands/birra-ferrari.png",
        brandSlugs: ["birra-ferrari"],
      },
    ],
  },

  ferramenta: {
    coverImg: "/images/elettroutensili.jpg",
    shortTitle: L("Ferramenta & Giardino", "Eisenwaren & Garten", "Hardware & Garden", "Quincaillerie & Jardin"),
    subcats: [
      {
        id: "elettroutensili",
        title: L(
          "Elettroutensili e saldatura",
          "Elektrowerkzeuge & Schweißen",
          "Power tools & welding",
          "Outillage électrique & soudure"
        ),
        img: "/images/brands/makita-dtd173.png",
        brandSlugs: ["makita", "bosch", "ryobi", "telwin", "krino"],
      },
      {
        id: "utensili-manuali",
        title: L(
          "Utensili manuali, misura e scale",
          "Handwerkzeuge, Messen & Leitern",
          "Hand tools, measuring & ladders",
          "Outillage à main, mesure & échelles"
        ),
        img: "/images/brands/subcat-utensili-manuali.png",
        brandSlugs: ["usag", "beta", "stanley", "knipex", "stabila", "facal-scale"],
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
        brandSlugs: ["cisa", "silca", "viro", "mottura", "linea-cali", "cottali", "galbusera", "vuemme"],
      },
      {
        id: "fissaggi-vernici",
        title: L(
          "Fissaggi, colle, vernici e cura legno",
          "Befestigung, Kleber & Holzpflege",
          "Fixings, adhesives, paints & wood care",
          "Fixations, colles, peintures & bois"
        ),
        img: "/images/brands/friulsider-viti.png",
        brandSlugs: ["fischer", "friulsider", "bostik", "uhu", "vinavil", "cera-novecento", "eco-service", "x-lira", "duracell"],
      },
      {
        id: "giardino-pulizia",
        title: L(
          "Giardino, bosco, irrigazione e pulizia",
          "Garten, Forst, Bewässerung & Reinigung",
          "Garden, forestry, watering & cleaning",
          "Jardin, forêt, arrosage & nettoyage"
        ),
        img: "/images/brands/subcat-giardino-bosco.png",
        brandSlugs: ["oleo-mac", "ambrogio-robot", "karcher", "claber", "ipierre", "felco", "falci", "rinaldi", "mass"],
      },
      {
        id: "antinfortunistica",
        title: L(
          "Antinfortunistica e lavoro in quota",
          "Arbeitsschutz & Höhenarbeit",
          "Workwear, safety & height gear",
          "Sécurité, EPI & travail en hauteur"
        ),
        img: "/images/giacca-delta-catarifrangente.jpeg",
        brandSlugs: ["delta-plus", "camp"],
      },
    ],
  },

  grossisti: {
    coverImg: "/images/negozio-ferramenta.jpg",
    shortTitle: L("Grossisti & Fornitori", "Großhändler & Lieferanten", "Wholesalers & Suppliers", "Grossistes & Fournisseurs"),
    subcats: [
      {
        id: "grossisti-generali",
        title: L(
          "Cataloghi generali ferramenta e casa",
          "Gesamtkataloge Eisenwaren & Haushalt",
          "General hardware & home catalogues",
          "Catalogues généraux quincaillerie & maison"
        ),
        img: "/images/brands/machieraldo-ferramenta.jpg",
        brandSlugs: ["machieraldo", "viglietta-guido", "fissore-domenico", "malfatti-tacchini", "vigor", "kaufgut", "maniver"],
      },
      {
        id: "grossisti-tecnici",
        title: L(
          "Utensileria tecnica professionale",
          "Professionelle Werkzeuggroßhändler",
          "Technical & industrial tool suppliers",
          "Outillage technique professionnel"
        ),
        img: "/images/brands/viglietta-utensili.png",
        brandSlugs: ["sicutool", "abc-tools"],
      },
    ],
  },
};

export const INDEX_UI = {
  title: L("Indice per categoria", "Kategorien-Übersicht", "Browse by category", "Index par catégorie"),
  subPrompt: L("Scegli una sottocategoria:", "Unterkategorie wählen:", "Choose a subcategory:", "Choisissez une sous-catégorie :"),
  subCount: L("sottocategorie", "Unterkategorien", "subcategories", "sous-catégories"),
  brandsCount: L("marchi", "Marken", "brands", "marques"),
  brandSingular: L("marchio", "Marke", "brand", "marque"),
  openCatalog: L("Sfoglia catalogo", "Katalog öffnen", "Browse catalogue", "Voir le catalogue"),
  askWa: L("Chiedi su WhatsApp", "Per WhatsApp anfragen", "Ask on WhatsApp", "Demander sur WhatsApp"),
};
