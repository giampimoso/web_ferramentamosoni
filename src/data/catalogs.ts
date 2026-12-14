/**
 * Hub Marchi & Cataloghi — dati centralizzati per:
 * 1) Pagina /cataloghi (Hub interattivo con ricerca, filtri categoria, 32 marchi, FAQ SEO)
 * 2) Pagine dedicate /marchi/[slug] per i 6 Top Brand (SEO locale avanzata)
 * 3) Strip marchi in Home (BRAND_STRIP)
 *
 * Tutte le immagini sono self-hosted in public/images/brands/ o public/images/.
 */

import type { Route } from "../i18n/utils";

export interface LocalizedText {
  it: string;
  de: string;
  en: string;
  fr: string;
}

export type BrandBadge = "official" | "instore" | "order";

export interface CatLink {
  label: LocalizedText;
  url: string;
  /** immagine copertina/prodotto — opzionale */
  img?: string;
}

export interface CatProduct {
  name: string;
  img: string;
  /** se presente, punta alla scheda prodotto interna /prodotti/<productId>/ */
  productId?: string;
  /** fallback esterno se non esiste scheda interna */
  url?: string;
}

export interface BrandDeepContent {
  heroImg: string;
  /** "cover" (default): la foto riempie il riquadro · "contain": prodotto su fondo chiaro · "containDark": render su fondo scuro */
  heroFit?: "cover" | "contain" | "containDark";
  heroAlt?: LocalizedText;
  /** didascalia sotto l'immagine hero (es. crediti fotografici) */
  heroCaption?: LocalizedText;
  seoTitle: LocalizedText;
  seoDesc: LocalizedText;
  headline: LocalizedText;
  subheadline: LocalizedText;
  paragraphs: LocalizedText[];
  highlights: LocalizedText[];
  /** link a /installazioni o /prodotti */
  relatedRoute?: { route: Route; label: LocalizedText };
  /** IDs di prodotti in src/data/products.json da mostrare nella pagina marchio */
  productIds?: string[];
  /** true se il marchio beneficia di Conto Termico */
  contoTermico?: boolean;
}

export interface CatBrand {
  slug: string;
  name: string;
  logo?: string;
  badge: BrandBadge;
  /** 1-2 righe SEO locali visibili direttamente sulla card */
  desc: LocalizedText;
  /** parole chiave extra per la ricerca istantanea */
  keywords: string;
  links: CatLink[];
  /** link interno opzionale (es. scheda prodotto o galleria installazioni) */
  internalLink?: { route?: Route; productId?: string; label: LocalizedText };
  /** prodotti in evidenza mostrati come mini-card */
  products?: CatProduct[];
  /** se true, il marchio viene mostrato in secondo piano */
  secondary?: boolean;
  /** se true, marchio non più distribuito: mostrato a opacità ridotta con rimando all'articolo */
  discontinued?: boolean;
  /** se presente, genera automaticamente la pagina dedicata /marchi/<slug>/ */
  deep?: BrandDeepContent;
}

export interface CatGroup {
  id: string;
  shortTitle: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  /** banner promozionale orizzontale in cima alla sezione (es. Conto Termico) */
  banner?: CatLink;
  /** mostra il piccolo avviso informativo su Le Creuset con rimando all'articolo */
  leCreusetNotice?: boolean;
  brands: CatBrand[];
}

const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export const CAT_GROUPS: CatGroup[] = [
  /* ============================================================
     1. STUFE, CUCINE E CAMINI A LEGNA E PELLET
     ============================================================ */
  {
    id: "stufe",
    shortTitle: L("Stufe & Camini", "Öfen & Kamine", "Stoves & Fireplaces", "Poêles & Cheminées"),
    title: L(
      "Stufe, cucine e camini a legna e pellet",
      "Öfen, Küchenherde und Kamine — Holz & Pellet",
      "Stoves, cookers and fireplaces — wood & pellet",
      "Poêles, cuisinières et cheminées — bois & granulés"
    ),
    intro: L(
      "Rivenditore specializzato a Domodossola e in tutta l'Ossola: vendita, installazione certificata, canne fumarie, pellet ENplus A1 e pratica Conto Termico.",
      "Fachhändler in Domodossola und im gesamten Ossolatal: Verkauf, zertifizierte Installation, Schornsteinsysteme, ENplus-A1-Pellets und Conto-Termico-Beratung.",
      "Specialist dealer in Domodossola and across the Ossola Valley: sales, certified installation, flue systems, ENplus A1 pellets and Conto Termico incentives.",
      "Revendeur spécialisé à Domodossola et dans toute l'Ossola : vente, installation certifiée, conduits de fumée, granulés ENplus A1 et aide Conto Termico."
    ),
    banner: {
      label: L(
        "Scopri gli incentivi del Conto Termico per sostituire la tua vecchia stufa",
        "Entdecken Sie die Conto-Termico-Förderung beim Austausch Ihres alten Ofens",
        "Discover the Conto Termico incentive for replacing your old stove",
        "Découvrez les incitatifs du Conto Termico pour remplacer votre ancien poêle"
      ),
      url: "https://www.lanordica-extraflame.com/it/risparmio/conto-termico/",
      img: "/images/brands/conto-termico.png",
    },
    brands: [
      {
        slug: "la-nordica-extraflame",
        name: "La Nordica · Extraflame",
        logo: "/images/brands/nordica.png",
        badge: "official",
        desc: L(
          "Stufe a pellet, stufe e cucine a legna, camini e termostufe Made in Italy. Installazione certificata in Ossola e supporto Conto Termico.",
          "Pelletöfen, Holzöfen, Holzherde und Kamine Made in Italy. Zertifizierte Installation im Ossolatal und Conto-Termico-Unterstützung.",
          "Made-in-Italy pellet stoves, wood stoves, wood cookers and fireplaces. Certified installation in Ossola and Conto Termico support.",
          "Poêles à granulés, poêles et cuisinières à bois et cheminées Made in Italy. Installation certifiée en Ossola et accompagnement Conto Termico."
        ),
        keywords: "stufa stufe pellet legna camino cucina termostufa nordica extraflame conto termico riscaldamento",
        internalLink: {
          route: "installazioni",
          label: L("Vedi le nostre installazioni", "Unsere Installationen ansehen", "See our installations", "Voir nos installations"),
        },
        links: [
          { label: L("Stufe a pellet", "Pelletöfen", "Pellet stoves", "Poêles à granulés"), url: "https://www.lanordica-extraflame.com/it/extraflame/stufe-pellet", img: "/images/brands/nordica-stufe-pellet.webp" },
          { label: L("Stufe a legna", "Holzöfen", "Wood stoves", "Poêles à bois"), url: "https://www.lanordica-extraflame.com/it/la-nordica/stufe-legna", img: "/images/brands/nordica-stufe-legna.webp" },
          { label: L("Cucine a legna", "Holzherde", "Wood cookers", "Cuisinières à bois"), url: "https://www.lanordica-extraflame.com/it/la-nordica/cucine-a-legna-e-stufe-vst", img: "/images/brands/nordica-cucine-legna.webp" },
          { label: L("Camini a pellet", "Pellet-Kamine", "Pellet fireplaces", "Cheminées à granulés"), url: "https://www.lanordica-extraflame.com/it/extraflame/camini-pellet", img: "/images/brands/nordica-camini-pellet.webp" },
          { label: L("Camini a legna", "Holz-Kamine", "Wood fireplaces", "Cheminées à bois"), url: "https://www.lanordica-extraflame.com/it/la-nordica/camini-legna", img: "/images/brands/nordica-camini-legna.webp" },
        ],
        deep: {
          heroImg: "/images/brands/nordica-cucine-legna.webp",
          heroFit: "contain",
          heroAlt: L(
            "Cucina a legna La Nordica in vendita da Ferramenta Mosoni a Domodossola",
            "La Nordica Holzherd bei Ferramenta Mosoni in Domodossola",
            "La Nordica wood cooker at Ferramenta Mosoni in Domodossola",
            "Cuisinière à bois La Nordica chez Ferramenta Mosoni à Domodossola"
          ),
          seoTitle: L(
            "La Nordica Extraflame a Domodossola — Rivenditore e installazione | Ferramenta Mosoni",
            "La Nordica Extraflame in Domodossola — Fachhändler & Installation | Ferramenta Mosoni",
            "La Nordica Extraflame in Domodossola — Dealer & Installation | Ferramenta Mosoni",
            "La Nordica Extraflame à Domodossola — Revendeur et installation | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Rivenditore ufficiale La Nordica Extraflame a Domodossola (VB): stufe a pellet, stufe e cucine a legna, camini, installazione certificata in Ossola e incentivi Conto Termico.",
            "Offizieller Händler für La Nordica Extraflame in Domodossola (VB): Pellet- und Holzöfen, Herde, zertifizierte Installation im Ossolatal und Conto Termico.",
            "Official La Nordica Extraflame dealer in Domodossola (VB): pellet and wood stoves, cookers, certified installation across Ossola and Conto Termico incentives.",
            "Revendeur officiel La Nordica Extraflame à Domodossola (VB) : poêles à granulés et à bois, cuisinières, installation certifiée en Ossola et Conto Termico."
          ),
          headline: L(
            "La Nordica Extraflame a Domodossola",
            "La Nordica Extraflame in Domodossola",
            "La Nordica Extraflame in Domodossola",
            "La Nordica Extraflame à Domodossola"
          ),
          subheadline: L(
            "Rivenditore ufficiale per Domodossola e tutta la Val d'Ossola: stufe a pellet, stufe a legna, cucine e camini con installazione e collaudo certificati.",
            "Offizieller Fachhändler für Domodossola und das Ossolatal: Pelletöfen, Holzöfen, Herde und Kamine mit zertifizierter Installation und Abnahme.",
            "Official dealer for Domodossola and the Ossola Valley: pellet stoves, wood stoves, cookers and fireplaces with certified installation and commissioning.",
            "Revendeur officiel pour Domodossola et la vallée d'Ossola : poêles à granulés et à bois, cuisinières et cheminées avec installation et mise en service certifiées."
          ),
          paragraphs: [
            L(
              "Da Ferramenta Mosoni trovi l'intera gamma La Nordica · Extraflame, leader italiano nel riscaldamento domestico a biomassa. Ti aiutiamo a scegliere la potenza e il modello giusto per la tua casa di montagna o di città, valutando volumi, canna fumaria e consumi.",
              "Bei Ferramenta Mosoni finden Sie das gesamte Sortiment von La Nordica · Extraflame, dem italienischen Marktführer für Biomasseheizungen. Wir helfen Ihnen bei der Wahl der passenden Leistung und des optimalen Modells für Ihr Haus.",
              "At Ferramenta Mosoni you will find the full La Nordica · Extraflame range, Italy's leader in wood and pellet home heating. We help you choose the right heat output and model for your home, assessing room volume, flue system and efficiency.",
              "Chez Ferramenta Mosoni, retrouvez toute la gamme La Nordica · Extraflame, leader italien du chauffage domestique au bois et aux granulés. Nous vous aidons à choisir la puissance et le modèle adaptés à votre logement."
            ),
            L(
              "Seguiamo ogni fase senza intermediari: sopralluogo tecnico, fornitura e posa della canna fumaria, prima accensione certificata, manutenzione stagionale e assistenza per accedere al Conto Termico. Per chi risiede in Svizzera è disponibile la fatturazione Tax-Free con sconto immediato dell'IVA.",
              "Wir begleiten jeden Schritt aus einer Hand: technische Besichtigung, Schornsteinmontage, zertifizierte Erstinbetriebnahme, Wartung und Unterstützung beim Conto Termico. Für Kunden aus der Schweiz bieten wir Tax-Free-Einkauf mit sofortigem MwSt.-Abzug.",
              "We handle every step directly: on-site inspection, flue supply and installation, certified commissioning, seasonal maintenance and Conto Termico paperwork. Tax-Free invoicing with immediate VAT deduction is available for Swiss residents.",
              "Nous gérons chaque étape en direct : visite technique, fourniture et pose du conduit de fumée, mise en service certifiée, entretien saisonnier et dossier Conto Termico. Facturation Tax-Free disponible pour les résidents suisses."
            ),
          ],
          highlights: [
            L("Consulenza personalizzata e sopralluogo in tutta l'Ossola", "Persönliche Beratung und Besichtigung im gesamten Ossolatal", "Personal advice and site survey across the Ossola Valley", "Conseil personnalisé et visite technique dans toute l'Ossola"),
            L("Installazione, canna fumaria e collaudo certificati", "Zertifizierte Installation, Schornstein und Abnahme", "Certified installation, flue system and commissioning", "Installation, conduit de fumée et mise en service certifiés"),
            L("Supporto completo per l'incentivo Conto Termico", "Komplette Begleitung für den Conto-Termico-Bonus", "Full support for Conto Termico replacement incentives", "Accompagnement complet pour la prime Conto Termico"),
            L("Fatturazione Tax-Free per residenti in Svizzera", "Tax-Free-Rechnung für Kunden aus der Schweiz", "Tax-Free invoicing for Swiss residents", "Facturation Tax-Free pour les résidents suisses"),
          ],
          relatedRoute: {
            route: "installazioni",
            label: L("Guarda le nostre installazioni reali", "Unsere realisierten Installationen ansehen", "View our real installations", "Voir nos installations réalisées"),
          },
          contoTermico: true,
        },
      },
      {
        slug: "rizzoli",
        name: "Rizzoli Cucine",
        logo: "/images/brands/rizzoli.jpg",
        badge: "official",
        desc: L(
          "Cucine a legna, termocucine e inserti di alta gamma costruiti in Alto Adige. Progettazione su misura e posa certificata a Domodossola.",
          "Hochwertige Holzherde, Zentralheizungsherde und Kamineinsätze aus Südtirol. Maßplanung und zertifizierte Montage in Domodossola.",
          "Premium wood cookers, thermo-cookers and fireplace inserts crafted in South Tyrol. Custom planning and certified installation in Domodossola.",
          "Cuisinières à bois, thermocuisinières et inserts haut de gamme fabriqués dans le Tyrol du Sud. Projet sur mesure et pose certifiée à Domodossola."
        ),
        keywords: "rizzoli cucina cucine a legna termocucina inserto stufa alto adige riscaldamento",
        internalLink: {
          route: "installazioni",
          label: L("Installazioni Rizzoli in Ossola", "Rizzoli-Installationen im Ossola", "Rizzoli installations in Ossola", "Installations Rizzoli en Ossola"),
        },
        links: [
          { label: L("Catalogo generale", "Gesamtkatalog", "General catalogue", "Catalogue général"), url: "https://www.rizzolicucine.it/cataloghi", img: "/images/brands/rizzoli-catalogo.png" },
          { label: L("Cucine a legna", "Holzherde", "Wood cookers", "Cuisinières à bois"), url: "https://www.rizzolicucine.it/prodotti/1/cucine-a-legna", img: "/images/brands/rizzoli-cucina.png" },
          { label: L("Inserti a legna", "Kamineinsätze", "Fireplace inserts", "Inserts à bois"), url: "https://www.rizzolicucine.it/prodotti/11/inserti-a-legna", img: "/images/brands/rizzoli-inserti.webp" },
        ],
        deep: {
          heroImg: "/images/stufa-rizzoli.jpg",
          heroAlt: L(
            "Cucina a legna Rizzoli installata — Ferramenta Mosoni Domodossola",
            "Installierter Rizzoli Holzherd — Ferramenta Mosoni Domodossola",
            "Installed Rizzoli wood cooker — Ferramenta Mosoni Domodossola",
            "Cuisinière à bois Rizzoli installée — Ferramenta Mosoni Domodossola"
          ),
          seoTitle: L(
            "Rizzoli Cucine a legna a Domodossola — Rivenditore ufficiale | Ferramenta Mosoni",
            "Rizzoli Holzherde in Domodossola — Fachhändler | Ferramenta Mosoni",
            "Rizzoli Wood Cookers in Domodossola — Official Dealer | Ferramenta Mosoni",
            "Cuisinières à bois Rizzoli à Domodossola — Revendeur officiel | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Cucine a legna, termocucine e inserti Rizzoli da Ferramenta Mosoni a Domodossola. Configurazione finiture, installazione certificata in Ossola e Conto Termico.",
            "Rizzoli Holzherde, Zentralheizungsherde und Kamineinsätze bei Ferramenta Mosoni in Domodossola. Individuelle Konfiguration, Montage und Conto Termico.",
            "Rizzoli wood cookers, thermo-cookers and inserts at Ferramenta Mosoni in Domodossola. Custom finishes, certified installation in Ossola and Conto Termico.",
            "Cuisinières à bois, thermocuisinières et inserts Rizzoli chez Ferramenta Mosoni à Domodossola. Finitions sur mesure, pose certifiée en Ossola et Conto Termico."
          ),
          headline: L(
            "Rizzoli Cucine a legna a Domodossola",
            "Rizzoli Holzherde in Domodossola",
            "Rizzoli Wood Cookers in Domodossola",
            "Cuisinières à bois Rizzoli à Domodossola"
          ),
          subheadline: L(
            "Tradizione artigianale altoatesina e rendimenti elevati: scegli in negozio la tua cucina a legna o termocucina Rizzoli con installazione chiavi in mano.",
            "Südtiroler Handwerkstradition und höchste Effizienz: Konfigurieren Sie Ihren Rizzoli Holzherd im Laden mit schlüsselfertiger Montage.",
            "South Tyrolean craftsmanship and high efficiency: configure your Rizzoli wood cooker or thermo-cooker in store with turnkey installation.",
            "Savoir-faire du Tyrol du Sud et haut rendement : configurez votre cuisinière à bois Rizzoli en magasin avec installation clé en main."
          ),
          paragraphs: [
            L(
              "Le cucine a legna Rizzoli uniscono il calore autentico della cottura a legna con materiali costruttivi di altissima qualità, piastre radianti di precisione e design personalizzabile — dalle linee rustiche di montagna alle soluzioni moderne da incasso.",
              "Rizzoli Holzherde verbinden authentische Holzwärme mit erstklassigen Materialien, präzisen Kochplatten und individuellem Design — von rustikalen Alpenmodellen bis hin zu modernen Einbaulösungen.",
              "Rizzoli wood cookers combine authentic wood-fired cooking with top-grade construction, precision cast-iron cooktops and customisable finishes — from classic alpine styles to sleek built-in models.",
              "Les cuisinières à bois Rizzoli allient la chaleur authentique de la cuisson au bois à des matériaux d'exception et un design personnalisable, du style montagnard aux modèles encastrables."
            ),
            L(
              "In negozio a Domodossola ti aiutiamo a configurare misure, lato fumi, rivestimenti in maiolica o acciaio e accessori, fino alla posa certificata nella tua abitazione in Ossola o in Svizzera.",
              "In unserem Geschäft in Domodossola unterstützen wir Sie bei Maßen, Rauchrohranschluss, Keramik- oder Stahlverkleidung und Zubehör bis zur zertifizierten Montage.",
              "In our Domodossola showroom we help you configure dimensions, flue outlet side, ceramic or steel cladding and accessories, right through to certified installation.",
              "Dans notre magasin de Domodossola, nous vous accompagnons sur les dimensions, la sortie de fumée, les revêtements et les accessoires jusqu'à la pose certifiée."
            ),
          ],
          highlights: [
            L("Configurazione completa di colori, finiture e dimensioni", "Komplette Konfiguration von Farben, Oberflächen und Maßen", "Full configuration of colours, finishes and dimensions", "Configuration complète des coloris, finitions et dimensions"),
            L("Installazione certificata e canne fumarie su misura", "Zertifizierte Montage und maßgeschneiderte Rauchrohre", "Certified installation and custom flue systems", "Installation certifiée et conduits de fumée sur mesure"),
            L("Accesso agli incentivi Conto Termico", "Zugang zur Conto-Termico-Förderung", "Eligible for Conto Termico incentives", "Éligible aux aides Conto Termico"),
            L("Tax-Free immediato per clienti dalla Svizzera", "Sofortiges Tax-Free für Kunden aus der Schweiz", "Immediate Tax-Free for Swiss customers", "Tax-Free immédiat pour les clients suisses"),
          ],
          relatedRoute: {
            route: "installazioni",
            label: L("Vedi le installazioni in Ossola", "Installationen im Ossolatal ansehen", "See installations in Ossola", "Voir les installations en Ossola"),
          },
          contoTermico: true,
        },
      },
      {
        slug: "salzburg-pellets",
        name: "Salzburg Pellets",
        logo: "/images/brands/salzburgpellets.png",
        badge: "instore",
        desc: L(
          "Pellet austriaco di puro abete 100% certificato ENplus A1, alto potere calorifico e bassissimo residuo di cenere.",
          "Österreichische Pellets aus 100 % reinem Fichtenholz, ENplus-A1-zertifiziert, hoher Heizwert und minimaler Aschegehalt.",
          "Austrian 100% pure spruce pellets certified ENplus A1, high calorific value and ultra-low ash residue.",
          "Granulés autrichiens 100 % pur épicéa certifiés ENplus A1, haut pouvoir calorifique et très faible taux de cendres."
        ),
        keywords: "pellet pellets abete sacchi bancale riscaldamento salzburg enplus a1",
        links: [
          { label: L("Pellet di puro abete ENplus A1", "Reine Fichtenpellets ENplus A1", "Pure spruce pellets ENplus A1", "Granulés de pur épicéa ENplus A1"), url: "https://www.salzburgpellets.at/it/il-prodotto/merce-in-sacchi.html#inhalt", img: "/images/brands/salzburg_pellets.webp" },
          { label: L("Sacco e certificazioni", "Sackware & Zertifikate", "Bagged pellets & certificates", "Granulés en sac & certificats"), url: "https://salzburgpellets.at/de/sackware.html", img: "/images/brands/salzburg-pellet.png" },
        ],
      },
      {
        slug: "de-marinis",
        name: "De Marinis — Sistemi fumari",
        logo: "/images/brands/demarinis.png",
        badge: "official",
        desc: L(
          "Canne fumarie in acciaio inox monoparete e doppia parete coibentata, tubi per stufe a pellet e legna certificati CE.",
          "Edelstahlschornsteine ein- und doppelwandig isoliert, CE-zertifizierte Ofenrohre für Pellet- und Holzöfen.",
          "Single- and twin-wall insulated stainless steel flue systems and CE-certified stove pipes for pellet and wood heating.",
          "Conduits de fumée inox simple et double paroi isolée, tuyaux certifiés CE pour poêles à bois et à granulés."
        ),
        keywords: "canna fumaria canne fumarie tubi inox stufa pellet legna de marinis",
        links: [
          { label: L("Catalogo generale PDF", "Gesamtkatalog PDF", "General catalogue PDF", "Catalogue général PDF"), url: "http://sgrappresentanze.eu/userfiles/files/CATALOGHI/DE_MARINIS_CATALOGO.pdf", img: "/images/brands/demarinis-catalogo.png" },
          { label: L("Sistemi fumari e raccordi", "Rauchabzugssysteme & Formteile", "Flue systems & fittings", "Systèmes d'évacuation des fumées"), url: "https://www.demarinissrl.it/prodotti", img: "/images/brands/demarinis-tubo.png" },
        ],
      },
    ],
  },

  /* ============================================================
     2. ELETTROUTENSILI E PULIZIA
     ============================================================ */
  {
    id: "elettroutensili",
    shortTitle: L("Elettroutensili", "Elektrowerkzeuge", "Power Tools", "Outillage"),
    title: L(
      "Elettroutensili, utensileria e idropulitrici",
      "Elektro- & Handwerkzeuge und Hochdruckreiniger",
      "Power & hand tools and pressure washers",
      "Outillage électrique, à main & nettoyeurs"
    ),
    intro: L(
      "Trapani, avvitatori, smerigliatrici, seghetti e idropulitrici per artigiani e fai-da-te, con assistenza tecnica e ricambi in negozio a Domodossola.",
      "Bohrmaschinen, Akkuschrauber, Winkelschleifer, Sägen und Hochdruckreiniger für Handwerker und Heimwerker — mit technischem Service im Laden.",
      "Drills, impact drivers, grinders, saws and pressure washers for tradespeople and DIYers, backed by in-store technical support in Domodossola.",
      "Perceuses, visseuses, meuleuses, scies et nettoyeurs haute pression pour professionnels et bricoleurs, avec service après-vente en magasin."
    ),
    brands: [
      {
        slug: "makita",
        name: "Makita",
        logo: "/images/brands/makita.png",
        badge: "official",
        desc: L(
          "Elettroutensili professionali a batteria LXT 18V e XGT 40V, giardinaggio a batteria, trapani, avvitatori e accessori originali.",
          "Professionelle Akku-Werkzeuge LXT 18V & XGT 40V, Akku-Gartengeräte, Bohrer, Schrauber und Originalzubehör.",
          "Professional LXT 18V & XGT 40V cordless power tools, garden tools, drills, drivers and genuine accessories.",
          "Outillage professionnel sans fil LXT 18V & XGT 40V, jardinage à batterie, perceuses, visseuses et accessoires d'origine."
        ),
        keywords: "makita trapano avvitatore batteria 18v lxt xgt smerigliatrice elettroutensili professionale",
        links: [
          { label: L("Cataloghi e volantini ufficiali", "Offizielle Kataloge & Aktionen", "Official catalogues & flyers", "Catalogues & brochures officiels"), url: "https://www.makita.it/cataloghi.html", img: "/images/brands/makita-dtd173.png" },
        ],
        deep: {
          heroImg: "/images/brands/makita-dtd173.jpg",
          heroAlt: L(
            "Avvitatore a impulsi Makita DTD173 LXT 18V — Ferramenta Mosoni Domodossola",
            "Makita DTD173 LXT 18V Schlagschrauber — Ferramenta Mosoni Domodossola",
            "Makita DTD173 LXT 18V impact driver — Ferramenta Mosoni Domodossola",
            "Visseuse à chocs Makita DTD173 LXT 18V — Ferramenta Mosoni Domodossola"
          ),
          seoTitle: L(
            "Makita a Domodossola — Elettroutensili professionali e assistenza | Ferramenta Mosoni",
            "Makita in Domodossola — Profi-Elektrowerkzeuge & Service | Ferramenta Mosoni",
            "Makita in Domodossola — Professional Power Tools & Support | Ferramenta Mosoni",
            "Makita à Domodossola — Outillage professionnel et SAV | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Rivenditore Makita a Domodossola (VB): elettroutensili professionali LXT 18V e XGT 40V, batterie, accessori originali e assistenza tecnica da Ferramenta Mosoni.",
            "Makita-Händler in Domodossola (VB): Profi-Werkzeuge LXT 18V & XGT 40V, Akkus, Originalzubehör und technischer Service bei Ferramenta Mosoni.",
            "Makita dealer in Domodossola (VB): LXT 18V & XGT 40V professional tools, batteries, genuine accessories and technical service at Ferramenta Mosoni.",
            "Revendeur Makita à Domodossola (VB) : outils professionnels LXT 18V & XGT 40V, batteries, accessoires d'origine et SAV chez Ferramenta Mosoni."
          ),
          headline: L(
            "Makita a Domodossola — Elettroutensili professionali",
            "Makita in Domodossola — Profi-Elektrowerkzeuge",
            "Makita in Domodossola — Professional Power Tools",
            "Makita à Domodossola — Outillage professionnel"
          ),
          subheadline: L(
            "Piattaforme a batteria LXT 18V e XGT 40V, utensili a filo, accessori e assistenza tecnica per artigiani, imprese ed esigenti appassionati.",
            "Akku-Plattformen LXT 18V und XGT 40V, kabelgebundene Werkzeuge, Zubehör und Service für Handwerk und anspruchsvolle Anwender.",
            "LXT 18V and XGT 40V cordless platforms, corded tools, accessories and technical support for tradespeople and demanding users.",
            "Plateformes sans fil LXT 18V et XGT 40V, outils filaires, accessoires et assistance technique pour artisans et passionnés."
          ),
          paragraphs: [
            L(
              "Makita è il punto di riferimento per falegnami, elettricisti, installatori e imprese dell'Ossola. Nel nostro negozio a Domodossola trovi i modelli più richiesti in pronta consegna e puoi ordinare l'intero catalogo Makita Italia in tempi rapidi.",
              "Makita ist die erste Wahl für Schreiner, Elektriker, Monteure und Betriebe im Ossolatal. In unserem Geschäft in Domodossola finden Sie die gefragtesten Modelle ab Lager sowie schnelle Bestellung aus dem gesamten Makita-Katalog.",
              "Makita is the go-to choice for carpenters, electricians, installers and contractors across Ossola. In our Domodossola store you will find popular models ready in stock and fast ordering across the full Makita catalogue.",
              "Makita est la référence pour les menuisiers, électriciens, installateurs et entreprises d'Ossola. Retrouvez les modèles phares en magasin et la commande rapide sur tout le catalogue Makita."
            ),
            L(
              "Offriamo consulenza sulla scelta di batterie, caricabatterie e kit combinati, oltre al servizio di assistenza tecnica e riparazione in negozio.",
              "Wir beraten Sie bei Akkus, Ladegeräten und Kombi-Sets und bieten technischen Service und Reparaturannahme direkt im Geschäft.",
              "We advise on batteries, chargers and combo kits, and provide technical assistance and repair handling directly in store.",
              "Nous vous conseillons sur les batteries, chargeurs et kits combinés, avec service technique et prise en charge des réparations en magasin."
            ),
          ],
          highlights: [
            L("Gamma completa LXT 18V, XGT 40V e utensili a filo", "Komplettes Sortiment LXT 18V, XGT 40V & Netzgeräte", "Full LXT 18V, XGT 40V and corded range", "Gamme complète LXT 18V, XGT 40V et filaire"),
            L("Accessori, punte, lame e batterie originali", "Originalzubehör, Bohrer, Sägeblätter und Akkus", "Genuine accessories, bits, blades and batteries", "Accessoires, forets, lames et batteries d'origine"),
            L("Assistenza tecnica e gestione riparazioni in negozio", "Technischer Service und Reparaturservice im Laden", "In-store technical support and repair service", "Assistance technique et réparations en magasin"),
            L("Ordini rapidi su tutto il catalogo Makita Italia", "Schnellbestellung aus dem gesamten Makita-Katalog", "Fast ordering from the entire Makita catalogue", "Commande rapide sur tout le catalogue Makita"),
          ],
          relatedRoute: {
            route: "prodotti",
            label: L("Scopri le offerte utensileria", "Werkzeug-Angebote ansehen", "Browse tool offers", "Voir les offres outillage"),
          },
        },
      },
      {
        slug: "bosch",
        name: "Bosch",
        logo: "/images/brands/bosch-diy.png",
        badge: "official",
        desc: L(
          "Bosch Professional (linea blu) per artigiani e industria, e Bosch Fai-da-te (linea verde) per casa e giardino. Ampia disponibilità di accessori.",
          "Bosch Professional (blaue Linie) für Handwerk und Industrie sowie Bosch DIY (grüne Linie) für Haus und Garten.",
          "Bosch Professional (blue line) for tradespeople and Bosch DIY (green line) for home and garden, plus a wide range of accessories.",
          "Bosch Professional (gamme bleue) pour professionnels et Bosch bricolage (gamme verte) pour maison et jardin, avec large choix d'accessoires."
        ),
        keywords: "bosch professional linea blu verde fai da te trapano avvitatore laser smerigliatrice",
        links: [
          { label: L("Bosch Professional — linea blu", "Bosch Professional — blaue Linie", "Bosch Professional — blue line", "Bosch Professional — gamme bleue"), url: "https://www.bosch-professional.com/it/it/artigianato-industria-101271-ocs-c/", img: "/images/brands/bosch-pro.png" },
          { label: L("Bosch Fai-da-te — linea verde", "Bosch Heimwerken — grüne Linie", "Bosch DIY — green line", "Bosch bricolage — gamme verte"), url: "https://www.bosch-diy.com/it/it/elettroutensili", img: "/images/brands/bosch-diy.png" },
        ],
        deep: {
          heroImg: "/images/brands/bosch-pro.png",
          heroFit: "containDark",
          heroAlt: L(
            "Elettroutensili Bosch Professional linea blu — Ferramenta Mosoni Domodossola",
            "Bosch Professional Elektrowerkzeuge blaue Linie — Ferramenta Mosoni Domodossola",
            "Bosch Professional blue-line power tools — Ferramenta Mosoni Domodossola",
            "Outillage Bosch Professional gamme bleue — Ferramenta Mosoni Domodossola"
          ),
          seoTitle: L(
            "Bosch Professional e Fai-da-te a Domodossola | Ferramenta Mosoni",
            "Bosch Professional & DIY in Domodossola | Ferramenta Mosoni",
            "Bosch Professional & DIY Power Tools in Domodossola | Ferramenta Mosoni",
            "Bosch Professional et Bricolage à Domodossola | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Elettroutensili Bosch Professional (linea blu) e Bosch DIY (linea verde) a Domodossola: trapani, livelle laser, batterie e accessori originali da Ferramenta Mosoni.",
            "Bosch Professional (blau) und Bosch DIY (grün) in Domodossola: Bohrer, Laser-Nivelliere, Akkus und Originalzubehör bei Ferramenta Mosoni.",
            "Bosch Professional (blue) and Bosch DIY (green) tools in Domodossola: drills, laser levels, batteries and genuine accessories at Ferramenta Mosoni.",
            "Outils Bosch Professional (bleu) et Bricolage (vert) à Domodossola : perceuses, niveaux laser, batteries et accessoires chez Ferramenta Mosoni."
          ),
          headline: L(
            "Bosch Professional & Fai-da-te a Domodossola",
            "Bosch Professional & Heimwerken in Domodossola",
            "Bosch Professional & DIY in Domodossola",
            "Bosch Professional & Bricolage à Domodossola"
          ),
          subheadline: L(
            "Dalla linea blu 18V per il lavoro quotidiano in cantiere alla linea verde per la casa: consulenza, accessori e assistenza in via Romita 20.",
            "Von der blauen 18V-Profi-Serie bis zur grünen Heimwerker-Linie: Beratung, Zubehör und Service in der Via Romita 20.",
            "From the 18V blue professional line for daily jobsite use to the green DIY range for home projects: advice, accessories and support in Via Romita 20.",
            "De la gamme bleue 18V pour le chantier à la gamme verte pour la maison : conseils, accessoires et SAV Via Romita 20."
          ),
          paragraphs: [
            L(
              "Che tu stia cercando un tassellatore Bosch Professional, una livella laser di precisione o un avvitatore compatto per i lavori di casa, da Ferramenta Mosoni puoi confrontare dal vivo le due linee Bosch e ricevere un consiglio onesto in base all'uso reale.",
              "Ob Bosch Professional Bohrhammer, Präzisions-Linienlaser oder kompakter Akkuschrauber für zu Hause: bei Ferramenta Mosoni vergleichen Sie beide Bosch-Linien direkt vor Ort.",
              "Whether you need a Bosch Professional rotary hammer, a precision laser level or a compact cordless drill for home projects, at Ferramenta Mosoni you can compare both Bosch ranges in person.",
              "Que vous cherchiez un perforateur Bosch Professional, un niveau laser ou une visseuse compacte pour la maison, comparez les deux gammes Bosch directement en magasin."
            ),
            L(
              "Disponiamo di un vasto assortimento di consumabili Bosch (punte SDS, dischi da taglio, lame per seghetto alternativo, abrasivi) e gestiamo ordini rapidi e assistenza post-vendita.",
              "Wir führen ein großes Sortiment an Bosch-Verbrauchsmaterial (SDS-Bohrer, Trennscheiben, Stichsägeblätter, Schleifmittel) sowie schnelle Bestellungen und Kundendienst.",
              "We stock a wide range of Bosch consumables (SDS bits, cutting discs, jigsaw blades, abrasives) and handle fast special orders and after-sales support.",
              "Nous proposons un large choix de consommables Bosch (forets SDS, disques, lames de scie sauteuse, abrasifs) ainsi que des commandes rapides et le SAV."
            ),
          ],
          highlights: [
            L("Bosch Professional linea blu 18V e strumenti di misura", "Bosch Professional 18V blau & Messtechnik", "Bosch Professional 18V blue line & measuring tools", "Bosch Professional gamme bleue 18V & mesure"),
            L("Bosch DIY linea verde Power for ALL per casa e giardino", "Bosch DIY grün Power for ALL für Haus & Garten", "Bosch DIY green Power for ALL for home & garden", "Bosch bricolage gamme verte Power for ALL"),
            L("Ricco assortimento di punte, dischi e lame originali", "Große Auswahl an Original-Bohrern, Scheiben & Blättern", "Wide stock of genuine drill bits, discs & blades", "Large stock de forets, disques et lames d'origine"),
            L("Assistenza tecnica e ricambi direttamente in negozio", "Technischer Service und Ersatzteile direkt im Laden", "Technical support and spare parts in store", "Assistance technique et pièces détachées en magasin"),
          ],
          relatedRoute: {
            route: "prodotti",
            label: L("Vai ai prodotti in offerta", "Zu den Angeboten", "Go to products on offer", "Voir les produits en promotion"),
          },
        },
      },
      {
        slug: "ryobi",
        name: "Ryobi",
        logo: "/images/brands/ryobi.jpg",
        badge: "instore",
        desc: L(
          "Sistema ONE+ 18V: oltre 200 utensili per fai-da-te e giardino compatibili con la stessa batteria. Ottimo rapporto qualità/prezzo.",
          "ONE+ 18V System: über 200 Werkzeuge für Heimwerken und Garten mit demselben Akku. Starkes Preis-Leistungs-Verhältnis.",
          "ONE+ 18V system: over 200 DIY and garden tools powered by a single battery. Great value for money.",
          "Système ONE+ 18V : plus de 200 outils bricolage et jardin compatibles avec la même batterie. Excellent rapport qualité/prix."
        ),
        keywords: "ryobi one+ 18v batteria fai da te giardino trapano decespugliatore soffiatore",
        links: [
          { label: L("Gamma ONE+ e volantini", "ONE+ Sortiment & Prospekte", "ONE+ range & flyers", "Gamme ONE+ & brochures"), url: "https://it.ryobitools.eu/header/cataloghi-e-volantini/", img: "/images/brands/ryobi-tools.png" },
        ],
      },
      {
        slug: "karcher",
        name: "Kärcher",
        logo: "/images/brands/kaercher.svg",
        badge: "instore",
        desc: L(
          "Idropulitrici ad alta pressione, aspiratori solidi-liquidi e lavapavimenti per casa, auto, giardino e uso professionale.",
          "Hochdruckreiniger, Nass-/Trockensauger und Reinigungsgeräte für Haus, Auto, Garten und Gewerbe.",
          "High-pressure washers, wet & dry vacuums and cleaning equipment for home, car, garden and trade use.",
          "Nettoyeurs haute pression, aspirateurs eau et poussière et équipements de nettoyage pour maison, auto et jardin."
        ),
        keywords: "karcher kärcher idropulitrice k3 k4 k5 aspiratore bidone aspiratutto pulizia",
        internalLink: {
          productId: "karcher-k3",
          label: L("Kärcher K3 in offerta", "Kärcher K3 im Angebot", "Kärcher K3 on offer", "Kärcher K3 en promotion"),
        },
        links: [
          { label: L("Catalogo idropulitrici e pulizia", "Katalog Hochdruckreiniger & Reinigung", "Pressure washers & cleaning catalogue", "Catalogue nettoyeurs haute pression"), url: "https://www.kaercher.com/it/home-garden.html", img: "/images/karcher-k3.jpg" },
        ],
      },
      {
        slug: "usag",
        name: "Usag",
        logo: "/images/brands/usag.svg",
        badge: "instore",
        desc: L(
          "Utensileria a mano professionale Made in Italy dal 1926: chiavi, bussole, cricchetti, carrelli e cassette porta utensili per officine e artigiani.",
          "Professionelles Handwerkzeug Made in Italy seit 1926: Schlüssel, Stecknüsse, Ratschen, Werkstattwagen und Werkzeugkästen.",
          "Professional Made-in-Italy hand tools since 1926: wrenches, sockets, ratchets, tool trolleys and chests for workshops.",
          "Outillage à main professionnel Made in Italy depuis 1926 : clés, douilles, cliquets, servantes et coffres pour ateliers."
        ),
        keywords: "usag utensili chiavi bussole cricchetti carrello officina utensileria professionale",
        links: [
          { label: L("Utensileria professionale e catalogo", "Professionelles Handwerkzeug & Katalog", "Professional hand tools & catalogue", "Outillage à main professionnel & catalogue"), url: "https://usag.it/" },
        ],
      },
      {
        slug: "stanley",
        name: "Stanley",
        logo: "/images/brands/stanley.svg",
        badge: "instore",
        desc: L(
          "Utensili manuali ed elettroutensili per cantiere e fai-da-te: metri, coltelli, livelle, avvitatori e sistemi a batteria.",
          "Hand- und Elektrowerkzeuge für Baustelle und Heimwerken: Maßbänder, Cuttermesser, Wasserwaagen und Akkuschrauber.",
          "Hand and power tools for the jobsite and DIY: tape measures, knives, levels, drills and cordless systems.",
          "Outillage à main et électrique pour chantier et bricolage : mètres, cutters, niveaux et visseuses sans fil."
        ),
        keywords: "stanley utensili metro livella cutter avvitatore trapano fai da te cantiere",
        links: [
          { label: L("Utensili manuali ed elettroutensili", "Hand- und Elektrowerkzeuge", "Hand & power tools", "Outillage à main et électrique"), url: "https://www.stanleytools.it/" },
        ],
      },
    ],
  },

  /* ============================================================
     3. FORNI, BARBECUE E CUCINA D'ECCELLENZA
     ============================================================ */
  {
    id: "cucina-forni",
    shortTitle: L("Forni & BBQ", "Öfen & BBQ", "Ovens & BBQ", "Fours & BBQ"),
    title: L(
      "Forni, barbecue e cucina d'eccellenza",
      "Öfen, Barbecue und feine Kochkultur",
      "Ovens, barbecue and premium cookware",
      "Fours, barbecues et cuisine d'excellence"
    ),
    intro: L(
      "Forni per pizza a legna e gas, barbecue da esterno e coltelleria svizzera selezionata in negozio a Domodossola.",
      "Holz- und Gas-Pizzaöfen, Outdoor-Grills und Schweizer Messer in unserem Geschäft in Domodossola.",
      "Wood- and gas-fired pizza ovens, outdoor barbecues and Swiss cutlery selected in store in Domodossola.",
      "Fours à pizza au bois et au gaz, barbecues d'extérieur et coutellerie suisse sélectionnés en magasin à Domodossola."
    ),
    brands: [
      {
        slug: "fontana-forni",
        name: "Fontana Forni",
        logo: "/images/brands/fontana.svg",
        badge: "official",
        desc: L(
          "Forni a legna e a gas da esterno, forni pizza Maestro e cucine outdoor Made in Italy in acciaio inox ad alte prestazioni.",
          "Outdoor-Holz- und Gasöfen, Maestro-Pizzaöfen und Outdoor-Küchen Made in Italy aus hochwertigem Edelstahl.",
          "Made-in-Italy stainless-steel wood and gas outdoor ovens, Maestro pizza ovens and outdoor cooking stations.",
          "Fours d'extérieur au bois et au gaz, fours à pizza Maestro et cuisines outdoor Made in Italy en acier inox."
        ),
        keywords: "fontana forni forno a legna gas pizza maestro gusto barbecue outdoor giardino",
        links: [
          { label: L("Barbecue — Pizza & Cucina", "Barbecue — Pizza & Cucina", "Barbecue — Pizza & Cucina", "Barbecue — Pizza & Cucina"), url: "https://fontanaforni.com/prodotti/pizza-cucina/", img: "/images/pizzacucina.png" },
          { label: L("Forno a legna — E-Gusto & Rosso", "Holzofen — E-Gusto & Rosso", "Wood oven — E-Gusto & Rosso", "Four à bois — E-Gusto & Rosso"), url: "https://fontanaforni.com/prodotti/e-gusto-and-rosso/", img: "/images/gusto-cover.png" },
          { label: L("Forno Pizza — Maestro 60", "Pizzaofen — Maestro 60", "Pizza oven — Maestro 60", "Four à pizza — Maestro 60"), url: "https://fontanaforni.com/prodotti/maestro-60/", img: "/images/brands/fontanaLegno.png" },
        ],
        deep: {
          heroImg: "/images/gusto-cover.jpg",
          heroFit: "contain",
          heroAlt: L(
            "Forno a legna da esterno Fontana Forni — Ferramenta Mosoni Domodossola",
            "Fontana Forni Outdoor-Holzofen — Ferramenta Mosoni Domodossola",
            "Fontana Forni outdoor wood oven — Ferramenta Mosoni Domodossola",
            "Four à bois d'extérieur Fontana Forni — Ferramenta Mosoni Domodossola"
          ),
          seoTitle: L(
            "Fontana Forni a Domodossola — Forni a legna, gas e pizza | Ferramenta Mosoni",
            "Fontana Forni in Domodossola — Holz-, Gas- & Pizzaöfen | Ferramenta Mosoni",
            "Fontana Forni in Domodossola — Wood, Gas & Pizza Ovens | Ferramenta Mosoni",
            "Fontana Forni à Domodossola — Fours à bois, gaz et pizza | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Rivenditore Fontana Forni a Domodossola (VB): forni a legna, forni pizza Maestro 60, E-Gusto e barbecue Made in Italy. Consulenza, accessori e Tax-Free per la Svizzera.",
            "Fontana Forni Händler in Domodossola (VB): Holzöfen, Maestro 60 Pizzaöfen, E-Gusto und Grills Made in Italy. Beratung, Zubehör & Tax-Free für die Schweiz.",
            "Fontana Forni dealer in Domodossola (VB): Made-in-Italy wood ovens, Maestro 60 pizza ovens, E-Gusto and BBQs. Advice, accessories & Tax-Free for Switzerland.",
            "Revendeur Fontana Forni à Domodossola (VB) : fours à bois, fours à pizza Maestro 60, E-Gusto et barbecues Made in Italy. Conseil et Tax-Free Suisse."
          ),
          headline: L(
            "Fontana Forni a Domodossola",
            "Fontana Forni in Domodossola",
            "Fontana Forni in Domodossola",
            "Fontana Forni à Domodossola"
          ),
          subheadline: L(
            "Forni a legna, a gas, forni pizza e barbecue 100% Made in Italy: porta in giardino la vera cottura ad alta temperatura.",
            "Holzöfen, Gasöfen, Pizzaöfen und Grills 100 % Made in Italy: authentisches Backen und Grillen im eigenen Garten.",
            "100% Made-in-Italy wood ovens, gas ovens, pizza ovens and barbecues: bring true high-temperature cooking to your garden.",
            "Fours à bois, à gaz, fours à pizza et barbecues 100 % Made in Italy : la vraie cuisson haute température dans votre jardin."
          ),
          paragraphs: [
            L(
              "Fontana Forni è sinonimo di eccellenza italiana nei forni da esterno: camere di cottura in acciaio inox, isolamento ad alto spessore, raggiungimento rapido della temperatura e bassi consumi di legna o gas.",
              "Fontana Forni steht für italienische Spitzenqualität bei Outdoor-Öfen: Edelstahl-Backkammern, starke Isolierung, schnelles Aufheizen und geringer Holz- oder Gasverbrauch.",
              "Fontana Forni stands for Italian excellence in outdoor ovens: stainless-steel cooking chambers, thick insulation, rapid heat-up and low wood or gas consumption.",
              "Fontana Forni incarne l'excellence italienne des fours d'extérieur : chambres de cuisson en inox, isolation renforcée, montée en température rapide et faible consommation."
            ),
            L(
              "Da Ferramenta Mosoni ti aiutiamo a scegliere tra i modelli a legna, a gas o ibridi (come Maestro 60, E-Gusto e Pizza & Cucina), con tutti gli accessori originali (pale, pirometri, carrelli, teli copriforno) e Tax-Free immediato per la clientela svizzera.",
              "Bei Ferramenta Mosoni helfen wir Ihnen bei der Wahl zwischen Holz-, Gas- oder Hybridmodellen (Maestro 60, E-Gusto, Pizza & Cucina) inklusive Originalzubehör und Tax-Free für Schweizer Kunden.",
              "At Ferramenta Mosoni we help you choose between wood, gas or hybrid models (such as Maestro 60, E-Gusto and Pizza & Cucina), complete with genuine accessories and immediate Tax-Free for Swiss customers.",
              "Chez Ferramenta Mosoni, nous vous guidons entre les modèles bois, gaz ou hybrides (Maestro 60, E-Gusto, Pizza & Cucina) avec accessoires d'origine et Tax-Free pour la Suisse."
            ),
          ],
          highlights: [
            L("Forni pizza a legna e a gas 100% Made in Italy", "Holz- und Gas-Pizzaöfen 100 % Made in Italy", "100% Made-in-Italy wood & gas pizza ovens", "Fours à pizza bois et gaz 100 % Made in Italy"),
            L("Accessori originali: pale, carrelli, teglie e teli", "Originalzubehör: Pizzaschieber, Wagen, Bleche & Hüllen", "Genuine accessories: peels, carts, trays & covers", "Accessoires d'origine : pelles, chariots, plats & housses"),
            L("Consulenza su posizionamento e canna fumaria", "Beratung zu Aufstellung und Rauchabzug", "Advice on placement and flue setup", "Conseil d'installation et d'évacuation des fumées"),
            L("Fatturazione Tax-Free immediata per la Svizzera", "Sofortiges Tax-Free für Kunden aus der Schweiz", "Immediate Tax-Free invoicing for Switzerland", "Facturation Tax-Free immédiate pour la Suisse"),
          ],
          relatedRoute: {
            route: "contatti",
            label: L("Richiedi un preventivo Fontana Forni", "Angebot für Fontana Forni anfragen", "Request a Fontana Forni quote", "Demander un devis Fontana Forni"),
          },
        },
      },
      {
        slug: "ooni",
        name: "Ooni",
        logo: "/images/brands/ooni.png",
        badge: "instore",
        desc: L(
          "Forni per pizza portatili a gas, legna, pellet ed elettrici: 500 °C in 15 minuti per pizze napoletane perfette anche sul balcone o in giardino.",
          "Tragbare Pizzaöfen für Gas, Holz, Pellets oder Strom: 500 °C in 15 Minuten für perfekte Pizza im Garten oder auf der Terrasse.",
          "Portable gas, wood, pellet and electric pizza ovens: 500 °C in 15 minutes for authentic Neapolitan pizza on your patio or garden.",
          "Fours à pizza portables au gaz, bois, granulés ou électriques : 500 °C en 15 minutes pour des pizzas napolitaines parfaites."
        ),
        keywords: "ooni forno pizza portatile gas legna koda karu volt giardino",
        links: [
          { label: L("Forni per pizza Ooni", "Ooni Pizzaöfen entdecken", "Explore Ooni pizza ovens", "Découvrir les fours à pizza Ooni"), url: "https://it.ooni.com/collections/ovens", img: "/images/brands/ooni-forno.png" },
        ],
      },
      {
        slug: "le-creuset",
        name: "Le Creuset",
        logo: "/images/brands/lecreuset-logo.png",
        badge: "order",
        discontinued: true,
        desc: L(
          "Non siamo più rivenditori Le Creuset: scopri perché il marchio non fornisce più molti negozi locali e le alternative in negozio.",
          "Wir sind kein Le-Creuset-Händler mehr: Erfahren Sie warum und entdecken Sie unsere Alternativen im Laden.",
          "We are no longer a Le Creuset dealer: read why the brand stopped supplying many local shops and see our in-store alternatives.",
          "Nous ne sommes plus revendeur Le Creuset : découvrez pourquoi et nos alternatives en magasin."
        ),
        keywords: "le creuset cocotte ghisa pentola pentole smaltata rivenditore",
        links: [],
      },
      {
        slug: "victorinox",
        name: "Victorinox",
        logo: "/images/brands/victorinox.svg",
        badge: "instore",
        desc: L(
          "Coltellini svizzeri multiuso originali, coltelli da cucina professionali e da macellaio. In negozio offriamo anche il servizio di affilatura.",
          "Originale Schweizer Taschenmesser, Profi-Küchenmesser und Metzgerbesteck. Im Laden bieten wir auch unseren Schleifservice an.",
          "Original Swiss Army Knives and professional kitchen cutlery. We also offer an in-store blade sharpening service.",
          "Couteaux suisses multiusages d'origine et couteaux de cuisine professionnels. Service d'affûtage également disponible en magasin."
        ),
        keywords: "victorinox coltellino svizzero coltelli cucina affilatura multiuso outdoor",
        links: [
          { label: L("Coltellini svizzeri e coltelli", "Schweizer Messer & Küchenmesser", "Swiss Army Knives & cutlery", "Couteaux suisses & coutellerie"), url: "https://www.victorinox.com/it/Prodotti/Swiss-Army-Knife%E2%84%A2-and-Tools/c/SAK_AllProducts/", img: "/images/brands/victorinox-sak.png" },
        ],
      },
    ],
  },

  /* ============================================================
     4. ELETTRODOMESTICI PER LA CASA E DA INCASSO
     ============================================================ */
  {
    id: "elettrodomestici",
    shortTitle: L("Elettrodomestici", "Haushaltsgeräte", "Appliances", "Électroménager"),
    title: L(
      "Elettrodomestici per la casa e da incasso",
      "Haushalts- und Einbaugeräte",
      "Major and built-in home appliances",
      "Électroménager pour la maison et encastrable"
    ),
    intro: L(
      "Grandi elettrodomestici a libera installazione e da incasso con consulenza su misure, classe energetica, consegna e ritiro usato a Domodossola e in Ossola.",
      "Stand- und Einbau-Haushaltsgeräte mit Beratung zu Maßen und Energieeffizienz, Lieferung und Altgeräte-Mitnahme in Domodossola.",
      "Freestanding and built-in major appliances with sizing advice, energy-rating guidance and delivery across Domodossola and Ossola.",
      "Gros électroménager pose libre et encastrable avec conseil sur les dimensions, la classe énergétique et la livraison à Domodossola."
    ),
    brands: [
      {
        slug: "electrolux",
        name: "Electrolux",
        logo: "/images/brands/electrolux.png",
        badge: "official",
        desc: L(
          "Forni a vapore, piani a induzione, lavatrici, asciugatrici, lavastoviglie e frigoriferi da incasso e libera installazione (ex Rex).",
          "Dampfbacköfen, Induktionskochfelder, Waschmaschinen, Trockner, Geschirrspüler und Kühlschränke (ehem. Rex).",
          "Steam ovens, induction hobs, washing machines, dryers, dishwashers and built-in refrigeration (formerly Rex).",
          "Fours vapeur, plaques à induction, lave-linge, sèche-linge, lave-vaisselle et réfrigérateurs encastrables (ex Rex)."
        ),
        keywords: "electrolux rex forno lavatrice asciugatrice lavastoviglie frigorifero incasso induzione",
        links: [
          { label: L("Forni da incasso e cottura", "Einbaubacköfen & Kochen", "Built-in ovens & cooking", "Fours encastrables & cuisson"), url: "https://www.electrolux.it/kitchen/cooking/ovens/", img: "/images/brands/electrolux-forno.png" },
          { label: L("Lavaggio e cura del bucato", "Waschmaschinen & Wäschepflege", "Washing machines & laundry care", "Lavage & entretien du linge"), url: "https://www.electrolux.it/laundry/laundry/washing-machines/", img: "/images/brands/electrolux-lavatrice.png" },
        ],
      },
      {
        slug: "aeg",
        name: "AEG",
        logo: "/images/brands/aeg.png",
        badge: "official",
        desc: L(
          "Linea Mastery per la cucina e la cura dei capi: tecnologia tedesca, forni multifunzione, piani induzione e lavatrici ad alta efficienza.",
          "Mastery-Linie für Küche und Wäschepflege: deutsche Technologie, Multifunktionsöfen, Induktion und effiziente Waschmaschinen.",
          "Mastery range for kitchen and garment care: German engineering, multifunction ovens, induction hobs and high-efficiency laundry.",
          "Gamme Mastery pour la cuisine et le soin du linge : technologie allemande, fours multifonctions, induction et lavage haute efficacité."
        ),
        keywords: "aeg mastery forno incasso piano cottura induzione lavatrice asciugatrice",
        links: [
          { label: L("Forni da incasso Mastery", "Mastery Einbaubacköfen", "Mastery built-in ovens", "Fours encastrables Mastery"), url: "https://www.aeg.it/kitchen/cooking/ovens/", img: "/images/brands/aeg-forno.png" },
          { label: L("Piani cottura a induzione", "Induktionskochfelder", "Induction hobs", "Plaques à induction"), url: "https://www.aeg.it/kitchen/cooking/hobs/", img: "/images/brands/aeg-piano-cottura.png" },
        ],
      },
      {
        slug: "la-germania",
        name: "La Germania",
        logo: "/images/brands/lagermania.svg",
        badge: "official",
        desc: L(
          "Cucine a gas e a induzione a libera installazione, forni e piani cottura dal design italiano robusto e duraturo (gruppo Bertazzoni).",
          "Freistehende Gas- und Induktionsherde, Backöfen und Kochfelder in robuster italienischer Bauweise (Bertazzoni-Gruppe).",
          "Freestanding gas and induction range cookers, ovens and hobs with durable Italian craftsmanship (Bertazzoni Group).",
          "Cuisinières pose libre gaz et induction, fours et tables de cuisson au savoir-faire italien (groupe Bertazzoni)."
        ),
        keywords: "la germania bertazzoni cucina gas induzione forno piano cottura",
        links: [
          { label: L("Cucine, forni e piani cottura", "Herde, Backöfen & Kochfelder", "Cookers, ovens & hobs", "Cuisinières, fours & plaques"), url: "https://it.lagermania.com/", img: "/images/brands/lagermania-forno.png" },
        ],
      },
      {
        slug: "candy",
        name: "Candy",
        logo: "/images/brands/candy.svg",
        badge: "instore",
        desc: L(
          "Lavatrici, asciugatrici, lavastoviglie e forni affidabili e accessibili, anche in versioni salvaspazio e slim per piccoli ambienti.",
          "Zuverlässige und preiswerte Waschmaschinen, Trockner, Geschirrspüler und Backöfen — auch als kompakte Slim-Modelle.",
          "Reliable, accessible washing machines, dryers, dishwashers and ovens, including slim space-saving models.",
          "Lave-linge, sèche-linge, lave-vaisselle et fours fiables et accessibles, y compris en versions slim gain de place."
        ),
        keywords: "candy lavatrice asciugatrice slim lavastoviglie forno frigorifero",
        links: [
          { label: L("Lavatrici e asciugatrici", "Waschmaschinen & Trockner", "Washing machines & dryers", "Lave-linge & sèche-linge"), url: "https://www.candy-home.com/it_IT/lavatrici/", img: "/images/brands/candy-lavatrice.png" },
          { label: L("Forni e cucina", "Backöfen & Küche", "Ovens & kitchen", "Fours & cuisine"), url: "https://www.candy-home.com/it_IT/forni/", img: "/images/brands/candy-forno.png" },
        ],
      },
    ],
  },

  /* ============================================================
     5. CASALINGHI E CUCINA ITALIANI
     ============================================================ */
  {
    id: "casalinghi",
    shortTitle: L("Casalinghi", "Haushalt", "Kitchenware", "Arts de la table"),
    title: L(
      "Casalinghi e articoli per la cucina italiani",
      "Italienische Haushalts- und Küchenartikel",
      "Italian household and kitchenware brands",
      "Articles ménagers et de cuisine italiens"
    ),
    intro: L(
      "Pentole, padelle, caffettiere Moka, ricambi guarnizioni e oggetti di design Made in Italy sempre disponibili nel nostro reparto casa.",
      "Töpfe, Pfannen, Moka-Espressokocher, Ersatzdichtungen und italienische Designobjekte ständig in unserer Haushaltsabteilung.",
      "Pots, pans, Moka coffee makers, spare gaskets and Made-in-Italy design icons always stocked in our homeware department.",
      "Casseroles, poêles, cafetières Moka, joints de rechange et objets design Made in Italy disponibles dans notre rayon maison."
    ),
    brands: [
      {
        slug: "bialetti",
        name: "Bialetti",
        logo: "/images/brands/bialetti.png",
        badge: "instore",
        desc: L(
          "Moka Express, Brikka, caffettiere per induzione, guarnizioni e filtri di ricambio originali disponibili in negozio in tutte le misure.",
          "Moka Express, Brikka, Induktions-Espressokocher sowie originale Ersatzdichtungen und Siebe in allen Größen auf Lager.",
          "Moka Express, Brikka, induction coffee makers plus genuine spare gaskets and filters in every cup size in store.",
          "Moka Express, Brikka, cafetières induction, joints et filtres de rechange d'origine en magasin dans toutes les tailles."
        ),
        keywords: "bialetti moka caffettiera caffe induzione guarnizioni ricambi",
        links: [
          { label: L("Caffettiere Moka e accessori", "Moka-Kocher & Zubehör", "Moka makers & accessories", "Cafetières Moka & accessoires"), url: "https://www.bialetti.com/it_it/", img: "/images/brands/moka_express.webp" },
        ],
      },
      {
        slug: "pentole-agnelli",
        name: "Pentole Agnelli",
        logo: "/images/brands/agnelli.png",
        badge: "instore",
        desc: L(
          "Pentole, padelle e utensili da cucina professionali in alluminio dal 1907: lo standard delle cucine professionali, disponibile anche per casa.",
          "Professionelle Töpfe, Pfannen und Küchenutensilien aus Aluminium seit 1907: der Standard der Profiküchen, auch für zu Hause.",
          "Professional aluminium pots, pans and kitchen utensils since 1907: the standard of professional kitchens, also for home.",
          "Casseroles, poêles et ustensiles de cuisine professionnels en aluminium depuis 1907 : la référence des cuisines pro, aussi pour la maison."
        ),
        keywords: "agnelli pentole padelle alluminio teglie casseruole cucina professionale",
        links: [
          { label: L("Pentole e utensili professionali dal 1907", "Professionelle Töpfe & Utensilien seit 1907", "Professional pots & utensils since 1907", "Casseroles et ustensiles professionnels depuis 1907"), url: "https://www.pentoleagnelli.it/" },
        ],
      },
      {
        slug: "lagostina",
        name: "Lagostina",
        logo: "/images/brands/lagostina.png",
        badge: "instore",
        desc: L(
          "Pentole in acciaio inox 18/10, batterie da cucina, pentole a pressione e ricambi originali (guarnizioni e valvole) sempre disponibili.",
          "Edelstahltöpfe 18/10, Kochgeschirr-Sets, Schnellkochtöpfe und originale Ersatzteile (Dichtungen & Ventile).",
          "18/10 stainless steel cookware, pressure cookers and genuine spare parts (gaskets and valves) always available.",
          "Batteries de cuisine inox 18/10, autocuiseurs et pièces de rechange d'origine (joints et soupapes) disponibles."
        ),
        keywords: "lagostina pentola pressione acciaio inox padelle batterie cucina guarnizione ricambi",
        links: [
          { label: L("Pentole, padelle e pressione", "Töpfe, Pfannen & Schnellkochtöpfe", "Pots, pans & pressure cookers", "Casseroles, poêles & autocuiseurs"), url: "https://www.lagostina.it/", img: "/images/brands/lagostina-pentola.png" },
        ],
      },
      {
        slug: "ballarini",
        name: "Ballarini",
        logo: "/images/brands/ballarini.png",
        badge: "instore",
        secondary: true,
        desc: L(
          "Padelle antiaderenti Made in Italy adatte anche a piani a induzione, wok, bistecchiere e teglie resistenti ai graffi.",
          "Antihaft-Pfannen Made in Italy, auch für Induktion geeignet, Woks, Grillpfannen und kratzfeste Backformen.",
          "Made-in-Italy non-stick frying pans (including induction), woks, grill pans and scratch-resistant bakeware.",
          "Poêles antiadhésives Made in Italy compatibles induction, woks, grils et plats résistants aux rayures."
        ),
        keywords: "ballarini padella padelle antiaderenti induzione wok cucina",
        links: [
          { label: L("Padelle antiaderenti Made in Italy", "Antihaft-Pfannen Made in Italy", "Made-in-Italy non-stick pans", "Poêles antiadhésives Made in Italy"), url: "https://www.zwilling.com/it/ballarini/", img: "/images/brands/ballarini-padella.png" },
        ],
      },
    ],
  },

  /* ============================================================
     6. GIARDINO, LAVORO, VERNICI & TEMPO LIBERO
     ============================================================ */
  {
    id: "giardino-lavoro",
    shortTitle: L("Giardino, Lavoro & Vernici", "Garten, Arbeit & Farben", "Garden, Work & Paint", "Jardin, Travail & Peinture"),
    title: L(
      "Giardino, abbigliamento da lavoro, vernici e hobby",
      "Garten, Arbeitskleidung, Farben & Hobby",
      "Garden, workwear, paints & hobby",
      "Jardin, vêtements de travail, peintures & loisirs"
    ),
    intro: L(
      "Robot tagliaerba Ambrogio con installazione in giardino, DPI e abbigliamento Delta Plus, vernici decorative e restauro del legno.",
      "Ambrogio Mähroboter mit Garteninstallation, Delta Plus Arbeitskleidung, Dekorfarben und Holzpflege.",
      "Ambrogio robotic lawn mowers with garden installation, Delta Plus workwear & PPE, decorative paints and wood restoration.",
      "Robots tondeuses Ambrogio avec installation au jardin, vêtements de travail Delta Plus, peintures décoratives et soin du bois."
    ),
    brands: [
      {
        slug: "ambrogio-robot",
        name: "Ambrogio Robot",
        logo: "/images/brands/ambrogio.png",
        badge: "official",
        desc: L(
          "Robot tagliaerba Made in Italy anche senza filo perimetrale. Sopralluogo, installazione nel tuo giardino e assistenza in Ossola.",
          "Mähroboter Made in Italy, auch ohne Begrenzungsdraht. Gartenbesichtigung, Installation und Service im Ossolatal.",
          "Made-in-Italy robotic lawn mowers, including wire-free models. Site survey, garden installation and servicing in Ossola.",
          "Robots tondeuses Made in Italy, y compris sans fil périphérique. Visite, installation au jardin et entretien en Ossola."
        ),
        keywords: "ambrogio robot tagliaerba rasaerba giardino prato twenty zeta l60 senza filo",
        internalLink: {
          route: "prodotti",
          label: L("Vedi i 4 modelli in offerta", "Die 4 Angebotsmodelle ansehen", "See the 4 models on offer", "Voir les 4 modèles en promo"),
        },
        products: [
          { name: "Ambrogio Twenty ZR EVO", img: "/images/brands/ambrogio-twenty.webp", productId: "ambrogio-twenty-zr-evo" },
          { name: "Ambrogio Zeta R Vision", img: "/images/brands/ambrogio-zeta.webp", productId: "ambrogio-zeta-r-vision" },
          { name: "Ambrogio L60 Elite S+", img: "/images/brands/ambrogio-l60s.webp", productId: "ambrogio-l60-elite-s-plus" },
          { name: "Ambrogio L60 Elite", img: "/images/brands/ambrogio-l60.webp", productId: "ambrogio-l60-elite" },
        ],
        links: [
          { label: L("Catalogo 2025 PDF", "Katalog 2025 PDF", "2025 Catalogue PDF", "Catalogue 2025 PDF"), url: "https://storage.e.jimdo.com/file/ec6c8bf6-058c-4d26-ab53-f3f37f110f8b/Ambrogio%20Katalog%202025%20EN-IT.pdf", img: "/images/brands/ambrogio-twenty.webp" },
          { label: L("Tutti i modelli Ambrogio", "Alle Ambrogio-Modelle", "All Ambrogio models", "Tous les modèles Ambrogio"), url: "https://www.ambrogiorobot.com/it/modelli-tagliaerba", img: "/images/brands/ambrogio-zeta.webp" },
        ],
        deep: {
          heroImg: "/images/brands/ambrogio-twenty.webp",
          heroFit: "containDark",
          heroAlt: L(
            "Robot tagliaerba Ambrogio Twenty ZR EVO senza filo perimetrale — Ferramenta Mosoni Domodossola",
            "Ambrogio Twenty ZR EVO Mähroboter ohne Begrenzungsdraht — Ferramenta Mosoni Domodossola",
            "Ambrogio Twenty ZR EVO wire-free robotic mower — Ferramenta Mosoni Domodossola",
            "Robot tondeuse Ambrogio Twenty ZR EVO sans fil — Ferramenta Mosoni Domodossola"
          ),
          seoTitle: L(
            "Ambrogio Robot tagliaerba a Domodossola — Vendita e installazione | Ferramenta Mosoni",
            "Ambrogio Mähroboter in Domodossola — Verkauf & Installation | Ferramenta Mosoni",
            "Ambrogio Robotic Lawn Mowers in Domodossola — Sales & Setup | Ferramenta Mosoni",
            "Robots tondeuses Ambrogio à Domodossola — Vente et pose | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Rivenditore Ambrogio Robot a Domodossola (VB): robot tagliaerba senza filo perimetrale (Twenty ZR EVO, Zeta R Vision, L60 Elite), offerte in negozio e installazione in Ossola.",
            "Ambrogio Robot Fachhändler in Domodossola (VB): Mähroboter ohne Begrenzungsdraht (Twenty ZR EVO, Zeta R Vision, L60 Elite), Angebote und Installation.",
            "Ambrogio Robot dealer in Domodossola (VB): wire-free robotic lawn mowers (Twenty ZR EVO, Zeta R Vision, L60 Elite), store offers and garden setup.",
            "Revendeur Ambrogio Robot à Domodossola (VB) : robots tondeuses sans fil (Twenty ZR EVO, Zeta R Vision, L60 Elite), promotions et installation."
          ),
          headline: L(
            "Ambrogio Robot tagliaerba a Domodossola",
            "Ambrogio Mähroboter in Domodossola",
            "Ambrogio Robotic Lawn Mowers in Domodossola",
            "Robots tondeuses Ambrogio à Domodossola"
          ),
          subheadline: L(
            "Prato sempre curato senza fatica: robot tagliaerba italiani con sensori AI e modelli senza filo perimetrale, con supporto e installazione in tutta l'Ossola.",
            "Perfekter Rasen ohne Mühe: italienische Mähroboter mit KI-Sensoren und kabellosen Modellen — inklusive Beratung und Installation im Ossolatal.",
            "Effortlessly manicured lawns: Italian robotic mowers with AI vision and wire-free navigation, backed by advice and setup across Ossola.",
            "Une pelouse impeccable sans effort : robots tondeuses italiens à vision IA et modèles sans fil périphérique, avec conseil et installation en Ossola."
          ),
          paragraphs: [
            L(
              "Ambrogio è il robot tagliaerba 100% Made in Italy pensato anche per i giardini di montagna e le pendenze tipiche dell'Ossola. I nuovi modelli con tecnologia ZR e visione artificiale riconoscono erba e ostacoli senza bisogno di posare il cavo perimetrale.",
              "Ambrogio ist der Mähroboter 100 % Made in Italy — ideal auch für Gärten mit Gefälle im Ossolatal. Neue Modelle mit ZR-Technik und KI-Kamera erkennen Rasen und Hindernisse ganz ohne Begrenzungskabel.",
              "Ambrogio is the 100% Made-in-Italy robotic mower designed to handle slopes and complex alpine gardens. The latest ZR and AI Vision models detect grass and obstacles with no perimeter wire required.",
              "Ambrogio est le robot tondeuse 100 % Made in Italy conçu même pour les jardins en pente de l'Ossola. Les nouveaux modèles ZR et Vision IA reconnaissent pelouse et obstacles sans fil périphérique."
            ),
            L(
              "In negozio abbiamo diversi modelli già in offerta e pronti da vedere dal vivo: ti aiutiamo a valutare la metratura del prato, le pendenze e l'eventuale installazione a domicilio, oltre a rimessaggio e manutenzione invernale.",
              "In unserem Laden sind mehrere Modelle im Angebot und direkt vor Ort zu besichtigen: Wir beraten Sie zu Rasenfläche, Gefälle, Installation und Winterwartung.",
              "We have several models on special offer in store: we help you assess lawn size, gradients and on-site installation, as well as winter servicing and blade replacement.",
              "Plusieurs modèles sont en promotion directement en magasin : nous évaluons votre surface, les pentes, l'installation à domicile et l'entretien hivernal."
            ),
          ],
          highlights: [
            L("Modelli senza filo perimetrale e con navigazione AI", "Kabellose Modelle und KI-gestützte Navigation", "Wire-free and AI-vision navigation models", "Modèles sans fil périphérique et navigation IA"),
            L("Ideali anche per giardini con pendenze e passaggi stretti", "Ideal auch für Gärten mit Gefälle und engen Passagen", "Built to handle slopes and narrow passages", "Adaptés aux pentes et passages étroits"),
            L("4 modelli subito disponibili in offerta in negozio", "4 Modelle sofort im Angebot im Geschäft verfügbar", "4 models immediately available on offer in store", "4 modèles immédiatement en promotion en magasin"),
            L("Consulenza, installazione e manutenzione post-vendita", "Beratung, Installation und After-Sales-Wartung", "Advice, installation and seasonal servicing", "Conseil, installation et entretien après-vente"),
          ],
          productIds: [
            "ambrogio-twenty-zr-evo",
            "ambrogio-zeta-r-vision",
            "ambrogio-l60-elite",
            "ambrogio-l60-elite-s-plus",
          ],
          relatedRoute: {
            route: "prodotti",
            label: L("Tutti i prodotti in offerta", "Alle Angebote ansehen", "View all products on offer", "Voir toutes les promotions"),
          },
        },
      },
      {
        slug: "delta-plus",
        name: "Delta Plus",
        logo: "/images/brands/deltaplus.svg",
        badge: "instore",
        desc: L(
          "Abbigliamento da lavoro, giacche alta visibilità, scarpe antinfortunistiche e DPI certificati per cantiere, officina e bosco.",
          "Arbeitskleidung, Warnjacken, Sicherheitsschuhe und zertifizierte PSA für Baustelle, Werkstatt und Forst.",
          "Workwear, high-visibility jackets, safety footwear and certified PPE for construction, workshops and forestry.",
          "Vêtements de travail, vestes haute visibilité, chaussures de sécurité et EPI certifiés pour chantier et atelier."
        ),
        keywords: "delta plus abbigliamento lavoro giacca alta visibilita scarpe antinfortunistiche dpi guanti",
        internalLink: {
          productId: "giacca-delta-plus-nera",
          label: L("Giacche Delta Plus in offerta", "Delta Plus Jacken im Angebot", "Delta Plus jackets on offer", "Vestes Delta Plus en promo"),
        },
        links: [
          { label: L("Catalogo DPI e abbigliamento lavoro", "PSA- & Arbeitskleidungskatalog", "PPE & workwear catalogue", "Catalogue EPI & vêtements de travail"), url: "https://www.deltaplus.eu/it_IT/", img: "/images/giacca-delta-nera.jpeg" },
        ],
      },
      {
        slug: "cera-novecento",
        name: "Cera Novecento",
        logo: "/images/brands/cera-novecento.png",
        badge: "instore",
        desc: L(
          "Cere d'api, oli, sverniciatori, stucchi e prodotti professionali per il restauro e la cura di mobili antichi e legno.",
          "Bienenwachse, Öle, Abbeizer, Kitte und Profi-Produkte für Restaurierung und Pflege von Holz und Möbeln.",
          "Beeswaxes, oils, strippers, fillers and specialist products for restoring and caring for wood and antique furniture.",
          "Cires d'abeille, huiles, décapants, mastics et produits professionnels pour restaurer et entretenir le bois."
        ),
        keywords: "cera novecento 900 legno restauro mobili cera api olio vernice",
        links: [
          { label: L("Cura e restauro del legno", "Holzpflege & Restaurierung", "Wood care & restoration", "Entretien & restauration du bois"), url: "https://www.ceranovecento.com/linea-cura-restauro-legno", img: "/images/brands/cera-legno.png" },
          { label: L("Catalogo generale PDF", "Gesamtkatalog PDF", "General catalogue PDF", "Catalogue général PDF"), url: "https://irp.cdn-website.com/fd8afa6c/files/uploaded/cera900_catalogo_2023.pdf", img: "/images/brands/cera-catalogo.jpg" },
        ],
      },
      {
        slug: "novecento-paint",
        name: "Novecento Paint",
        logo: "/images/brands/novecento-paint.png",
        badge: "instore",
        desc: L(
          "Vernici chalk opache e smalti ad alta adesione per rinnovare mobili, cucine, piastrelle e pavimenti senza carteggiare.",
          "Matte Kreidefarben und Haftlacke zum Renovieren von Möbeln, Küchen, Fliesen und Böden ohne Abschleifen.",
          "Matte chalk paints and high-adhesion enamels to refresh furniture, kitchens, tiles and floors without sanding.",
          "Peintures mates effet craie et laques haute adhérence pour relooker meubles, cuisines, carrelages et sols sans poncer."
        ),
        keywords: "novecento paint vernice chalk mobili piastrelle pavimenti shabbystile pittura",
        internalLink: {
          productId: "novecento-paint-pavimenti",
          label: L("Novecento Paint in offerta", "Novecento Paint im Angebot", "Novecento Paint on offer", "Novecento Paint en promo"),
        },
        links: [
          { label: L("Cartella colori e linea Paint", "Farbkarte & Paint-Linie", "Colour chart & Paint range", "Nuancier & gamme Paint"), url: "https://www.novecentopaint.com/", img: "/images/novecento-paint.jpg" },
        ],
      },
      {
        slug: "eco-service",
        name: "Eco Service — Vernici e spray",
        logo: "/images/brands/ecoservice.png",
        badge: "instore",
        desc: L(
          "Bombolette spray RAL, vernici alte temperature per stufe e canne fumarie, zincanti, lubrificanti e prodotti chimici tecnici.",
          "RAL-Sprühlacke, hitzebeständige Ofenlacke, Zinksprays, Schmierstoffe und technische Sprays.",
          "RAL spray paints, high-temperature stove paints, zinc primers, lubricants and technical aerosols.",
          "Aérosols RAL, peintures haute température pour poêles, zinguants, lubrifiants et sprays techniques."
        ),
        keywords: "eco service vernici spray bombolette ral alta temperatura stufe lubrificanti",
        links: [
          { label: L("Spray tecnici e prodotti", "Technische Sprays & Produkte", "Technical sprays & products", "Sprays techniques & produits"), url: "https://www.eco-servicesrl.it/", img: "/images/brands/ecoservice-prodotti.png" },
          { label: L("Catalogo vernici PDF", "Farbkatalog PDF", "Paint catalogue PDF", "Catalogue peintures PDF"), url: "https://www.eco-servicesrl.it/wp-content/uploads/2025/06/Eco-Service_Paints-compresso.pdf", img: "/images/brands/ecoservice-catalogo.jpg" },
        ],
      },
      {
        slug: "bostik",
        name: "Bostik",
        logo: "/images/brands/bostik.png",
        badge: "instore",
        desc: L(
          "Colle e adesivi per il fai da te e il professionale: montaggio, sigillanti, siliconi e adesivi di contatto per ogni materiale.",
          "Klebstoffe für Heimwerker & Profis: Montagekleber, Dichtstoffe, Silikone und Kontaktkleber für jedes Material.",
          "DIY & professional adhesives: mounting glues, sealants, silicones and contact adhesives for every material.",
          "Colles pour bricolage et professionnels : fixation, mastics, silicones et colles de contact pour tous matériaux."
        ),
        keywords: "bostik colle adesivi sigillanti silicone montaggio edilizia fai da te",
        links: [
          { label: L("Colle e adesivi per il fai da te e il professionale", "Klebstoffe für Heimwerker & Profis", "DIY & professional adhesives", "Colles pour bricolage et professionnels"), url: "https://www.bostik.com/italy/it/" },
        ],
      },
      {
        slug: "uhu",
        name: "UHU",
        logo: "/images/brands/uhu.svg",
        badge: "instore",
        desc: L(
          "Adesivi universali e speciali per ogni materiale: dalla classica colla stick agli epossidici bicomponenti per riparazioni rapide.",
          "Universal- & Spezialklebstoffe für jedes Material: vom klassischen Klebestift bis zum Zweikomponenten-Epoxid.",
          "Universal & specialty adhesives for every material: from the classic glue stick to two-component epoxies.",
          "Colles universelles et spéciales pour tous matériaux : du stick classique aux époxydes bi-composants."
        ),
        keywords: "uhu colla adesivo universale stick epossidico riparazione",
        links: [
          { label: L("Adesivi universali e prodotti", "Universal- & Spezialklebstoffe", "Universal & specialty adhesives", "Colles universelles et spéciales"), url: "https://www.uhu.com/it-it/" },
        ],
      },
      {
        slug: "birra-ferrari",
        name: "Ferrari Group — Enologia & Birra",
        logo: "/images/brands/birra-ferrari.png",
        badge: "instore",
        desc: L(
          "Attrezzature per imbottigliamento, tappatrici, damigiane, kit per birra artigianale fatta in casa, vino e conserve.",
          "Abfülltechnik, Verkorker, Gärballons sowie Zubehör für Hausbrauen, Weinbereitung und Einkochen.",
          "Bottling equipment, cappers, demijohns and kits for homebrewing, winemaking and food preserving.",
          "Équipement d'embouteillage, capsuleuses, dames-jeannes et kits pour bière artisanale, vin et conserves."
        ),
        keywords: "ferrari birra vino enologia tappatrice imbottigliamento damigiane conserve",
        links: [
          { label: L("Catalogo enologia e homebrewing", "Katalog Wein & Hausbrauen", "Winemaking & homebrewing catalogue", "Catalogue œnologie & brassage"), url: "https://www.ferrarigroup.com/", img: "/images/brands/birra-ferrari.png" },
        ],
      },
    ],
  },

  /* ============================================================
     7. FORNITORI INGROSSO, FERRAMENTA & MANIGLIERIA
     ============================================================ */
  {
    id: "fornitori",
    shortTitle: L("Fornitori & Ferramenta", "Lieferanten & Eisenwaren", "Suppliers & Hardware", "Fournisseurs & Quincaillerie"),
    title: L(
      "Fornitori ingrosso, fissaggi e maniglieria",
      "Großhandelslieferanten, Befestigung & Beschläge",
      "Wholesale suppliers, fixings & architectural hardware",
      "Fournisseurs de gros, fixations & quincaillerie"
    ),
    intro: L(
      "Cerchi un articolo specifico? Sfoglia i cataloghi completi dei nostri grossisti e partner tecnici: inviacene il codice su WhatsApp e lo ordiniamo per te in negozio.",
      "Suchen Sie einen bestimmten Artikel? Stöbern Sie in den Katalogen unserer Großhändler — senden Sie uns die Artikelnummer per WhatsApp und wir bestellen ihn für Sie.",
      "Looking for a specific item? Browse our wholesale and technical partners' full catalogues: send us the product code on WhatsApp and we will order it for you in store.",
      "Vous cherchez un article précis ? Parcourez les catalogues de nos grossistes partenaires : envoyez-nous la référence sur WhatsApp et nous le commandons pour vous."
    ),
    brands: [
      {
        slug: "machieraldo",
        name: "Machieraldo",
        logo: "/images/brands/machieraldo.png",
        badge: "order",
        desc: L(
          "Oltre 60.000 articoli di ferramenta, utensileria, giardinaggio e casalinghi: cerca online e ordina direttamente tramite noi senza spese di spedizione.",
          "Über 60.000 Artikel für Eisenwaren, Werkzeug, Garten und Haushalt: online suchen und bequem über uns bestellen.",
          "Over 60,000 hardware, tool, garden and household items: browse online and order directly through our store.",
          "Plus de 60 000 articles de quincaillerie, outillage, jardin et maison : cherchez en ligne et commandez via notre magasin."
        ),
        keywords: "machieraldo grossista ingrosso ferramenta casalinghi catalogo generale ordine",
        links: [
          { label: L("Cerca nell'assortimento online", "Im Online-Sortiment suchen", "Search online assortment", "Chercher dans l'assortiment"), url: "http://www.machieraldo.it/Vetrina/it/assortimento/" },
          { label: L("Catalogo ferramenta 2025 PDF", "Eisenwaren-Katalog 2025 PDF", "2025 Hardware catalogue PDF", "Catalogue quincaillerie 2025 PDF"), url: "http://www.machieraldo.it/Vetrina/documenti/cataloghi/catalogo-generale-ferramenta-2025.pdf", img: "/images/brands/machieraldo-ferramenta.jpg" },
          { label: L("Catalogo casalinghi 2025 PDF", "Haushalts-Katalog 2025 PDF", "2025 Household catalogue PDF", "Catalogue maison 2025 PDF"), url: "http://www.machieraldo.it/Vetrina/documenti/cataloghi/catalogo-generale-casalinghi-2025.pdf", img: "/images/brands/machieraldo-casalinghi.jpg" },
        ],
      },
      {
        slug: "viglietta-guido",
        name: "Viglietta Guido",
        logo: "/images/brands/viglietta.webp",
        badge: "order",
        desc: L(
          "Storico distributore italiano di ferramenta, utensileria, serrature, giardinaggio ed edilizia con consegne rapide in negozio.",
          "Traditionsreicher italienischer Großhändler für Eisenwaren, Werkzeuge, Schlösser, Garten und Bau mit schneller Lieferung.",
          "Long-established Italian distributor of hardware, tools, locks, gardening and building supplies with fast store delivery.",
          "Distributeur italien historique en quincaillerie, outillage, serrures, jardin et bâtiment avec livraison rapide en magasin."
        ),
        keywords: "viglietta guido grossista ingrosso ferramenta serrature utensili catalogo",
        links: [
          { label: L("Cerca prodotti ferramenta", "Eisenwaren-Produkte suchen", "Search hardware products", "Rechercher en quincaillerie"), url: "https://vigliettaguido.com/prodotti-ferramenta" },
          { label: L("Catalogo generale", "Gesamtkatalog", "General catalogue", "Catalogue général"), url: "https://vigliettaguido.com/prodotti/Catalogo", img: "/images/brands/viglietta-catalogo.jpg" },
          { label: L("Elenco marchi trattati", "Markenübersicht", "List of brands", "Liste des marques"), url: "https://sfa.viglietta.com/vgl/vetrina/marchi.php", img: "/images/brands/viglietta-marchi.png" },
        ],
      },
      {
        slug: "friulsider",
        name: "Friulsider",
        logo: "/images/brands/friulsider.png",
        badge: "instore",
        desc: L(
          "Viteria certificata, tasselli chimici e meccanici, fissaggi per legno strutturale, cartongesso e cappotto termico.",
          "Zertifizierte Schrauben, chemische und mechanische Dübel sowie Befestigungen für Holzbau, Trockenbau und WDVS.",
          "Certified screws, chemical and mechanical anchors, structural timber fixings, drywall and facade fasteners.",
          "Visserie certifiée, chevilles chimiques et mécaniques, fixations bois de charpente, placo et isolation."
        ),
        keywords: "friulsider viti viteria tasselli fissaggi chimico legno carpenteria bulloni",
        links: [
          { label: L("Cerca viti e tasselli", "Schrauben & Dübel suchen", "Search screws & anchors", "Rechercher vis & chevilles"), url: "https://www.friulsider.com/it/prodotti.html", img: "/images/brands/friulsider-viti.png" },
          { label: L("Catalogo generale 2025 PDF", "Gesamtkatalog 2025 PDF", "2025 General catalogue PDF", "Catalogue général 2025 PDF"), url: "https://www.friulsider.com/api/repo/catalogues/69/files/Catalogo%20Prodotti%202025_sp.pdf", img: "/images/brands/friulsider-catalogo.jpg" },
        ],
      },
      {
        slug: "linea-cali",
        name: "Linea Calì",
        logo: "/images/brands/lineacali.jpg",
        badge: "order",
        desc: L(
          "Maniglie per porte e finestre di design 100% Made in Italy in ottone, finiture moderne e classiche, maniglioni e coordinati.",
          "Design-Tür- und Fenstergriffe 100 % Made in Italy aus Messing in modernen und klassischen Oberflächen.",
          "100% Made-in-Italy designer brass door and window handles in modern and classic finishes, pull handles and accessories.",
          "Poignées de portes et fenêtres design 100 % Made in Italy en laiton, finitions modernes et classiques."
        ),
        keywords: "linea cali calì maniglie porte finestre ottone design pomoli",
        links: [
          { label: L("Maniglie di design", "Design-Türgriffe entdecken", "Discover designer handles", "Découvrir les poignées design"), url: "https://www.lineacali.it/", img: "/images/brands/lineacali-maniglia.png" },
          { label: L("Catalogo collezioni", "Kollektionskatalog", "Collections catalogue", "Catalogue collections"), url: "https://www.lineacali.it/maniglie/", img: "/images/brands/lineacali-maniglie.jpg" },
        ],
      },
      {
        slug: "cottali",
        name: "Cottali",
        logo: "/images/brands/cottali.jpg",
        badge: "order",
        desc: L(
          "Maniglie e accessori per porte e mobili: soluzioni classiche e moderne ordinabili con consegna in negozio.",
          "Türgriffe & Möbelzubehör: klassische und moderne Lösungen auf Bestellung mit Lieferung ins Geschäft.",
          "Door & furniture handles and accessories: classic and modern solutions available to order.",
          "Poignées de portes et de meubles : solutions classiques et modernes disponibles sur commande."
        ),
        keywords: "cottali maniglie porte mobili accessori pomelli maniglioni",
        links: [
          { label: L("Maniglie e accessori per porte e mobili", "Türgriffe & Möbelzubehör", "Door & furniture handles and accessories", "Poignées de portes et de meubles"), url: "http://www.cottali.it/ita/Maniglie/" },
        ],
      },
      {
        slug: "galbusera",
        name: "Galbusera",
        logo: "/images/brands/galbusera.jpg",
        badge: "order",
        desc: L(
          "Ferramenta artistica in ferro battuto: cerniere, catenacci e accessori per serramenti realizzati artigianalmente.",
          "Künstlerisches Schmiedeeisen: Scharniere, Riegel und Beschläge für Fenster und Türen in Handarbeit.",
          "Artistic wrought-iron hardware: handcrafted hinges, bolts and accessories for doors and windows.",
          "Quincaillerie artistique en fer forgé : charnières, verrous et accessoires artisanaux pour menuiseries."
        ),
        keywords: "galbusera ferro battuto ferramenta artistica cerniere catenacci serramenti",
        links: [
          { label: L("Ferramenta artistica in ferro battuto", "Künstlerisches Schmiedeeisen", "Artistic wrought-iron hardware", "Quincaillerie artistique en fer forgé"), url: "https://www.galbuseragg.it/" },
        ],
      },
      {
        slug: "fissore-domenico",
        name: "Fissore Domenico",
        logo: "/images/brands/fissore.jpg",
        badge: "order",
        desc: L(
          "Grossista di ferramenta, edilizia e giardinaggio: vasto assortimento ordinabile con consegna in negozio.",
          "Großhändler für Eisenwaren, Bau & Garten: großes Sortiment auf Bestellung mit Lieferung ins Geschäft.",
          "Hardware, building & garden wholesaler: wide assortment available to order with store delivery.",
          "Grossiste quincaillerie, bâtiment & jardin : large assortiment disponible sur commande."
        ),
        keywords: "fissore grossista ingrosso ferramenta edilizia giardinaggio ordinazione",
        links: [
          { label: L("Ferramenta, edilizia e giardinaggio all'ingrosso", "Großhandel Eisenwaren, Bau & Garten", "Hardware, building & garden wholesale", "Gros quincaillerie, bâtiment & jardin"), url: "https://www.fissoredomenico.it/" },
        ],
      },
      {
        slug: "vuemme",
        name: "Vuemme",
        logo: "/images/brands/vuemme.svg",
        badge: "order",
        secondary: true,
        desc: L(
          "Articoli tecnici e ferramenta specializzata ordinabili tramite il nostro canale fornitori: chiedi disponibilità in negozio.",
          "Technische Artikel und Spezial-Eisenwaren über unsere Lieferanten bestellbar — Verfügbarkeit im Geschäft erfragen.",
          "Technical items and specialist hardware available to order through our supplier channel: ask in store.",
          "Articles techniques et quincaillerie spécialisée sur commande via nos fournisseurs : demandez en magasin."
        ),
        keywords: "vuemme ferramenta articoli tecnici ordinazione",
        links: [],
      },
      {
        slug: "malfatti-tacchini",
        name: "Malfatti & Tacchini",
        logo: "/images/brands/malfatti.jpg",
        badge: "order",
        desc: L(
          "Gruppo specializzato in sicurezza sul lavoro e ferramenta professionale con catalogo online consultabile e ordinabile da noi.",
          "Spezialist für Arbeitssicherheit und professionelle Eisenwaren mit Online-Katalog — Bestellung über uns.",
          "Group specialised in work safety and professional hardware with an online catalogue you can order through us.",
          "Groupe spécialisé en sécurité au travail et quincaillerie professionnelle avec catalogue en ligne commandable via nous."
        ),
        keywords: "malfatti tacchini sicurezza dpi antinfortunistica ferramenta catalogo",
        links: [
          { label: L("Catalogo online sicurezza e ferramenta", "Online-Katalog Sicherheit & Eisenwaren", "Security & hardware online catalogue", "Catalogue en ligne sécurité & quincaillerie"), url: "https://www.malfattitacchinigroup.it/" },
        ],
      },
      {
        slug: "vigor",
        name: "Vigor",
        logo: "/images/brands/vigor.svg",
        badge: "order",
        desc: L(
          "Vasta gamma di articoli per ferramenta, giardino ed edilizia del gruppo Viglietta Matteo: sfoglia il catalogo e ordina in negozio.",
          "Große Auswahl an Eisenwaren, Garten- und Bauartikeln der Viglietta-Matteo-Gruppe: Katalog durchstöbern und im Laden bestellen.",
          "Wide range of hardware, garden and building items from the Viglietta Matteo group: browse the catalogue and order in store.",
          "Large gamme d'articles de quincaillerie, jardin et bâtiment du groupe Viglietta Matteo : parcourez le catalogue et commandez en magasin."
        ),
        keywords: "vigor ferramenta utensili giardino edilizia viglietta catalogo ordinazione",
        links: [
          { label: L("Catalogo prodotti Vigor", "Vigor Produktkatalog", "Vigor product catalogue", "Catalogue produits Vigor"), url: "https://www.vigoritalia.it/prodotti.php?m=prodotti" },
        ],
      },
    ],
  },
];

/** Lista piatta di tutti i marchi con riferimento alla categoria */
export const ALL_BRANDS = CAT_GROUPS.flatMap((g) =>
  g.brands.map((b) => ({ ...b, groupId: g.id, groupTitle: g.title }))
);

/** I 6 Top Brand che hanno una pagina SEO dedicata /marchi/<slug>/ */
export const FEATURED_BRANDS = ALL_BRANDS.filter(
  (b): b is (typeof ALL_BRANDS)[number] & { deep: BrandDeepContent } => Boolean(b.deep)
);

/** FAQ SEO per la pagina /cataloghi (usate sia in pagina sia in JSON-LD FAQPage) */
export const CATALOG_FAQS: { q: LocalizedText; a: LocalizedText }[] = [
  {
    q: L(
      "Posso ordinare un prodotto visto nei cataloghi Machieraldo, Viglietta o degli altri fornitori?",
      "Kann ich ein Produkt aus den Katalogen von Machieraldo, Viglietta oder anderen Lieferanten bestellen?",
      "Can I order a product I saw in the Machieraldo, Viglietta or other supplier catalogues?",
      "Puis-je commander un article vu dans les catalogues Machieraldo, Viglietta ou d'autres fournisseurs ?"
    ),
    a: L(
      "Sì: inviaci su WhatsApp o via email il codice articolo (o uno screenshot) del catalogo. Verifichiamo subito prezzo e tempi di arrivo e lo ordiniamo per il ritiro in negozio a Domodossola, senza spese di spedizione.",
      "Ja: Senden Sie uns einfach die Artikelnummer (oder einen Screenshot) per WhatsApp oder E-Mail. Wir prüfen sofort Preis und Lieferzeit und bestellen den Artikel zur Abholung in Domodossola.",
      "Yes: send us the item code (or a screenshot) via WhatsApp or email. We will quickly confirm price and lead time and order it for in-store pickup in Domodossola with no shipping fees.",
      "Oui : envoyez-nous la référence (ou une capture d'écran) sur WhatsApp ou par e-mail. Nous vérifions prix et délai et le commandons pour un retrait en magasin à Domodossola."
    ),
  },
  {
    q: L(
      "Fate preventivi e pratiche per il Conto Termico sulle stufe La Nordica e Rizzoli?",
      "Erstellen Sie Angebote und Anträge für den Conto Termico bei La Nordica und Rizzoli Öfen?",
      "Do you provide quotes and Conto Termico support for La Nordica and Rizzoli stoves?",
      "Proposez-vous des devis et l'accompagnement Conto Termico pour les poêles La Nordica et Rizzoli ?"
    ),
    a: L(
      "Sì, seguiamo l'intero percorso: scelta della stufa o cucina a legna/pellet, sopralluogo tecnico in Ossola, installazione e collaudo certificati e supporto per la pratica dell'incentivo Conto Termico.",
      "Ja, wir begleiten den gesamten Ablauf: Auswahl des Holz- oder Pelletofens, Besichtigung im Ossolatal, zertifizierte Montage und Abnahme sowie Unterstützung beim Conto-Termico-Antrag.",
      "Yes, we handle the entire process: choosing the right wood or pellet stove/cooker, on-site survey in Ossola, certified installation and commissioning, and guidance for the Conto Termico incentive.",
      "Oui, nous gérons tout de A à Z : choix du poêle ou de la cuisinière, visite technique en Ossola, installation certifiée et accompagnement pour l'aide Conto Termico."
    ),
  },
  {
    q: L(
      "I clienti residenti in Svizzera possono usufruire del Tax-Free?",
      "Können Kunden mit Wohnsitz in der Schweiz Tax-Free einkaufen?",
      "Can customers living in Switzerland use Tax-Free shopping?",
      "Les clients résidant en Suisse peuvent-ils bénéficier du Tax-Free ?"
    ),
    a: L(
      "Certamente: per tutti i residenti in Svizzera offriamo la fatturazione Tax-Free con immediato sconto dell'IVA su stufe, elettroutensili, elettrodomestici, robot tagliaerba e articoli per la casa.",
      "Selbstverständlich: Für alle Kunden mit Wohnsitz in der Schweiz bieten wir Tax-Free-Abrechnung mit sofortigem MwSt.-Abzug auf Öfen, Werkzeuge, Haushaltsgeräte, Mähroboter und Haushaltswaren.",
      "Yes: for all Swiss residents we offer Tax-Free invoicing with immediate VAT deduction on stoves, power tools, appliances, robotic mowers and homeware.",
      "Bien sûr : pour tous les résidents suisses, nous proposons la facturation Tax-Free avec déduction immédiate de la TVA sur poêles, outillage, électroménager, robots tondeuses et articles ménagers."
    ),
  },
];

/** Testi UI localizzati per Hub Cataloghi e Pagine Top Brand */
export const CATALOG_UI = {
  badges: {
    official: L("Rivenditore ufficiale", "Offizieller Händler", "Official dealer", "Revendeur officiel"),
    instore: L("In negozio", "Im Laden", "In store", "En magasin"),
    order: L("Su ordinazione", "Auf Bestellung", "To order", "Sur commande"),
  },
  hub: {
    eyebrow: L("Marchi & Cataloghi", "Marken & Kataloge", "Brands & Catalogues", "Marques & Catalogues"),
    title: L("I nostri marchi e cataloghi", "Unsere Marken und Kataloge", "Our brands and catalogues", "Nos marques et catalogues"),
    lead: L(
      "Oltre 30 marchi selezionati tra stufe, elettroutensili, elettrodomestici, cucina e ferramenta. Cerca un marchio, sfoglia i cataloghi ufficiali o scrivici per ordinare qualsiasi codice.",
      "Über 30 ausgewählte Marken für Öfen, Elektrowerkzeuge, Haushaltsgeräte, Küche und Eisenwaren. Marke suchen, offizielle Kataloge entdecken oder direkt bestellen.",
      "Over 30 selected brands across stoves, power tools, appliances, cookware and hardware. Search a brand, browse official catalogues or message us to order any item.",
      "Plus de 30 marques sélectionnées en poêles, outillage, électroménager, cuisine et quincaillerie. Cherchez une marque, feuilletez les catalogues officiels ou commandez sur demande."
    ),
    searchPlaceholder: L(
      "Cerca marchio o prodotto (es. Makita, stufe, pentole…)",
      "Marke oder Produkt suchen (z. B. Makita, Öfen, Töpfe…)",
      "Search brand or product (e.g. Makita, stoves, pans…)",
      "Chercher marque ou produit (ex. Makita, poêles, poêles à frire…)"
    ),
    allFilter: L("Tutti", "Alle", "All", "Tous"),
    spotlightEyebrow: L("Approfondimenti", "Schwerpunkte", "Featured brands", "Marques phares"),
    spotlightTitle: L("I nostri marchi di punta", "Unsere Top-Marken", "Our flagship brands", "Nos marques phares"),
    spotlightCta: L("Scheda marchio", "Markenprofil", "Brand guide", "Fiche marque"),
    brandPageLink: L("Scopri di più", "Mehr erfahren", "Learn more", "En savoir plus"),
    noResultsTitle: L("Nessun marchio trovato per questa ricerca", "Keine Marke für diese Suche gefunden", "No brand found for this search", "Aucune marque trouvée pour cette recherche"),
    noResultsText: L(
      "In negozio trattiamo e ordiniamo decine di altri marchi: scrivici su WhatsApp cosa stai cercando.",
      "Im Geschäft führen und bestellen wir Dutzende weitere Marken: Schreiben Sie uns einfach auf WhatsApp.",
      "We stock and order dozens of other brands in store: message us on WhatsApp with what you need.",
      "En magasin nous vendons et commandons des dizaines d'autres marques : écrivez-nous sur WhatsApp."
    ),
    resetFilter: L("Mostra tutti i marchi", "Alle Marken anzeigen", "Show all brands", "Afficher toutes les marques"),
    faqEyebrow: L("Domande frequenti", "Häufige Fragen", "FAQ", "Questions fréquentes"),
    faqTitle: L("Ordini da catalogo, Conto Termico e Tax-Free", "Katalogbestellung, Conto Termico & Tax-Free", "Catalogue orders, Conto Termico & Tax-Free", "Commandes sur catalogue, Conto Termico & Tax-Free"),
    ctaTitle: L("Non trovi il modello o il codice che cerchi?", "Gesuchtes Modell oder Artikelnummer nicht dabei?", "Can't find the exact model or code?", "Vous ne trouvez pas le modèle recherché ?"),
    ctaLead: L(
      "Inviaci una foto o il codice dal catalogo su WhatsApp: controlliamo subito disponibilità e prezzo in negozio a Domodossola.",
      "Senden Sie uns ein Foto oder die Artikelnummer per WhatsApp: Wir prüfen sofort Verfügbarkeit und Preis in Domodossola.",
      "Send us a photo or catalogue code on WhatsApp: we will check availability and store price in Domodossola right away.",
      "Envoyez-nous une photo ou la référence sur WhatsApp : nous vérifions immédiatement disponibilité et prix à Domodossola."
    ),
    ctaWa: L("Chiedi su WhatsApp", "Auf WhatsApp anfragen", "Ask on WhatsApp", "Demander sur WhatsApp"),
    ctaContact: L("Contatti & Orari", "Kontakt & Zeiten", "Contact & Hours", "Contact & Horaires"),
    waGenericMsg: L(
      "Ciao Ferramenta Mosoni, vorrei informazioni su un prodotto visto nei vostri cataloghi.",
      "Hallo Ferramenta Mosoni, ich hätte gerne Infos zu einem Produkt aus Ihren Katalogen.",
      "Hello Ferramenta Mosoni, I would like information about a product from your catalogues.",
      "Bonjour Ferramenta Mosoni, je souhaiterais des informations sur un produit vu dans vos catalogues."
    ),
  },
  brandPage: {
    backToCatalogs: L("Tutti i marchi e cataloghi", "Alle Marken & Kataloge", "All brands & catalogues", "Toutes les marques & catalogues"),
    whyTitle: L("Perché sceglierlo da Ferramenta Mosoni", "Warum bei Ferramenta Mosoni kaufen", "Why buy from Ferramenta Mosoni", "Pourquoi l'acheter chez Ferramenta Mosoni"),
    catalogsTitle: L("Cataloghi e linee prodotto", "Kataloge & Produktlinien", "Catalogues & product lines", "Catalogues & gammes"),
    inStoreOffersTitle: L("Modelli subito in offerta in negozio", "Aktuelle Angebotsmodelle im Laden", "Models currently on offer in store", "Modèles en promotion en magasin"),
    otherBrandsTitle: L("Esplora gli altri marchi principali", "Weitere Top-Marken entdecken", "Explore other flagship brands", "Découvrir nos autres marques phares"),
    askWa: L("Chiedi info su WhatsApp", "Per WhatsApp anfragen", "Ask on WhatsApp", "Demander sur WhatsApp"),
    requestQuote: L("Richiedi preventivo", "Angebot anfragen", "Request a quote", "Demander un devis"),
    waBrandMsg: L(
      "Ciao Ferramenta Mosoni, vorrei informazioni sui prodotti {brand}.",
      "Hallo Ferramenta Mosoni, ich interessiere mich für Produkte von {brand}.",
      "Hello Ferramenta Mosoni, I would like information about {brand} products.",
      "Bonjour Ferramenta Mosoni, je souhaiterais des renseignements sur les produits {brand}."
    ),
    ctaTitle: L(
      "Hai domande su {brand} o cerchi un modello specifico?",
      "Fragen zu {brand} oder ein bestimmtes Modell gesucht?",
      "Questions about {brand} or looking for a specific model?",
      "Des questions sur {brand} ou un modèle précis ?"
    ),
    ctaLead: L(
      "Scrivici su WhatsApp o passa in Via Romita 20 a Domodossola: verifichiamo subito disponibilità, prezzi e tempi di consegna.",
      "Schreiben Sie uns per WhatsApp oder besuchen Sie uns in der Via Romita 20 in Domodossola: Wir prüfen sofort Verfügbarkeit, Preise und Lieferzeiten.",
      "Message us on WhatsApp or visit us in Via Romita 20, Domodossola: we will check stock, prices and delivery times right away.",
      "Écrivez-nous sur WhatsApp ou passez Via Romita 20 à Domodossola : nous vérifions immédiatement disponibilité, prix et délais."
    ),
  },
};

/** Avviso + Articolo editoriale sulla distribuzione Le Creuset (4 lingue) */
export const LE_CREUSET_ARTICLE = {
  banner: {
    title: L(
      "Cerchi Le Creuset? Non siamo più rivenditori",
      "Suchen Sie Le Creuset? Wir sind kein Händler mehr",
      "Looking for Le Creuset? We are no longer a dealer",
      "Vous cherchez Le Creuset ? Nous ne sommes plus revendeur"
    ),
    text: L(
      "Le Creuset ha scelto di concentrare le vendite su boutique monomarca e canali diretti, interrompendo la fornitura a molti negozi locali.",
      "Le Creuset konzentriert den Vertrieb zunehmend auf eigene Boutiquen und Direktverkauf und beliefert viele lokale Fachgeschäfte nicht mehr.",
      "Le Creuset has shifted its distribution toward monobrand boutiques and direct sales, discontinuing supply to many local independent retailers.",
      "Le Creuset a recentré sa distribution sur ses boutiques monomarques et la vente directe, mettant fin à l'approvisionnement de nombreux commerces locaux."
    ),
    cta: L(
      "Leggi perché e scopri le alternative",
      "Warum — und unsere Alternativen",
      "Read why & see alternatives",
      "Lire pourquoi & voir nos alternatives"
    ),
  },
  seoTitle: L(
    "Perché i negozi locali non vendono più Le Creuset — Ferramenta Mosoni Domodossola",
    "Warum lokale Fachgeschäfte kein Le Creuset mehr führen — Ferramenta Mosoni",
    "Why local independent shops no longer sell Le Creuset — Ferramenta Mosoni",
    "Pourquoi les commerces locaux ne vendent plus Le Creuset — Ferramenta Mosoni"
  ),
  seoDesc: L(
    "Ferramenta Mosoni non è più rivenditore Le Creuset: ecco come il marchio francese ha cambiato distribuzione puntando su vendita diretta, boutique e outlet, e quali alternative trovi in negozio a Domodossola.",
    "Ferramenta Mosoni ist kein Le-Creuset-Händler mehr: Wie die französische Marke auf Direktvertrieb, eigene Boutiquen und Outlets setzt — und welche Alternativen Sie in Domodossola finden.",
    "Ferramenta Mosoni is no longer a Le Creuset dealer: how the French brand shifted toward direct-to-consumer sales, flagship boutiques and outlets, and the cookware alternatives available in Domodossola.",
    "Ferramenta Mosoni n'est plus revendeur Le Creuset : comment la marque a recentré sa distribution sur la vente directe, les boutiques et outlets, et les alternatives en magasin à Domodossola."
  ),
  eyebrow: L("Aggiornamento distribuzione · Cucina", "Vertriebs-Info · Küche", "Retail update · Cookware", "Information distribution · Cuisine"),
  headline: L(
    "Perché non siamo più rivenditori Le Creuset",
    "Warum wir kein Le-Creuset-Händler mehr sind",
    "Why we are no longer a Le Creuset dealer",
    "Pourquoi nous ne sommes plus revendeur Le Creuset"
  ),
  lead: L(
    "Molti clienti ci chiedono ancora le celebri cocotte in ghisa smaltata Le Creuset. Vogliamo spiegare con trasparenza cosa è cambiato nel mercato e perché oggi questo marchio è sempre più difficile da trovare nei negozi indipendenti di provincia.",
    "Viele Kunden fragen noch nach den bekannten Gusseisen-Cocottes von Le Creuset. Wir möchten transparent erklären, was sich geändert hat und warum die Marke in lokalen Fachgeschäften kaum noch erhältlich ist.",
    "Many customers still ask us for Le Creuset's iconic enamelled cast-iron cocottes. We want to explain transparently what changed in the brand's retail model and why it is increasingly absent from independent local stores.",
    "De nombreux clients nous demandent encore les célèbres cocottes en fonte Le Creuset. Voici en toute transparence ce qui a changé et pourquoi la marque se fait rare dans les commerces indépendants."
  ),
  sections: [
    {
      heading: L(
        "La svolta verso boutique monomarca, outlet e vendita diretta online",
        "Der Fokus auf eigene Boutiquen, Outlets und Direktvertrieb",
        "The shift toward flagship boutiques, outlets and direct e-commerce",
        "Le virage vers les boutiques monomarques, outlets et la vente directe"
      ),
      paragraphs: [
        L(
          "Negli ultimi anni Le Creuset — storica fonderia francese nata nel 1925 — ha riorganizzato profondamente la propria rete commerciale in Europa e a livello internazionale, privilegiando i canali a controllo diretto: il proprio e-commerce ufficiale, un numero ristretto di boutique monomarca nei grandi centri urbani e i punti vendita nei villaggi outlet.",
          "In den letzten Jahren hat Le Creuset — die 1925 gegründete französische Traditionsgießerei — ihr Vertriebsnetz in Europa und weltweit stark neu ausgerichtet und setzt vor allem auf eigene Kanäle: den offiziellen Online-Shop, ausgewählte Flagship-Boutiquen in Großstädten und Outlet-Center.",
          "In recent years Le Creuset — the historic French foundry founded in 1925 — has reshaped its European and global distribution network to focus on directly controlled channels: its official e-commerce store, a select number of monobrand boutiques in major cities, and designer outlet villages.",
          "Ces dernières années, Le Creuset — fonderie française historique fondée en 1925 — a profondément réorganisé sa distribution en Europe et dans le monde en privilégiant ses canaux directs : boutique en ligne officielle, quelques boutiques monomarques en grande ville et villages outlets."
        ),
        L(
          "Come riportato dalla stampa di settore retail, questa strategia di distribuzione selettiva consente al marchio di gestire direttamente assortimenti, edizioni limitate, prezzi e margini, riducendo progressivamente la collaborazione con i rivenditori indipendenti e i negozi storici di prossimità.",
          "Wie die internationale Fachpresse berichtet, ermöglicht diese selektive Vertriebsstrategie der Marke die volle Kontrolle über Sortiment, Sondereditionen, Preise und Margen — zulasten traditioneller, unabhängiger Fachhändler vor Ort.",
          "As widely covered in retail industry press, this direct-to-consumer and selective distribution strategy lets the brand control pricing, limited-edition colours and margins directly — while gradually phasing out supply to independent local cookware and hardware stores.",
          "Comme le souligne la presse spécialisée, cette stratégie de distribution sélective permet à la marque de contrôler directement prix, éditions limitées et marges, en réduisant progressivement son réseau de revendeurs indépendants de proximité."
        ),
      ],
    },
    {
      heading: L(
        "Cosa cambia per chi cerca Le Creuset in Ossola e Svizzera",
        "Was das für Kunden im Ossolatal und der Schweiz bedeutet",
        "What this means for customers in Ossola and Switzerland",
        "Ce que cela change pour nos clients en Ossola et en Suisse"
      ),
      paragraphs: [
        L(
          "Non è stata una nostra rinuncia al prodotto, ma una scelta aziendale del produttore che ha chiuso la fornitura verso la maggior parte dei piccoli rivenditori locali. Chi desidera specificamente un articolo Le Creuset oggi può acquistarlo sul sito ufficiale del marchio oppure nelle boutique e nei centri outlet dedicati.",
          "Es war keine Entscheidung gegen das Produkt, sondern eine Vertriebsentscheidung des Herstellers gegenüber vielen kleineren Fachhändlern. Wer gezielt Le Creuset sucht, findet das Sortiment heute direkt im offiziellen Online-Shop oder in den jeweiligen Boutiquen und Outlets.",
          "This was not a decision on our part to drop the brand, but a distribution policy change by the manufacturer affecting independent local shops. Customers specifically looking for Le Creuset can now purchase directly from the brand's official online store or monobrand boutiques and outlets.",
          "Il ne s'agit pas d'un choix de notre part, mais d'une orientation commerciale du fabricant vis-à-vis de la majorité des détaillants locaux. Les articles Le Creuset restent disponibles sur le site officiel de la marque ou dans ses boutiques et outlets."
        ),
      ],
    },
    {
      heading: L(
        "Le alternative di qualità che continuiamo a garantire in negozio",
        "Hochwertige Alternativen in unserem Geschäft in Domodossola",
        "Quality alternatives we continue to stock and support in store",
        "Les alternatives de qualité que nous continuons à proposer en magasin"
      ),
      paragraphs: [
        L(
          "Da Ferramenta Mosoni continuiamo a puntare sui grandi marchi che credono nel rapporto diretto con il negozio specializzato, nella consulenza al banco e nella disponibilità reale di ricambi: pentole in acciaio inox e a pressione Lagostina, pentole e utensili professionali Pentole Agnelli, caffettiere Bialetti, coltelleria Victorinox e forni per pizza Fontana Forni e Ooni.",
          "Bei Ferramenta Mosoni setzen wir weiterhin auf starke Marken, die den Fachhandel, persönliche Beratung und echte Ersatzteilverfügbarkeit schätzen: Lagostina Edelstahl- und Schnellkochtöpfe, Agnelli Profi-Töpfe und -Utensilien, Bialetti Moka, Victorinox Messer sowie Fontana Forni und Ooni Pizzaöfen.",
          "At Ferramenta Mosoni we continue to partner with respected brands that value specialist local retail, in-person advice and genuine spare parts: Lagostina stainless steel and pressure cookware, Pentole Agnelli professional pots & utensils, Bialetti coffee makers, Victorinox cutlery, and Fontana Forni & Ooni pizza ovens.",
          "Chez Ferramenta Mosoni, nous privilégions les grandes marques qui soutiennent le commerce spécialisé, le conseil personnalisé et les pièces détachées : batteries inox et autocuiseurs Lagostina, casseroles et ustensiles professionnels Pentole Agnelli, cafetières Bialetti, couteaux Victorinox et fours Fontana Forni et Ooni."
        ),
      ],
    },
  ],
  alternativesTitle: L(
    "Scopri i marchi cucina disponibili in negozio",
    "Küchenmarken in unserem Geschäft entdecken",
    "Explore cookware brands available in store",
    "Découvrir nos marques cuisine en magasin"
  ),
  backToCatalogs: L(
    "Torna a tutti i marchi e cataloghi",
    "Zurück zu allen Marken & Katalogen",
    "Back to all brands & catalogues",
    "Retour à toutes les marques & catalogues"
  ),
  askAdvice: L(
    "Chiedi un consiglio in negozio o su WhatsApp",
    "Beratung im Laden oder per WhatsApp",
    "Ask for advice in store or on WhatsApp",
    "Demander conseil en magasin ou sur WhatsApp"
  ),
};

/** Loghi dei marchi trattati — usati nella strip scorrevole della home */
export const BRAND_STRIP: { name: string; logo: string }[] = [
  { name: "La Nordica", logo: "/images/brands/nordica.png" },
  { name: "Rizzoli Cucine", logo: "/images/brands/rizzoli.jpg" },
  { name: "Salzburg Pellets", logo: "/images/brands/salzburgpellets.png" },
  { name: "Fontana Forni", logo: "/images/brands/fontana.svg" },
  { name: "Victorinox", logo: "/images/brands/victorinox.svg" },
  { name: "Ooni", logo: "/images/brands/ooni.png" },
  { name: "Electrolux", logo: "/images/brands/electrolux.png" },
  { name: "AEG", logo: "/images/brands/aeg.png" },
  { name: "La Germania", logo: "/images/brands/lagermania.svg" },
  { name: "Candy", logo: "/images/brands/candy.svg" },
  { name: "Bialetti", logo: "/images/brands/bialetti.png" },
  { name: "Pentole Agnelli", logo: "/images/brands/agnelli.png" },
  { name: "Lagostina", logo: "/images/brands/lagostina.png" },
  { name: "Makita", logo: "/images/brands/makita.png" },
  { name: "Ryobi", logo: "/images/brands/ryobi.jpg" },
  { name: "Bosch", logo: "/images/brands/bosch-diy.png" },
  { name: "Usag", logo: "/images/brands/usag.svg" },
  { name: "Stanley", logo: "/images/brands/stanley.svg" },
  { name: "Ambrogio Robot", logo: "/images/brands/ambrogio.png" },
  { name: "Kärcher", logo: "/images/brands/kaercher.svg" },
  { name: "Machieraldo", logo: "/images/brands/machieraldo.png" },
  { name: "Viglietta Guido", logo: "/images/brands/viglietta.webp" },
  { name: "Fissore Domenico", logo: "/images/brands/fissore.jpg" },
  { name: "Vigor", logo: "/images/brands/vigor.svg" },
  { name: "Malfatti & Tacchini", logo: "/images/brands/malfatti.jpg" },
  { name: "Friulsider", logo: "/images/brands/friulsider.png" },
  { name: "Cera Novecento", logo: "/images/brands/cera-novecento.png" },
  { name: "Linea Calì", logo: "/images/brands/lineacali.jpg" },
  { name: "Cottali", logo: "/images/brands/cottali.jpg" },
  { name: "Galbusera", logo: "/images/brands/galbusera.jpg" },
  { name: "Bostik", logo: "/images/brands/bostik.png" },
  { name: "UHU", logo: "/images/brands/uhu.svg" },
  { name: "Eco Service", logo: "/images/brands/ecoservice.png" },
  { name: "De Marinis", logo: "/images/brands/demarinis.png" },
  { name: "Delta Plus", logo: "/images/brands/deltaplus.svg" },
  { name: "Novecento Paint", logo: "/images/brands/novecento-paint.png" },
  { name: "Birra Ferrari", logo: "/images/brands/birra-ferrari.png" },
];
