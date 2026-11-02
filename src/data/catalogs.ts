/**
 * Cataloghi e listini — struttura ripresa da ferramentamosoni.com/cataloghi-e-volantini-prodotti.
 * Ogni gruppo è un menu a tendina (accordion), ogni marchio contiene link/bottoni
 * con immagini verso cataloghi PDF, listini e pagine prodotto dei fornitori.
 * Le immagini sono self-hosted in public/images/brands/.
 */

export interface LocalizedText { it: string; de: string; en: string; fr: string }

export interface CatLink {
  label: LocalizedText;
  url: string;
  /** immagine copertina/prodotto — opzionale, senza si mostra solo il bottone testuale */
  img?: string;
}

export interface CatProduct {
  name: string;
  img: string;
  url: string;
}

export interface CatBrand {
  name: string;
  logo?: string;
  links: CatLink[];
  /** prodotti in evidenza (es. robot Ambrogio) mostrati come card grandi */
  products?: CatProduct[];
}

export interface CatGroup {
  id: string;
  title: LocalizedText;
  /** banner promozionale orizzontale in cima alla sezione (es. Conto Termico) */
  banner?: CatLink;
  brands: CatBrand[];
  /** se true il primo marchio del gruppo è aperto di default */
  openFirst?: boolean;
}

const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export const CAT_GROUPS: CatGroup[] = [
  {
    id: "stufe",
    title: L("Stufe, cucine e camini a legna e pellet", "Öfen, Küchenherde und Kamine — Holz & Pellet", "Stoves, cookers and fireplaces — wood & pellet", "Poêles, cuisinières et cheminées — bois & granulés"),
    banner: {
      label: L("Scopri gli incentivi del Conto Termico", "Entdecken Sie die Conto-Termico-Förderung", "Discover the Conto Termico incentive", "Découvrez les incitatifs du Conto Termico"),
      url: "https://www.lanordica-extraflame.com/it/risparmio/conto-termico/",
      img: "/images/brands/conto-termico.png",
    },
    openFirst: true,
    brands: [
      {
        name: "La Nordica · Extraflame",
        logo: "/images/brands/nordica.png",
        links: [
          { label: L("Stufe a pellet", "Pelletöfen", "Pellet stoves", "Poêles à granulés"), url: "https://www.lanordica-extraflame.com/it/extraflame/stufe-pellet", img: "/images/brands/nordica-stufe-pellet.webp" },
          { label: L("Stufe a legna", "Holzöfen", "Wood stoves", "Poêles à bois"), url: "https://www.lanordica-extraflame.com/it/la-nordica/stufe-legna", img: "/images/brands/nordica-stufe-legna.webp" },
          { label: L("Cucine a legna", "Holzherde", "Wood cookers", "Cuisinières à bois"), url: "https://www.lanordica-extraflame.com/it/la-nordica/cucine-a-legna-e-stufe-vst", img: "/images/brands/nordica-cucine-legna.webp" },
          { label: L("Camini a pellet", "Pellet-Kamine", "Pellet fireplaces", "Cheminées à granulés"), url: "https://www.lanordica-extraflame.com/it/extraflame/camini-pellet", img: "/images/brands/nordica-camini-pellet.webp" },
          { label: L("Camini a legna", "Holz-Kamine", "Wood fireplaces", "Cheminées à bois"), url: "https://www.lanordica-extraflame.com/it/la-nordica/camini-legna", img: "/images/brands/nordica-camini-legna.webp" },
        ],
      },
      {
        name: "Rizzoli Cucine",
        logo: "/images/brands/rizzoli.jpg",
        links: [
          { label: L("Catalogo generale", "Gesamtkatalog", "General catalogue", "Catalogue général"), url: "https://www.rizzolicucine.it/cataloghi", img: "/images/brands/rizzoli-catalogo.png" },
          { label: L("Cucine a legna", "Holzherde", "Wood cookers", "Cuisinières à bois"), url: "https://www.rizzolicucine.it/prodotti/1/cucine-a-legna", img: "/images/brands/rizzoli-cucina.png" },
          { label: L("Inserti a legna", "Kamineinsätze", "Fireplace inserts", "Inserts à bois"), url: "https://www.rizzolicucine.it/prodotti/11/inserti-a-legna", img: "/images/brands/rizzoli-inserti.webp" },
        ],
      },
      {
        name: "Salzburg Pellets",
        logo: "/images/brands/salzburgpellets.png",
        links: [
          { label: L("Pellet di puro abete ENplus A1", "Reine Fichtenpellets ENplus A1", "Pure spruce pellets ENplus A1", "Granulés de pur épicéa ENplus A1"), url: "https://www.salzburgpellets.at/it/il-prodotto/merce-in-sacchi.html#inhalt", img: "/images/brands/salzburg_pellets.webp" },
          { label: L("Sacco e fornitura pellet certificato", "Sackware & Zertifikate", "Bagged pellets & certificates", "Granulés en sac & certificats"), url: "https://salzburgpellets.at/de/sackware.html", img: "/images/brands/salzburg-pellet.png" },
        ],
      },
      {
        name: "De Marinis — sistemi fumari",
        logo: "/images/brands/demarinis.png",
        links: [
          { label: L("Catalogo generale", "Gesamtkatalog", "General catalogue", "Catalogue général"), url: "http://sgrappresentanze.eu/userfiles/files/CATALOGHI/DE_MARINIS_CATALOGO.pdf", img: "/images/brands/demarinis-catalogo.png" },
          { label: L("Prodotti e sistemi fumari", "Produkte & Rauchabzugssysteme", "Flue systems & products", "Produits & systèmes d'évacuation des fumées"), url: "https://www.demarinissrl.it/prodotti", img: "/images/brands/demarinis-tubo.png" },
        ],
      },
    ],
  },
  {
    id: "cucina-forni",
    title: L("Forni, barbecue e cucina d'eccellenza", "Öfen, Barbecue und feine Kochkultur", "Ovens, barbecue and premium cookware", "Fours, barbecues et cuisine d'excellence"),
    brands: [
      {
        name: "Fontana Forni",
        logo: "/images/brands/fontana.svg",
        links: [
          { label: L("Barbecue - Pizza & Cucina", "Barbecue - Pizza & Cucina", "Barbecue - Pizza & Cucina", "Barbecue - Pizza & Cucina"), url: "https://fontanaforni.com/prodotti/pizza-cucina/", img: "/images/pizzacucina.png" },
          { label: L("Forno a legna - E-Gusto and Rosso", "Ofen - E-Gusto and Rosso", "Wood oven - E-Gusto and Rosso", "Four à bois - E-Gusto and Rosso"), url: "https://fontanaforni.com/prodotti/e-gusto-and-rosso/", img: "/images/gusto-cover.png" },
          { label: L("Forni Pizza - Maestro 60", "Pizzaofen - Maestro 60", "Pizza oven - Maestro 60", "Four à pizza - Maestro 60"), url: "https://fontanaforni.com/prodotti/maestro-60/", img: "/images/brands/fontanaLegno.png" },
        ],
      },
      {
        name: "Le Creuset",
        logo: "/images/brands/lecreuset-logo.png",
        links: [],
      },
      {
        name: "Victorinox",
        logo: "/images/brands/victorinox.svg",
        links: [
          { label: L("Coltellini svizzeri multiuso", "Schweizer Taschenmesser", "Swiss Army Knives", "Couteaux suisses multiusages"), url: "https://www.victorinox.com/it/Prodotti/Swiss-Army-Knife%E2%84%A2-and-Tools/c/SAK_AllProducts/", img: "/images/victorinox.png" },
        ],
      },
      {
        name: "Ooni",
        logo: "/images/brands/ooni.png",
        links: [
          { label: L("Forni per pizza portatili a gas e legna", "Tragbare Pizzaöfen (Gas & Holz)", "Portable gas & wood pizza ovens", "Fours à pizza portables à gaz et à bois"), url: "https://it.ooni.com/collections/ovens", img: "/images/brands/ooni-forno.png" },
        ],
      },
    ],
  },
  {
    id: "elettrodomestici",
    title: L("Elettrodomestici per la casa e da incasso", "Haushalts- und Einbaugeräte", "Major and built-in home appliances", "Électroménager pour la maison et encastrable"),
    brands: [
      {
        name: "Electrolux",
        logo: "/images/brands/electrolux.png",
        links: [
          { label: L("Forni da incasso e cottura", "Einbaubacköfen & Kochen", "Built-in ovens & cooking", "Fours encastrables & cuisson"), url: "https://www.electrolux.it/kitchen/cooking/ovens/", img: "/images/brands/electrolux-forno.png" },
          { label: L("Lavaggio e cura del bucato", "Waschmaschinen & Wäschepflege", "Washing machines & laundry care", "Lavage & entretien du linge"), url: "https://www.electrolux.it/laundry/laundry/washing-machines/", img: "/images/brands/electrolux-lavatrice.png" },
        ],
      },
      {
        name: "AEG",
        logo: "/images/brands/aeg.png",
        links: [
          { label: L("Forni ed elettrodomestici da incasso Mastery", "Mastery Einbau-Backöfen & Geräte", "Mastery built-in ovens & appliances", "Fours encastrables & appareils Mastery"), url: "https://www.aeg.it/kitchen/cooking/ovens/", img: "/images/brands/aeg-forno.png" },
          { label: L("Piani cottura a induzione", "Induktionskochfelder", "Induction hobs", "Plaques à induction"), url: "https://www.aeg.it/kitchen/cooking/hobs/", img: "/images/brands/aeg-piano-cottura.png" },
        ],
      },
      {
        name: "La Germania",
        logo: "/images/brands/lagermania.svg",
        links: [
          { label: L("Cucine, forni e piani cottura", "Herde, Backöfen & Kochfelder", "Cookers, ovens & hobs", "Cuisinières, fours & plaques de cuisson"), url: "https://it.lagermania.com/", img: "/images/brands/lagermania-forno.png" },
        ],
      },
      {
        name: "Candy",
        logo: "/images/brands/candy.svg",
        links: [
          { label: L("Lavatrici e asciugatrici", "Waschmaschinen & Trockner", "Washing machines & dryers", "Lave-linge & sèche-linge"), url: "https://www.candy-home.com/it_IT/lavatrici/", img: "/images/brands/candy-lavatrice.png" },
          { label: L("Forni e grandi elettrodomestici", "Backöfen & Haushaltsgeräte", "Ovens & home appliances", "Fours & gros électroménager"), url: "https://www.candy-home.com/it_IT/forni/", img: "/images/brands/candy-forno.png" },
        ],
      },
    ],
  },
  {
    id: "casalinghi",
    title: L("Casalinghi e articoli per la cucina italiani", "Italienische Haushalts- und Küchenartikel", "Italian household and kitchenware brands", "Articles ménagers et de cuisine italiens"),
    brands: [
      {
        name: "Bialetti",
        logo: "/images/brands/bialetti.png",
        links: [],
      },
      {
        name: "Alessi",
        logo: "/images/brands/alessi.png",
        links: [
          { label: L("Catalogo oggetti di design per la cucina", "Design-Katalog Küchenobjekte", "Kitchen design objects catalogue", "Catalogue d'objets design pour la cuisine"), url: "https://alessi.com/", img: "/images/brands/alessi-prodotto.png" },
        ],
      },
      {
        name: "Lagostina",
        logo: "/images/brands/lagostina.png",
        links: [
          { label: L("Pentole, padelle e pentole a pressione", "Töpfe, Pfannen & Schnellkochtöpfe", "Pots, pans & pressure cookers", "Casseroles, poêles & autocuiseurs"), url: "https://www.lagostina.it/", img: "/images/brands/lagostina-pentola.png" },
        ],
      },
    ],
  },
  {
    id: "elettroutensili",
    title: L("Elettroutensili elettrici e a batteria", "Elektro- und Akkuwerkzeuge", "Corded & cordless power tools", "Outillage électrique filaire et à batterie"),
    brands: [
      {
        name: "Makita",
        logo: "/images/brands/makita.png",
        links: [
          { label: L("Cataloghi e volantini elettroutensili", "Kataloge & Akkuwerkzeuge", "Catalogues & cordless tools", "Catalogues & outillage électrique"), url: "https://www.makita.it/cataloghi.html", img: "/images/brands/makita-dtd173.png" },
        ],
      },
      {
        name: "Ryobi",
        logo: "/images/brands/ryobi.jpg",
        links: [
          { label: L("Gamma ONE+ e volantini", "ONE+ Sortiment & Prospekte", "ONE+ range & flyers", "Gamme ONE+ & brochures"), url: "https://it.ryobitools.eu/header/cataloghi-e-volantini/", img: "/images/brands/ryobi-tools.png" },
        ],
      },
      {
        name: "Bosch",
        logo: "/images/brands/bosch-diy.png",
        links: [
          { label: L("Bosch Professional — linea blu", "Bosch Professional — blaue Linie", "Bosch Professional — blue line", "Bosch Professional — gamme bleue"), url: "https://www.bosch-professional.com/it/it/artigianato-industria-101271-ocs-c/", img: "/images/brands/bosch-pro.png" },
          { label: L("Bosch fai da te — linea verde", "Bosch Heimwerken — grüne Linie", "Bosch DIY — green line", "Bosch bricolage — gamme verte"), url: "https://www.bosch-diy.com/it/it/elettroutensili", img: "/images/brands/bosch-diy.png" },
        ],
      },
    ],
  },
  {
    id: "fornitori",
    title: L("I nostri fornitori — cerca prodotti", "Unsere Lieferanten — Produktsuche", "Our suppliers — product search", "Nos fournisseurs — recherche de produits"),
    openFirst: true,
    brands: [
      {
        name: "Machieraldo",
        logo: "/images/brands/machieraldo.png",
        links: [
          { label: L("Cerca prodotto nel catalogo ingrosso…", "Produktsuche im Großhandelskatalog…", "Search product in wholesale catalogue…", "Rechercher un produit dans le catalogue de gros…"), url: "http://www.machieraldo.it/Vetrina/it/assortimento/"},
          { label: L("Catalogo generale ferramenta", "Gesamtkatalog Eisenwaren", "General hardware catalogue", "Catalogue général quincaillerie"), url: "http://www.machieraldo.it/Vetrina/documenti/cataloghi/catalogo-generale-ferramenta-2025.pdf", img: "/images/brands/machieraldo-ferramenta.jpg" },
          { label: L("Catalogo generale casalinghi", "Katalog Haushaltswaren", "Household goods catalogue", "Catalogue général articles ménagers"), url: "http://www.machieraldo.it/Vetrina/documenti/cataloghi/catalogo-generale-casalinghi-2025.pdf", img: "/images/brands/machieraldo-casalinghi.jpg" },
        ],
      },
      {
        name: "Viglietta Guido",
        logo: "/images/brands/viglietta.webp",
        links: [
          { label: L("Cerca prodotto nel catalogo ferramenta…", "Produktsuche Eisenwaren…", "Search hardware product…", "Rechercher un produit quincaillerie…"), url: "https://vigliettaguido.com/prodotti-ferramenta" },
          { label: L("Catalogo generale", "Gesamtkatalog", "General catalogue", "Catalogue général"), url: "https://vigliettaguido.com/prodotti/Catalogo", img: "/images/brands/viglietta-catalogo.jpg" },
          { label: L("Scopri i marchi", "Marken entdecken", "Discover the brands", "Découvrir les marques"), url: "https://sfa.viglietta.com/vgl/vetrina/marchi.php", img: "/images/brands/viglietta-marchi.png" },
        ],
      },
      {
        name: "Friulsider",
        logo: "/images/brands/friulsider.png",
        links: [
          { label: L("Cerca fissaggi, viti e tasselli…", "Produktsuche Schrauben & Dübel…", "Search fixings, screws & anchors…", "Rechercher fixations, vis & chevilles…"), url: "https://www.friulsider.com/it/prodotti.html", img: "/images/brands/friulsider-viti.png" },
          { label: L("Catalogo generale 2025", "Gesamtkatalog 2025", "General catalogue 2025", "Catalogue général 2025"), url: "https://www.friulsider.com/api/repo/catalogues/69/files/Catalogo%20Prodotti%202025_sp.pdf", img: "/images/brands/friulsider-catalogo.jpg" },
        ],
      },
      {
        name: "Ambrogio Robot",
        logo: "/images/brands/ambrogio.png",
        links: [
          { label: L("Catalogo 2025 robot tagliaerba", "Katalog 2025 Mähroboter", "Robot mower 2025 catalogue", "Catalogue 2025 robots tondeuses"), url: "https://storage.e.jimdo.com/file/ec6c8bf6-058c-4d26-ab53-f3f37f110f8b/Ambrogio%20Katalog%202025%20EN-IT.pdf", img: "/images/brands/ambrogio-twenty.webp" },
          { label: L("Scopri i modelli Ambrogio", "Ambrogio-Modelle entdecken", "Discover Ambrogio models", "Découvrir les modèles Ambrogio"), url: "https://www.ambrogiorobot.com/it/modelli-tagliaerba", img: "/images/brands/ambrogio-zeta.webp" },
        ],
        products: [
          { name: "Ambrogio Twenty ZR EVO", img: "/images/brands/ambrogio-twenty.webp", url: "https://www.ambrogiorobot.com/it/modelli-tagliaerba" },
          { name: "Ambrogio Zeta R Vision", img: "/images/brands/ambrogio-zeta.webp", url: "https://www.ambrogiorobot.com/it/landing-zeta-vision" },
          { name: "Ambrogio L60 Elite S+", img: "/images/brands/ambrogio-l60s.webp", url: "https://www.ambrogiorobot.com/it/modelli-tagliaerba" },
          { name: "Ambrogio L60 Elite", img: "/images/brands/ambrogio-l60.webp", url: "https://www.ambrogiorobot.com/it/modelli-tagliaerba" },
        ],
      },
      {
        name: "Cera Novecento",
        logo: "/images/brands/cera-novecento.png",
        links: [
          { label: L("Cura e restauro del legno", "Holzpflege & Restaurierung", "Wood care & restoration", "Entretien & restauration du bois"), url: "https://www.ceranovecento.com/linea-cura-restauro-legno", img: "/images/brands/cera-legno.png" },
          { label: L("Catalogo generale Cera 900", "Cera-900-Gesamtkatalog", "Cera 900 general catalogue", "Catalogue général Cera 900"), url: "https://irp.cdn-website.com/fd8afa6c/files/uploaded/cera900_catalogo_2023.pdf", img: "/images/brands/cera-catalogo.jpg" },
        ],
      },
      {
        name: "Linea Calì",
        logo: "/images/brands/lineacali.jpg",
        links: [
          { label: L("Scopri le maniglie di design", "Design-Türgriffe entdecken", "Discover designer door handles", "Découvrir les poignées design"), url: "https://www.lineacali.it/", img: "/images/brands/lineacali-maniglia.png" },
          { label: L("Catalogo maniglie", "Katalog Türgriffe", "Handles catalogue", "Catalogue poignées"), url: "https://www.lineacali.it/maniglie/", img: "/images/brands/lineacali-maniglie.jpg" },
        ],
      },
      {
        name: "Eco Service — vernici",
        logo: "/images/brands/ecoservice.png",
        links: [
          { label: L("Scopri i prodotti e spray tecnici", "Produkte & technische Sprays", "Products & technical sprays", "Produits & sprays techniques"), url: "https://www.eco-servicesrl.it/", img: "/images/brands/ecoservice-prodotti.png" },
          { label: L("Catalogo vernici", "Farbkatalog", "Paint catalogue", "Catalogue peintures"), url: "https://www.eco-servicesrl.it/wp-content/uploads/2025/06/Eco-Service_Paints-compresso.pdf", img: "/images/brands/ecoservice-catalogo.jpg" },
        ],
      },
    ],
  },
];

/** Loghi dei marchi trattati — usati nella strip scorrevole della home */
export const BRAND_STRIP: { name: string; logo: string }[] = [
  { name: "La Nordica", logo: "/images/brands/nordica.png" },
  { name: "Rizzoli Cucine", logo: "/images/brands/rizzoli.jpg" },
  { name: "Salzburg Pellets", logo: "/images/brands/salzburgpellets.png" },
  { name: "Fontana Forni", logo: "/images/brands/fontana.svg" },
  { name: "Le Creuset", logo: "/images/brands/lecreuset-logo.png" },
  { name: "Victorinox", logo: "/images/brands/victorinox.svg" },
  { name: "Ooni", logo: "/images/brands/ooni.png" },
  { name: "Electrolux", logo: "/images/brands/electrolux.png" },
  { name: "AEG", logo: "/images/brands/aeg.png" },
  { name: "La Germania", logo: "/images/brands/lagermania.svg" },
  { name: "Candy", logo: "/images/brands/candy.svg" },
  { name: "Bialetti", logo: "/images/brands/bialetti.png" },
  { name: "Alessi", logo: "/images/brands/alessi.png" },
  { name: "Lagostina", logo: "/images/brands/lagostina.png" },
  { name: "Makita", logo: "/images/brands/makita.png" },
  { name: "Ryobi", logo: "/images/brands/ryobi.jpg" },
  { name: "Bosch", logo: "/images/brands/bosch-diy.png" },
  { name: "Ambrogio Robot", logo: "/images/brands/ambrogio.png" },
  { name: "Kärcher", logo: "/images/brands/kaercher.svg" },
  { name: "Machieraldo", logo: "/images/brands/machieraldo.png" },
  { name: "Viglietta Guido", logo: "/images/brands/viglietta.webp" },
  { name: "Friulsider", logo: "/images/brands/friulsider.png" },
  { name: "Cera Novecento", logo: "/images/brands/cera-novecento.png" },
  { name: "Linea Calì", logo: "/images/brands/lineacali.jpg" },
  { name: "Eco Service", logo: "/images/brands/ecoservice.png" },
  { name: "De Marinis", logo: "/images/brands/demarinis.png" },
  { name: "Delta Plus", logo: "/images/brands/deltaplus.svg" },
  { name: "Novecento Paint", logo: "/images/brands/novecento-paint.png" },
  { name: "Birra Ferrari", logo: "/images/brands/birra-ferrari.png" },
];
