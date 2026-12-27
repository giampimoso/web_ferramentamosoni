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
  /** FAQ SEO chiuse di default a fisarmonica (con schema FAQPage) */
  faqs?: { q: LocalizedText; a: LocalizedText }[];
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
  {
    id: "stufe",
    shortTitle: L("Stufe", "Öfen", "Stoves", "Poêles"),
    title: L("Stufe e riscaldamento", "Öfen und Heizung", "Stoves & heating", "Poêles et chauffage"),
    intro: L("", "", "", ""),
    banner: {
      label: L(
        "Scopri il Conto Termico",
        "Conto Termico entdecken",
        "Discover Conto Termico",
        "Découvrir le Conto Termico"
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
            "La Nordica Extraflame a Domodossola | Rivenditore e installazione | Ferramenta Mosoni",
            "La Nordica Extraflame in Domodossola | Fachhändler & Installation | Ferramenta Mosoni",
            "La Nordica Extraflame in Domodossola | Dealer & Installation | Ferramenta Mosoni",
            "La Nordica Extraflame à Domodossola | Revendeur et installation | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Rivenditore ufficiale La Nordica Extraflame a Domodossola (VB): stufe a pellet e legna, termostufe, cucine economiche a legna, termocucine, installazione certificata in Ossola e Conto Termico.",
            "Offizieller Händler für La Nordica Extraflame in Domodossola (VB): Pellet- und Holzöfen, wasserführende Öfen, Holzherde, zertifizierte Installation im Ossolatal und Conto Termico.",
            "Official La Nordica Extraflame dealer in Domodossola (VB): pellet and wood stoves, hydro stoves, wood cookers, thermo-cookers, certified installation across Ossola and Conto Termico.",
            "Revendeur officiel La Nordica Extraflame à Domodossola (VB) : poêles à granulés et à bois, thermopoêles, cuisinières à bois, thermocuisinières et installation certifiée en Ossola."
          ),
          headline: L(
            "La Nordica Extraflame a Domodossola",
            "La Nordica Extraflame in Domodossola",
            "La Nordica Extraflame in Domodossola",
            "La Nordica Extraflame à Domodossola"
          ),
          subheadline: L(
            "Stufe a pellet e legna, termostufe, cucine economiche a legna, termocucine e camini Made in Italy: sfoglia le linee ufficiali e passa in negozio a Domodossola.",
            "Pellet- und Holzöfen, wasserführende Öfen, Holzherde, Zentralheizungsherde und Kamine Made in Italy: Entdecken Sie die offiziellen Linien und besuchen Sie uns in Domodossola.",
            "Made-in-Italy pellet and wood stoves, hydro stoves, wood cookers, thermo-cookers and fireplaces: browse the official ranges and visit us in Domodossola.",
            "Poêles à granulés et à bois, thermopoêles, cuisinières à bois, thermocuisinières et cheminées Made in Italy : explorez les gammes et passez en magasin à Domodossola."
          ),
          paragraphs: [
            L(
              "Da Ferramenta Mosoni trovi tutta la gamma La Nordica · Extraflame: dalle stufe a pellet ventilate e canalizzate alle termostufe idro, fino alle classiche stufe in ghisa, cucine economiche a legna e termocucine. In Via Romita 20 valutiamo insieme dimensioni delle stanze, potenza termica e finiture per scegliere il modello più adatto alla tua casa.",
              "Bei Ferramenta Mosoni finden Sie das gesamte Sortiment von La Nordica · Extraflame, von modernen Pelletöfen und wasserführenden Thermöfen bis zu klassischen Holzöfen, Holzherden und Zentralheizungsherden. In der Via Romita 20 stimmen wir Leistung, Maße und Ausführung gemeinsam auf Ihr Haus ab.",
              "At Ferramenta Mosoni you will find the full La Nordica · Extraflame range, from ventilated and ducted pellet stoves to hydro stoves, classic cast-iron wood stoves, wood cookers and thermo-cookers. In Via Romita 20 we match room size, output and finishes to your home.",
              "Chez Ferramenta Mosoni, découvrez toute la gamme La Nordica · Extraflame : poêles à granulés ventilés ou canalisables, thermopoêles hydro, poêles en fonte, cuisinières à bois et thermocuisinières. Via Romita 20, nous définissons ensemble puissance, dimensions et finitions."
            ),
          ],
          highlights: [
            L("Sopralluogo, canna fumaria e installazione certificata in Ossola", "Besichtigung, Schornstein und zertifizierte Montage im Ossolatal", "Site survey, flue system and certified installation in Ossola", "Visite technique, conduit et pose certifiée en Ossola"),
            L("Prima accensione, collaudo e ricambi originali", "Erstinbetriebnahme, Abnahme und Original-Ersatzteile", "Commissioning, handover and genuine spare parts", "Mise en service, conformité et pièces d'origine"),
            L("Supporto per l'incentivo Conto Termico", "Unterstützung beim Conto-Termico-Bonus", "Support for Conto Termico incentives", "Accompagnement pour la prime Conto Termico"),
            L("Tax-Free immediato con STAMP per la Svizzera", "Sofortiges Tax-Free mit STAMP für die Schweiz", "Immediate Tax-Free with STAMP for Switzerland", "Tax-Free immédiat avec STAMP pour la Suisse"),
          ],
          relatedRoute: {
            route: "installazioni",
            label: L("Guarda le nostre installazioni reali", "Unsere realisierten Installationen ansehen", "View our real installations", "Voir nos installations réalisées"),
          },
          contoTermico: true,
          faqs: [
            {
              q: L(
                "Che differenza c'è tra stufa, termostufa, cucina economica a legna e termocucina?",
                "Was ist der Unterschied zwischen Ofen, wasserführendem Ofen, Holzherd und Zentralheizungsherd?",
                "What is the difference between a stove, hydro stove, wood cooker and thermo-cooker?",
                "Quelle est la différence entre poêle, thermopoêle, cuisinière à bois et thermocuisinière ?"
              ),
              a: L(
                "Le stufe a legna o pellet e le cucine economiche a legna riscaldano l'ambiente (o più stanze se canalizzate) e, nel caso delle cucine, permettono anche di cucinare su piastra e forno. Termostufe e termocucine si collegano invece all'impianto idraulico di casa per scaldare i termosifoni e produrre acqua calda.",
                "Holz- oder Pelletöfen sowie klassische Holzherde heizen den Raum (oder mehrere Zimmer bei Kanalisierung) und ermöglichen das Kochen und Backen. Wasserführende Öfen und Zentralheizungsherde werden zusätzlich an Heizkörper und Warmwasser angeschlossen.",
                "Wood or pellet stoves and traditional wood cookers heat the room (or adjacent rooms when ducted), with cookers also offering a hob and oven. Hydro stoves and thermo-cookers connect to your home's radiator and hot-water circuit.",
                "Les poêles à bois ou granulés et les cuisinières à bois chauffent la pièce (ou plusieurs pièces si canalisés) tout en permettant de cuisiner. Les thermopoêles et thermocuisinières se raccordent au circuit de radiateurs et d'eau chaude."
              ),
            },
            {
              q: L(
                "Vi occupate anche di canna fumaria, installazione e collaudo in Ossola?",
                "Übernehmen Sie auch Schornstein, Installation und Abnahme im Ossolatal?",
                "Do you also handle flue systems, installation and commissioning in Ossola?",
                "Prenez-vous en charge le conduit de fumée, la pose et la mise en service en Ossola ?"
              ),
              a: L(
                "Sì, seguiamo tutto chiavi in mano in tutta la Val d'Ossola e provincia di Verbania con tecnico abilitato lettera C (DM 37/08): sopralluogo tecnico, canne fumarie inox a norma UNI 10683, posa della stufa o cucina a legna, prima accensione, dichiarazione di conformità e registrazione del libretto d'impianto.",
                "Ja, wir betreuen alles aus einer Hand im gesamten Ossolatal und der Provinz Verbania mit zertifiziertem Techniker (DM 37/08 Buchst. C): Besichtigung, Edelstahlschornstein nach UNI 10683, Montage, Erstinbetriebnahme, Konformitätserklärung und Anlagenbuch-Registrierung.",
                "Yes, we provide a complete turnkey service across the Ossola Valley and Verbania province with a certified Letter C technician (DM 37/08): on-site survey, UNI 10683 stainless steel flues, stove or cooker installation, first ignition, declaration of conformity and plant booklet registration.",
                "Oui, nous assurons un service clé en main en Ossola et province de Verbania avec un technicien habilité lettre C (DM 37/08) : visite technique, conduit inox conforme UNI 10683, pose, première mise en service, déclaration de conformité et enregistrement du livret d'installation."
              ),
            },
            {
              q: L(
                "I modelli La Nordica Extraflame rientrano nel Conto Termico e nel Tax-Free Svizzera?",
                "Sind La-Nordica-Extraflame-Modelle für Conto Termico und Schweizer Tax-Free geeignet?",
                "Are La Nordica Extraflame models eligible for Conto Termico and Swiss Tax-Free?",
                "Les modèles La Nordica Extraflame sont-ils éligibles au Conto Termico et au Tax-Free suisse ?"
              ),
              a: L(
                "Sì: molti modelli a legna e pellet La Nordica Extraflame rispettano i requisiti ambientali per l'incentivo Conto Termico in caso di sostituzione di un vecchio generatore. Per chi risiede in Svizzera è invece attivo in negozio lo sconto immediato dell'IVA italiana con STAMP.",
                "Ja: Viele Holz- und Pelletmodelle von La Nordica Extraflame erfüllen die Anforderungen für den Conto-Termico-Zuschuss beim Austausch alter Öfen. Für Kunden mit Wohnsitz in der Schweiz bieten wir im Laden den sofortigen MwSt.-Abzug über STAMP.",
                "Yes: many La Nordica Extraflame wood and pellet models qualify for Italy's Conto Termico incentive when replacing an old stove. For customers living in Switzerland, we offer immediate Italian VAT deduction in store via STAMP.",
                "Oui : de nombreux modèles bois et granulés La Nordica Extraflame sont éligibles à la prime Conto Termico en remplacement d'un ancien appareil. Pour les résidents suisses, la déduction immédiate de la TVA italienne via STAMP est disponible en magasin."
              ),
            },
          ],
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
            "Cucina a legna Rizzoli installata | Ferramenta Mosoni Domodossola",
            "Installierter Rizzoli Holzherd | Ferramenta Mosoni Domodossola",
            "Installed Rizzoli wood cooker | Ferramenta Mosoni Domodossola",
            "Cuisinière à bois Rizzoli installée | Ferramenta Mosoni Domodossola"
          ),
          seoTitle: L(
            "Rizzoli Cucine a legna a Domodossola | Rivenditore ufficiale | Ferramenta Mosoni",
            "Rizzoli Holzherde in Domodossola | Fachhändler | Ferramenta Mosoni",
            "Rizzoli Wood Cookers in Domodossola | Official Dealer | Ferramenta Mosoni",
            "Cuisinières à bois Rizzoli à Domodossola | Revendeur officiel | Ferramenta Mosoni"
          ),
          seoDesc: L(
            "Cucine economiche a legna, termocucine e inserti Rizzoli da Ferramenta Mosoni a Domodossola. Configurazione finiture, installazione canna fumaria certificata in Ossola e Conto Termico.",
            "Rizzoli Holzherde, Zentralheizungsherde und Kamineinsätze bei Ferramenta Mosoni in Domodossola. Individuelle Konfiguration, Montage und Conto Termico.",
            "Rizzoli wood cookers, thermo-cookers and inserts at Ferramenta Mosoni in Domodossola. Custom finishes, certified flue installation in Ossola and Conto Termico.",
            "Cuisinières à bois, thermocuisinières et inserts Rizzoli chez Ferramenta Mosoni à Domodossola. Finitions sur mesure, pose certifiée en Ossola et Conto Termico."
          ),
          headline: L(
            "Rizzoli Cucine a legna a Domodossola",
            "Rizzoli Holzherde in Domodossola",
            "Rizzoli Wood Cookers in Domodossola",
            "Cuisinières à bois Rizzoli à Domodossola"
          ),
          subheadline: L(
            "Cucine economiche a legna, termocucine e inserti artigianali dall'Alto Adige: sfoglia i cataloghi ufficiali e configura il tuo modello in negozio.",
            "Handgefertigte Holzherde, Zentralheizungsherde und Einsätze aus Südtirol: Kataloge entdecken und im Laden konfigurieren.",
            "South Tyrolean wood cookers, thermo-cookers and inserts: browse official catalogues and configure your model in store.",
            "Cuisinières à bois, thermocuisinières et inserts du Tyrol du Sud : feuilletez les catalogues et configurez votre modèle en magasin."
          ),
          paragraphs: [
            L(
              "Le cucine economiche a legna e le termocucine Rizzoli uniscono piastre radianti di precisione, forni ad alto rendimento e materiali costruttivi di altissima qualità, dalle linee rustiche di montagna alle soluzioni moderne da incasso. In negozio a Domodossola scegliamo insieme misure, lato uscita fumi, rivestimenti in maiolica o acciaio e accessori.",
              "Rizzoli Holzherde und Zentralheizungsherde verbinden präzise Kochplatten, leistungsstarke Backöfen und erstklassige Verarbeitung, von rustikalen Alpenmodellen bis zu modernen Einbaulösungen. Im Laden konfigurieren wir gemeinsam Maße, Rauchrohranschluss, Keramik- oder Stahlverkleidung und Zubehör.",
              "Rizzoli wood cookers and thermo-cookers combine precision cooktops, high-efficiency ovens and top-grade construction, from classic alpine styles to sleek built-in models. In our Domodossola store we help you choose dimensions, flue outlet side, ceramic or steel cladding and accessories.",
              "Les cuisinières à bois et thermocuisinières Rizzoli allient plaques radiantes de précision, fours performants et matériaux d'exception, du style montagnard aux modèles encastrables. En magasin, nous configurons ensemble dimensions, sortie de fumée, revêtements et accessoires."
            ),
          ],
          highlights: [
            L("Configurazione su misura di colori, finiture e lato fumi", "Maßkonfiguration von Farben, Oberflächen und Rauchanschluss", "Custom configuration of colours, finishes and flue side", "Configuration sur mesure des coloris, finitions et sortie fumée"),
            L("Sopralluogo, canna fumaria e installazione in Ossola", "Besichtigung, Schornstein und Montage im Ossolatal", "Site survey, flue system and installation in Ossola", "Visite technique, conduit et installation en Ossola"),
            L("Modelli idonei all'incentivo Conto Termico", "Modelle geeignet für den Conto-Termico-Bonus", "Models eligible for Conto Termico incentives", "Modèles éligibles à la prime Conto Termico"),
            L("Tax-Free immediato con STAMP per la Svizzera", "Sofortiges Tax-Free mit STAMP für die Schweiz", "Immediate Tax-Free with STAMP for Switzerland", "Tax-Free immédiat avec STAMP pour la Suisse"),
          ],
          relatedRoute: {
            route: "installazioni",
            label: L("Vedi le installazioni in Ossola", "Installationen im Ossolatal ansehen", "See installations in Ossola", "Voir les installations en Ossola"),
          },
          contoTermico: true,
          faqs: [
            {
              q: L(
                "Qual è la differenza tra cucina economica a legna e termocucina Rizzoli?",
                "Was ist der Unterschied zwischen einem Rizzoli Holzherd und einem Zentralheizungsherd?",
                "What is the difference between a Rizzoli wood cooker and a thermo-cooker?",
                "Quelle est la différence entre une cuisinière à bois et une thermocuisinière Rizzoli ?"
              ),
              a: L(
                "La cucina economica a legna riscalda direttamente l'ambiente per irraggiamento offrendo piastra radiante e forno per cucinare. La termocucina a legna unisce le stesse funzioni di cottura a uno scambiatore idraulico che alimenta i termosifoni e l'impianto di riscaldamento di tutta la casa.",
                "Ein klassischer Holzherd beheizt den Raum direkt durch Strahlungswärme und bietet Kochplatte sowie Backofen. Ein Zentralheizungsherd verbindet Kochen und Backen mit einem Wasserwärmetauscher für die Heizkörper im ganzen Haus.",
                "A traditional wood cooker heats the room directly by radiation while providing a cooking plate and oven. A thermo-cooker combines cooking with a water-jacket heat exchanger that feeds radiators throughout the home.",
                "La cuisinière à bois chauffe la pièce par rayonnement tout en offrant plaque et four. La thermocuisinière associe la cuisson à un échangeur hydraulique qui alimente les radiateurs et le chauffage central."
              ),
            },
            {
              q: L(
                "Posso personalizzare misure, lato uscita fumi e finiture della cucina a legna?",
                "Kann ich Maße, Rauchrohranschluss und Oberflächen meines Holzherds individuell wählen?",
                "Can I customize dimensions, flue outlet side and finishes on a Rizzoli wood cooker?",
                "Puis-je personnaliser dimensions, sortie de fumée et finitions de ma cuisinière à bois ?"
              ),
              a: L(
                "Sì: le cucine economiche e termocucine Rizzoli sono configurabili su misura (larghezza, lato fumi destro o sinistro, colori, inserimento tra mobili cucina). In negozio a Domodossola configuriamo il modello e programmiamo il sopralluogo tecnico per la canna fumaria.",
                "Ja: Rizzoli Holz- und Zentralheizungsherde lassen sich nach Maß konfigurieren (Breite, Rauchanschluss links/rechts, Farben, Einbau in Küchenzeilen). In Domodossola planen wir das Modell und die technische Prüfung des Schornsteins.",
                "Yes: Rizzoli wood cookers and thermo-cookers can be tailored in width, left or right flue outlet, colours and built-in kitchen integration. In our Domodossola store we configure your model and schedule the flue survey.",
                "Oui : les cuisinières et thermocuisinières Rizzoli sont configurables sur mesure (largeur, sortie fumée gauche/droite, coloris, encastrement). En magasin à Domodossola nous configurons le modèle et planifions la visite technique."
              ),
            },
            {
              q: L(
                "Le cucine economiche e termocucine Rizzoli accedono al Conto Termico e al Tax-Free?",
                "Sind Rizzoli Holzherde für Conto Termico und Schweizer Tax-Free geeignet?",
                "Are Rizzoli wood cookers and thermo-cookers eligible for Conto Termico and Tax-Free?",
                "Les cuisinières et thermocuisinières Rizzoli sont-elles éligibles au Conto Termico et au Tax-Free ?"
              ),
              a: L(
                "Sì: diversi modelli Rizzoli certificati accedono all'incentivo Conto Termico in caso di sostituzione di una vecchia cucina o stufa. Per i clienti residenti in Svizzera applichiamo in negozio lo sconto immediato dell'IVA con STAMP.",
                "Ja: Mehrere zertifizierte Rizzoli-Modelle sind beim Austausch eines Altgeräts für den Conto Termico zugelassen. Für Schweizer Kunden gewähren wir im Laden den sofortigen MwSt.-Abzug mit STAMP.",
                "Yes: several certified Rizzoli models qualify for Italy's Conto Termico incentive when replacing an old cooker or stove. For Swiss residents we apply immediate Italian VAT deduction in store via STAMP.",
                "Oui : plusieurs modèles Rizzoli certifiés donnent droit au Conto Termico en remplacement d'un ancien appareil. Pour les résidents suisses, nous appliquons la déduction immédiate de la TVA via STAMP."
              ),
            },
          ],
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
        name: "De Marinis, Sistemi fumari",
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

      {
        slug: "mcz",
        name: "MCZ",
        logo: "/images/brands/mcz.png",
        badge: "order",
        desc: L(
          "Stufe a pellet, stufe a legna, camini e sistemi di riscaldamento dal design italiano e ad alta efficienza.",
          "Pelletöfen, Holzöfen, Kamine und Heizsysteme mit italienischem Design und hoher Effizienz.",
          "Pellet stoves, wood stoves, fireplaces and high-efficiency Italian heating systems.",
          "Poêles à granulés, poêles à bois, cheminées et systèmes de chauffage design italiens."
        ),
        keywords: "mcz stufe pellet legna camini riscaldamento termostufe",
        links: [
          { label: L("Catalogo stufe e camini", "Öfen- & Kaminkatalog", "Stoves & fireplaces catalogue", "Catalogue poêles & cheminées"), url: "https://www.mcz.it/" },
        ],
      },
      {
        slug: "nobis",
        name: "Nobis",
        badge: "order",
        desc: L(
          "Stufe a pellet, a legna e ibride di nuova generazione, con braciere autopulente e funzionamento silenzioso.",
          "Pellet-, Holz- und Hybridöfen der neuen Generation mit selbstreinigender Brennschale.",
          "Next-generation pellet, wood and hybrid stoves with self-cleaning brazier.",
          "Poêles à granulés, à bois et hybrides nouvelle génération à brasero autonettoyant."
        ),
        keywords: "nobis fire stufe pellet legna ibride camini caldaie",
        links: [
          { label: L("Catalogo stufe Nobis Fire", "Nobis Fire Ofenkatalog", "Nobis Fire stoves catalogue", "Catalogue poêles Nobis Fire"), url: "https://www.nobisfire.it/" },
        ],
      },
      {
        slug: "lacunza",
        name: "Lacunza",
        logo: "/images/brands/lacunza.svg",
        badge: "order",
        desc: L(
          "Stufe a legna, inserti, camini e cucine a legna in ghisa e acciaio costruiti in Navarra dal 1965.",
          "Holzöfen, Kamineinsätze und Holzherde aus Gusseisen und Stahl seit 1965.",
          "Cast-iron and steel wood stoves, inserts, fireplaces and wood cookers since 1965.",
          "Poêles à bois, inserts, cheminées et cuisinières à bois en fonte et acier depuis 1965."
        ),
        keywords: "lacunza stufe legna camini inserti cucine ghisa",
        links: [
          { label: L("Catalogo stufe e cucine a legna", "Holzöfen- & Herdkatalog", "Wood stoves & cookers catalogue", "Catalogue poêles & cuisinières"), url: "https://www.lacunza.net/it/" },
        ],
      },
    ],
  },
  {
    id: "casalinghi",
    shortTitle: L("Casalinghi", "Haushalt", "Kitchenware", "Maison"),
    title: L("Casalinghi, cucina ed elettrodomestici", "Haushalt, Küche & Elektrogeräte", "Kitchenware, cooking & appliances", "Maison, cuisine & électroménager"),
    intro: L("", "", "", ""),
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
          { label: L("Barbecue: Pizza & Cucina", "Barbecue: Pizza & Cucina", "Barbecue: Pizza & Cucina", "Barbecue: Pizza & Cucina"), url: "https://fontanaforni.com/prodotti/pizza-cucina/", img: "/images/pizzacucina.png" },
          { label: L("Forno a legna: E-Gusto & Rosso", "Holzofen: E-Gusto & Rosso", "Wood oven: E-Gusto & Rosso", "Four à bois : E-Gusto & Rosso"), url: "https://fontanaforni.com/prodotti/e-gusto-and-rosso/", img: "/images/gusto-cover.png" },
          { label: L("Forno Pizza: Maestro 60", "Pizzaofen: Maestro 60", "Pizza oven: Maestro 60", "Four à pizza : Maestro 60"), url: "https://fontanaforni.com/prodotti/maestro-60/", img: "/images/brands/fontanaLegno.png" },
        ],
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
          "Zuverlässige und preiswerte Waschmaschinen, Trockner, Geschirrspüler und Backöfen, auch als kompakte Slim-Modelle.",
          "Reliable, accessible washing machines, dryers, dishwashers and ovens, including slim space-saving models.",
          "Lave-linge, sèche-linge, lave-vaisselle et fours fiables et accessibles, y compris en versions slim gain de place."
        ),
        keywords: "candy lavatrice asciugatrice slim lavastoviglie forno frigorifero",
        links: [
          { label: L("Lavatrici e asciugatrici", "Waschmaschinen & Trockner", "Washing machines & dryers", "Lave-linge & sèche-linge"), url: "https://www.candy-home.com/it_IT/lavatrici/", img: "/images/brands/candy-lavatrice.png" },
          { label: L("Forni e cucina", "Backöfen & Küche", "Ovens & kitchen", "Fours & cuisine"), url: "https://www.candy-home.com/it_IT/forni/", img: "/images/brands/candy-forno.png" },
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
          { label: L("Coltellini svizzeri e coltelli", "Schweizer Messer & Küchenmesser", "Swiss Army Knives & cutlery", "Couteaux suisses & coutellerie"), url: "https://www.victorinox.com/it/Prodotti/Swiss-Army-Knife%E2%84%A2-and-Tools/c/SAK_AllProducts/", img: "/images/brands/prod-victorinox-sak.png" },
        ],
      },
      {
        slug: "birra-ferrari",
        name: "Ferrari Group, Enologia & Birra",
        logo: "/images/brands/ferrari-group.png",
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
      {
        slug: "ilsa",
        name: "Ilsa",
        logo: "/images/brands/ilsa.png",
        badge: "instore",
        desc: L(
          "Storica azienda italiana dal 1946: pentole, bistecchiere in ghisa, caffettiere e attrezzature da cucina e caffetteria in acciaio inox.",
          "Italienisches Traditionsunternehmen seit 1946: Töpfe, gusseiserne Grillpfannen, Kaffeekocher sowie Küchen- und Barista-Zubehör aus Edelstahl.",
          "Historic Italian brand since 1946: cookware, cast-iron grill pans, coffee makers and stainless steel kitchen and barware.",
          "Maison italienne historique depuis 1946 : batteries de cuisine, grils en fonte, cafetières et accessoires en acier inoxydable."
        ),
        keywords: "ilsa pentole ghisa bistecchiera caffettiera lattiera cucina inox casalinghi",
        links: [],
      },
      {
        slug: "smeg",
        name: "Smeg",
        logo: "/images/brands/smeg.svg",
        badge: "order",
        desc: L(
          "Grandi e piccoli elettrodomestici di design Made in Italy: forni, piani cottura, frigoriferi, macchine da caffè e bollitori.",
          "Groß- und Kleingeräte im italienischen Design: Backöfen, Kochfelder, Kühlschränke, Kaffeemaschinen und Wasserkocher.",
          "Italian-design major and small appliances: ovens, hobs, fridges, coffee machines and kettles.",
          "Gros et petit électroménager design Made in Italy : fours, plaques, réfrigérateurs, cafetières et bouilloires."
        ),
        keywords: "smeg elettrodomestici forni frigoriferi piani cottura tostapane bollitori design",
        links: [
          { label: L("Catalogo elettrodomestici", "Haushaltsgeräte-Katalog", "Appliances catalogue", "Catalogue électroménager"), url: "https://www.smeg.com/it" },
        ],
      },
      {
        slug: "beko",
        name: "Beko",
        logo: "/images/brands/beko.svg",
        badge: "order",
        desc: L(
          "Elettrodomestici affidabili da incasso e libera installazione: lavatrici, asciugatrici, lavastoviglie, frigoriferi e forni.",
          "Zuverlässige Einbau- und Standgeräte: Waschmaschinen, Trockner, Geschirrspüler, Kühlschränke und Backöfen.",
          "Reliable built-in and freestanding appliances: washing machines, dryers, dishwashers, fridges and ovens.",
          "Électroménager encastrable et pose libre : lave-linge, sèche-linge, lave-vaisselle, réfrigérateurs et fours."
        ),
        keywords: "beko elettrodomestici lavatrici lavastoviglie frigoriferi asciugatrici forni incasso",
        links: [
          { label: L("Catalogo elettrodomestici", "Haushaltsgeräte-Katalog", "Appliances catalogue", "Catalogue électroménager"), url: "https://www.beko.com/it-it" },
        ],
      },
      {
        slug: "delonghi",
        name: "De'Longhi",
        logo: "/images/brands/delonghi.svg",
        badge: "instore",
        desc: L(
          "Macchine da caffè espresso e automatiche, piccoli elettrodomestici da cucina, climatizzatori portatili e deumidificatori.",
          "Espresso- und Kaffeevollautomaten, Küchenkleingeräte, mobile Klimageräte und Luftentfeuchter.",
          "Espresso and bean-to-cup coffee machines, kitchen appliances, portable air conditioners and dehumidifiers.",
          "Machines à café expresso et automatiques, petit électroménager, climatiseurs mobiles et déshumidificateurs."
        ),
        keywords: "delonghi de longhi caffe macchine espresso pinguino deumidificatori climatizzatori piccoli elettrodomestici",
        links: [
          { label: L("Catalogo caffè e casa", "Kaffee- & Hausgerätekatalog", "Coffee & home catalogue", "Catalogue café & maison"), url: "https://www.delonghi.com/it-it" },
        ],
      },
      {
        slug: "argo",
        name: "Argo",
        logo: "/images/brands/argo.png",
        badge: "instore",
        desc: L(
          "Climatizzatori, deumidificatori, ventilatori e stufette elettriche per il comfort di casa in ogni stagione.",
          "Klimageräte, Luftentfeuchter, Ventilatoren und Elektroheizgeräte für jede Jahreszeit.",
          "Air conditioners, dehumidifiers, fans and electric heaters for year-round home comfort.",
          "Climatiseurs, déshumidificateurs, ventilateurs et chauffages d'appoint pour la maison."
        ),
        keywords: "argo argoclima climatizzatori deumidificatori ventilatori stufette elettriche riscaldamento",
        links: [
          { label: L("Catalogo clima e comfort", "Klima- & Komfortkatalog", "Climate & comfort catalogue", "Catalogue climatisation & confort"), url: "https://argoclima.com/" },
        ],
      },
      {
        slug: "ardes",
        name: "Ardes",
        logo: "/images/brands/ardes.png",
        badge: "instore",
        desc: L(
          "Piccoli elettrodomestici italiani: stufette, ventilatori, piastre, fornetti, bilance e articoli per la casa.",
          "Italienische Kleingeräte: Heizlüfter, Ventilatoren, Kochplatten, Mini-Backöfen und Haushaltshelfer.",
          "Italian small appliances: heaters, fans, hotplates, mini ovens, scales and home essentials.",
          "Petit électroménager italien : chauffages d'appoint, ventilateurs, plaques, mini-fours et maison."
        ),
        keywords: "ardes piccoli elettrodomestici stufette ventilatori fornetti piastre casa",
        links: [
          { label: L("Catalogo piccoli elettrodomestici", "Kleingeräte-Katalog", "Small appliances catalogue", "Catalogue petit électroménager"), url: "https://www.ardes.it/" },
        ],
      },
      {
        slug: "reber",
        name: "Reber",
        logo: "/images/brands/reber.png",
        badge: "instore",
        desc: L(
          "Macchine italiane per la trasformazione alimentare: spremipomodoro, tritacarne, insaccatrici, affettatrici e sottovuoto.",
          "Italienische Geräte für die Lebensmittelverarbeitung: Tomatenpassiermaschinen, Fleischwölfe, Wurstfüller und Vakuumierer.",
          "Italian food-processing machines: tomato pressers, meat mincers, sausage fillers, slicers and vacuum sealers.",
          "Machines italiennes de préparation alimentaire : presse-tomates, hachoirs, poussoirs, trancheuses et mise sous vide."
        ),
        keywords: "reber spremipomodoro tritacarne insaccatrici sottovuoto affettatrici conserve cucina",
        links: [
          { label: L("Catalogo trasformazione alimentare", "Lebensmittelgeräte-Katalog", "Food processing catalogue", "Catalogue préparation alimentaire"), url: "https://www.rebersrl.it/" },
        ],
      },
      {
        slug: "campingaz",
        name: "Campingaz",
        logo: "/images/brands/campingaz.svg",
        badge: "instore",
        desc: L(
          "Barbecue a gas, fornelli da campeggio, cartucce e bombole, frigoriferi portatili e accessori per la vita all'aria aperta.",
          "Gasgrills, Campingkocher, Gaskartuschen, Kühlboxen und Zubehör für Outdoor und Camping.",
          "Gas barbecues, camping stoves, gas cartridges, cooler boxes and outdoor gear.",
          "Barbecues à gaz, réchauds de camping, cartouches, glacières et équipements plein air."
        ),
        keywords: "campingaz barbecue gas campeggio fornelli cartucce bombole outdoor",
        links: [
          { label: L("Catalogo barbecue e campeggio", "Grill- & Campingkatalog", "BBQ & camping catalogue", "Catalogue barbecue & camping"), url: "https://www.campingaz.it/" },
        ],
      },
      {
        slug: "sanelli",
        name: "Sanelli",
        logo: "/images/brands/sanelli.png",
        badge: "instore",
        desc: L(
          "Coltelli professionali da cucina e macelleria realizzati a Premana: linea Premana Professional ergonomica e durevole.",
          "Professionelle Küchen- und Metzgermesser aus Premana: ergonomische und langlebige Premana-Professional-Linie.",
          "Professional kitchen and butcher knives made in Premana: ergonomic, durable Premana Professional line.",
          "Couteaux professionnels de cuisine et boucherie fabriqués à Premana : gamme ergonomique Premana Professional."
        ),
        keywords: "sanelli coltelli cucina macelleria premana professional coltelleria",
        links: [
          { label: L("Catalogo coltelleria professionale", "Profi-Messerkatalog", "Professional cutlery catalogue", "Catalogue coutellerie professionnelle"), url: "https://www.sanelli.com/" },
        ],
      },
      {
        slug: "opinel",
        name: "Opinel",
        logo: "/images/brands/opinel.svg",
        badge: "instore",
        desc: L(
          "Storici coltelli pieghevoli francesi con manico in legno e anello Virobloc, coltelli da cucina, da funghi e da tavola.",
          "Traditionelle französische Klappmesser mit Holzgriff und Virobloc-Ring sowie Küchen- und Pilzmesser.",
          "Iconic French folding knives with wooden handles and Virobloc lock, plus kitchen and mushroom knives.",
          "Célèbres couteaux pliants français à manche en bois et bague Virobloc, couteaux de cuisine et à champignons."
        ),
        keywords: "opinel coltelli pieghevoli legno funghi cucina coltelleria francia",
        links: [
          { label: L("Catalogo coltelli Opinel", "Opinel Messerkatalog", "Opinel knives catalogue", "Catalogue couteaux Opinel"), url: "https://www.opinel.com/" },
        ],
      },
      {
        slug: "le-creuset",
        name: "Le Creuset",
        logo: "/images/brands/lecreuset-logo.png",
        badge: "order",
        discontinued: true,
        desc: L(
          "Non siamo più rivenditori Le Creuset: scopri perché il marchio ha scelto di chiudere le forniture a molti negozi locali indipendenti.",
          "Wir sind kein Le-Creuset-Händler mehr: Erfahren Sie, warum die Marke die Belieferung vieler lokaler Fachgeschäfte eingestellt hat.",
          "We are no longer a Le Creuset dealer: read why the brand chose to stop supplying many independent local shops.",
          "Nous ne sommes plus revendeur Le Creuset : découvrez pourquoi la marque a cessé de fournir de nombreux commerces locaux."
        ),
        keywords: "le creuset cocotte ghisa pentola pentole smaltata rivenditore",
        links: [],
      },
      {
        slug: "la-cucinotta",
        name: "La Cucinotta (La Nordica)",
        logo: "/images/brands/nordica.png",
        badge: "instore",
        desc: L(
          "Pentole, casseruole e cocotte in ghisa smaltata firmate La Nordica: cottura uniforme a fiamma lenta su induzione, gas, forno e stufa a legna.",
          "Emaillierte Gusseisentöpfe und Bräter von La Nordica: gleichmäßiges Garen auf Induktion, Gas, im Backofen und auf dem Holzherd.",
          "Enameled cast-iron pots and cocottes by La Nordica: even slow cooking on induction, gas, oven and wood cookstoves.",
          "Cocottes et faitouts en fonte émaillée signés La Nordica : cuisson homogène sur induction, gaz, four et cuisinière à bois."
        ),
        keywords: "la cucinotta nordica pentole ghisa smaltata cocotte casseruola induzione forno stufa legna",
        links: [
          { label: L("Linea La Cucinotta La Nordica", "La Cucinotta von La Nordica", "La Cucinotta by La Nordica", "Gamme La Cucinotta La Nordica"), url: "https://www.lanordica-extraflame.com/" },
        ],
      },
    ],
  },
  {
    id: "ferramenta",
    shortTitle: L("Ferramenta", "Eisenwaren", "Hardware", "Quincaillerie"),
    title: L("Ferramenta, utensileria e fornitori", "Eisenwaren, Werkzeuge & Lieferanten", "Hardware, tools & suppliers", "Quincaillerie, outillage & fournisseurs"),
    intro: L("", "", "", ""),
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
          { label: L("Bosch Professional (linea blu)", "Bosch Professional (blaue Linie)", "Bosch Professional (blue line)", "Bosch Professional (gamme bleue)"), url: "https://www.bosch-professional.com/it/it/artigianato-industria-101271-ocs-c/", img: "/images/brands/bosch-pro.png" },
          { label: L("Bosch Fai-da-te (linea verde)", "Bosch Heimwerken (grüne Linie)", "Bosch DIY (green line)", "Bosch bricolage (gamme verte)"), url: "https://www.bosch-diy.com/it/it/elettroutensili", img: "/images/brands/bosch-diy.png" },
        ],
      },
      {
        slug: "ryobi",
        name: "Ryobi",
        logo: "/images/brands/ryobi.svg",
        badge: "instore",
        desc: L(
          "Sistema ONE+ 18V: oltre 200 utensili per fai-da-te e giardino compatibili con la stessa batteria. Ottimo rapporto qualità/prezzo.",
          "ONE+ 18V System: über 200 Werkzeuge für Heimwerken und Garten mit demselben Akku. Starkes Preis-Leistungs-Verhältnis.",
          "ONE+ 18V system: over 200 DIY and garden tools powered by a single battery. Great value for money.",
          "Système ONE+ 18V : plus de 200 outils bricolage et jardin compatibles avec la même batterie. Excellent rapport qualité/prix."
        ),
        keywords: "ryobi one+ 18v batteria fai da te giardino trapano decespugliatore soffiatore",
        links: [
          { label: L("Gamma ONE+ e volantini", "ONE+ Sortiment & Prospekte", "ONE+ range & flyers", "Gamme ONE+ & brochures"), url: "https://it.ryobitools.eu/header/cataloghi-e-volantini/", img: "/images/brands/prod-ryobi.png" },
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
        links: [
          { label: L("Catalogo idropulitrici e pulizia", "Katalog Hochdruckreiniger & Reinigung", "Pressure washers & cleaning catalogue", "Catalogue nettoyeurs haute pression"), url: "https://www.kaercher.com/it/home-garden.html", img: "/images/karcher-k3.jpg" },
        ],
      },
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
          { label: L("Catalogo DPI e abbigliamento lavoro", "PSA- & Arbeitskleidungskatalog", "PPE & workwear catalogue", "Catalogue EPI & vêtements de travail"), url: "https://www.deltaplus.eu/it_IT/", img: "/images/brands/prod-delta-plus.png" },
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
        keywords: "cera novecento 900 paint vernice chalk legno restauro mobili cera api olio vernice piastrelle pavimenti",
        links: [
          { label: L("Cura e restauro del legno", "Holzpflege & Restaurierung", "Wood care & restoration", "Entretien & restauration du bois"), url: "https://www.ceranovecento.com/linea-cura-restauro-legno", img: "/images/brands/cera-legno.png" },
          { label: L("Catalogo generale PDF", "Gesamtkatalog PDF", "General catalogue PDF", "Catalogue général PDF"), url: "https://irp.cdn-website.com/fd8afa6c/files/uploaded/cera900_catalogo_2023.pdf", img: "/images/brands/cera-catalogo.jpg" },
        ],
      },
      {
        slug: "eco-service",
        name: "Eco Service, Vernici e spray",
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
          { label: L("Maniglie di design", "Design-Türgriffe entdecken", "Discover designer handles", "Découvrir les poignées design"), url: "https://www.lineacali.it/", img: "/images/brands/prod-lineacali-design.png" },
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
        slug: "vuemme",
        name: "Vuemme",
        logo: "/images/brands/vuemme.svg",
        badge: "order",
        secondary: true,
        desc: L(
          "Grossista del Gruppo Viglietta: distribuzione all'ingrosso di ferramenta, utensileria, giardinaggio e idraulica ordinabile in negozio.",
          "Großhändler der Viglietta-Gruppe: Eisenwaren, Werkzeuge, Garten- und Sanitärbedarf über uns im Geschäft bestellbar.",
          "Viglietta Group wholesaler: wholesale hardware, tools, gardening and plumbing supplies available to order in store.",
          "Grossiste du groupe Viglietta : quincaillerie, outillage, jardinage et plomberie disponibles sur commande en magasin."
        ),
        keywords: "vuemme viglietta grossista ferramenta utensileria idraulica giardinaggio ordinazione",
        links: [],
      },
      {
        slug: "oleo-mac",
        name: "Oleo-Mac",
        logo: "/images/brands/oleomac.png",
        badge: "official",
        desc: L(
          "Concessionario per la cura del verde e il forestale: motoseghe, decespugliatori, rasaerba, soffiatori e abbigliamento protettivo.",
          "Fachhändler für Garten- und Forsttechnik: Motorsägen, Freischneider, Rasenmäher, Laubbläser und Schutzkleidung.",
          "Dealer for garden and forestry equipment: chainsaws, brushcutters, lawnmowers, blowers and protective gear.",
          "Concessionnaire motoculture et forêt : tronçonneuses, débroussailleuses, tondeuses, souffleurs et équipements de protection."
        ),
        keywords: "oleo-mac oleomac motosega motoseghe decespugliatore rasaerba forestale giardinaggio verde",
        links: [],
      },
      {
        slug: "makita-giardino",
        name: "Makita (Giardino & Bosco)",
        logo: "/images/brands/makita.png",
        badge: "official",
        desc: L(
          "Motoseghe elettriche e a batteria LXT 18V / XGT 40V, potatori, tagliasiepi, decespugliatori e soffiatori silenziosi per giardino e legnaia.",
          "Elektro- und Akku-Kettensägen (LXT 18V / XGT 40V), Astsägen, Heckenscheren, Freischneider und Laubbläser für Garten und Holzplatz.",
          "Electric and cordless LXT 18V / XGT 40V chainsaws, pruners, hedge trimmers, brushcutters and blowers for garden and firewood.",
          "Tronçonneuses électriques et sans fil LXT 18V / XGT 40V, élagueuses, taille-haies, débroussailleuses et souffleurs pour le jardin."
        ),
        keywords: "makita motosega elettrica elettrosega batteria 18v 40v potatore tagliasiepi giardino legna bosco",
        links: [
          { label: L("Catalogo giardinaggio Makita", "Makita Garten-Katalog", "Makita garden catalogue", "Catalogue jardinage Makita"), url: "https://www.makita.it/products/giardinaggio.html" },
        ],
      },
      {
        slug: "fischer",
        name: "Fischer",
        logo: "/images/brands/fischer.svg",
        badge: "instore",
        desc: L(
          "Sistemi di fissaggio professionali e per la casa: tasselli, ancoranti chimici e meccanici, viti e sigillanti per muratura, legno e cartongesso.",
          "Befestigungssysteme für Profis und Heimwerker: Dübel, chemische und mechanische Anker, Schrauben und Dichtstoffe.",
          "Professional and DIY fixing systems: wall plugs, chemical and mechanical anchors, screws and sealants.",
          "Systèmes de fixation professionnels et bricolage : chevilles, scellements chimiques et mécaniques, vis et mastics."
        ),
        keywords: "fischer tasselli ancoranti chimici fissaggio viti muratura cartongesso",
        links: [
          { label: L("Catalogo fissaggi e tasselli", "Befestigungskatalog", "Fixing systems catalogue", "Catalogue fixations"), url: "https://www.fischer.it/it-it/prodotti" },
        ],
      },
      {
        slug: "beta",
        name: "Beta",
        logo: "/images/brands/beta.png",
        badge: "instore",
        desc: L(
          "Utensileria manuale professionale per officine, artigiani e cantieri: chiavi, bussole, cacciaviti, cassettiere e abbigliamento da lavoro.",
          "Profi-Handwerkzeuge für Werkstätten, Handwerker und Baustellen: Schlüssel, Steckschlüssel, Schraubendreher und Werkstattwagen.",
          "Professional hand tools for workshops, tradespeople and job sites: wrenches, sockets, screwdrivers and tool chests.",
          "Outillage à main professionnel pour ateliers, artisans et chantiers : clés, douilles, tournevis et servantes."
        ),
        keywords: "beta utensili chiavi bussole cacciaviti officina professionale artigiani",
        links: [
          { label: L("Catalogo utensili professionali", "Profi-Werkzeugkatalog", "Professional tools catalogue", "Catalogue outillage professionnel"), url: "https://www.beta-tools.com/it/prodotti.html" },
        ],
      },
      {
        slug: "cisa",
        name: "Cisa",
        logo: "/images/brands/cisa.png",
        badge: "instore",
        desc: L(
          "Serrature meccaniche ed elettriche, cilindri europei di sicurezza, lucchetti, maniglioni antipanico e casseforti.",
          "Mechanische und elektrische Schlösser, europäische Sicherheitszylinder, Vorhängeschlösser, Panikbeschläge und Tresore.",
          "Mechanical and electric locks, European security cylinders, padlocks, panic exit devices and safes.",
          "Serrures mécaniques et électriques, cylindres européens de sécurité, cadenas, barres antipanique et coffres-forts."
        ),
        keywords: "cisa serrature cilindri cilindro europeo sicurezza lucchetti casseforti porte blindate",
        links: [
          { label: L("Catalogo serrature e sicurezza", "Schlösser- & Sicherheitskatalog", "Locks & security catalogue", "Catalogue serrures & sécurité"), url: "https://cisa.com/it/prodotti/" },
        ],
      },
      {
        slug: "knipex",
        name: "Knipex",
        logo: "/images/brands/knipex.svg",
        badge: "instore",
        desc: L(
          "Pinze, tronchesi, pappagalli Cobra e utensili professionali tedeschi di altissima precisione.",
          "Zangen, Seitenschneider, Cobra-Wasserpumpenzangen und präzise deutsche Profi-Werkzeuge.",
          "Pliers, cutters, Cobra water pump pliers and precision German professional hand tools.",
          "Pinces, pinces coupantes, pinces Cobra et outillage à main professionnel allemand."
        ),
        keywords: "knipex pinze tronchesi cobra pappagallo utensili elettricisti meccanici",
        links: [
          { label: L("Catalogo pinze e utensili", "Zangen- & Werkzeugkatalog", "Pliers & tools catalogue", "Catalogue pinces & outils"), url: "https://www.knipex.com/it-it" },
        ],
      },
      {
        slug: "stabila",
        name: "Stabila",
        logo: "/images/brands/stabila.svg",
        badge: "instore",
        desc: L(
          "Livelle a bolla professionali, livelle laser, metri e strumenti di misura di precisione per edilizia e artigiani.",
          "Profi-Wasserwaagen, Laser, Maßbänder und präzise Messwerkzeuge für Bau und Handwerk.",
          "Professional spirit levels, laser levels, tape measures and precision measuring tools.",
          "Niveaux à bulle professionnels, lasers, mètres et instruments de mesure de précision."
        ),
        keywords: "stabila livelle bolla laser misura metri edilizia cantiere",
        links: [
          { label: L("Catalogo strumenti di misura", "Messwerkzeug-Katalog", "Measuring tools catalogue", "Catalogue instruments de mesure"), url: "https://www.stabila.com/it/" },
        ],
      },
      {
        slug: "telwin",
        name: "Telwin",
        logo: "/images/brands/telwin.png",
        badge: "order",
        desc: L(
          "Saldatrici inverter MMA, MIG-MAG e TIG, sistemi di taglio al plasma, caricabatterie e avviatori professionali.",
          "Inverter-Schweißgeräte (MMA, MIG-MAG, TIG), Plasmaschneider, Batterieladegeräte und Starter.",
          "Inverter MMA, MIG-MAG and TIG welders, plasma cutters, battery chargers and jump starters.",
          "Postes à souder inverter MMA, MIG-MAG et TIG, découpeurs plasma, chargeurs et boosters."
        ),
        keywords: "telwin saldatrici inverter tig mig caricabatterie avviatori officina",
        links: [
          { label: L("Catalogo saldatura e ricarica", "Schweiß- & Ladetechnik-Katalog", "Welding & charging catalogue", "Catalogue soudage & charge"), url: "https://www.telwin.com/it/" },
        ],
      },
      {
        slug: "krino",
        name: "Krino",
        logo: "/images/brands/krino.png",
        badge: "instore",
        desc: L(
          "Punte da trapano per metallo, legno e muro, maschi, filiere, frese a tazza e utensili da taglio italiani.",
          "Bohrer für Metall, Holz und Stein, Gewindebohrer, Schneideisen, Lochsägen und Schneidwerkzeuge.",
          "Drill bits for metal, wood and masonry, taps, dies, hole saws and Italian cutting tools.",
          "Forets métal, bois et béton, tarauds, filières, scies trépans et outils de coupe."
        ),
        keywords: "krino punte trapano metallo legno muro maschi filiere frese taglio",
        links: [
          { label: L("Catalogo utensili da taglio", "Schneidwerkzeug-Katalog", "Cutting tools catalogue", "Catalogue outils de coupe"), url: "https://www.krino.it/" },
        ],
      },
      {
        slug: "facal-scale",
        name: "Facal Scale",
        logo: "/images/brands/facal-scale.png",
        badge: "order",
        desc: L(
          "Scale in alluminio domestiche e professionali, scale trasformabili, telescopiche e trabattelli Made in Italy.",
          "Haushalts- und Profi-Aluleitern, Mehrzweck- und Teleskopleitern sowie Fahrgerüste Made in Italy.",
          "Domestic and professional aluminium ladders, multi-purpose and telescopic ladders, and scaffold towers.",
          "Échelles aluminium domestiques et pro, échelles transformables, télescopiques et échafaudages."
        ),
        keywords: "facal scale alluminio trabattelli ponteggi sgabelli telescopiche",
        links: [
          { label: L("Catalogo scale e trabattelli", "Leitern- & Gerüstkatalog", "Ladders & towers catalogue", "Catalogue échelles & échafaudages"), url: "https://www.facalscale.it/" },
        ],
      },
      {
        slug: "silca",
        name: "Silca",
        logo: "/images/brands/silca.svg",
        badge: "instore",
        desc: L(
          "Leader mondiale nelle chiavi grezze, duplicazione chiavi casa, auto e moto, transponder e radiocomandi.",
          "Weltmarktführer für Schlüsselrohlinge, Haus-, Auto- und Motorradschlüssel, Transponder und Fernbedienungen.",
          "Global leader in key blanks, home, car and motorcycle key duplication, transponders and remotes.",
          "Leader mondial des ébauches de clés, reproduction de clés maison, auto et moto et télécommandes."
        ),
        keywords: "silca chiavi duplicazione chiavi auto moto radiocomandi transponder",
        links: [
          { label: L("Catalogo chiavi e soluzioni", "Schlüssel- & Systemkatalog", "Keys & solutions catalogue", "Catalogue clés & solutions"), url: "https://www.silca.it/" },
        ],
      },
      {
        slug: "viro",
        name: "Viro",
        logo: "/images/brands/viro.png",
        badge: "instore",
        desc: L(
          "Lucchetti corazzati, catene cementate, serrature elettriche e meccaniche, cilindri e casseforti Made in Italy.",
          "Panzer-Vorhängeschlösser, gehärtete Ketten, Elektro- und Mechanikschlösser, Zylinder und Tresore.",
          "Armoured padlocks, hardened chains, electric and mechanical locks, cylinders and safes.",
          "Cadenas blindés, chaînes cémentées, serrures électriques et mécaniques, cylindres et coffres."
        ),
        keywords: "viro lucchetti catene serrature elettriche cilindri casseforti sicurezza",
        links: [
          { label: L("Catalogo lucchetti e serrature", "Schlösser- & Sicherheitskatalog", "Padlocks & locks catalogue", "Catalogue cadenas & serrures"), url: "https://www.viro.it/" },
        ],
      },
      {
        slug: "mottura",
        name: "Mottura",
        logo: "/images/brands/mottura.png",
        badge: "instore",
        desc: L(
          "Serrature di sicurezza per porte blindate, cilindri europei Champions ad alta sicurezza e casseforti.",
          "Sicherheitsschlösser für Panzer- und Haustüren, Champions-Sicherheitszylinder und Tresore.",
          "High-security armoured door locks, Champions European security cylinders and safes.",
          "Serrures haute sécurité pour portes blindées, cylindres européens Champions et coffres-forts."
        ),
        keywords: "mottura serrature porte blindate cilindri champions sicurezza casseforti",
        links: [
          { label: L("Catalogo serrature e cilindri", "Schlösser- & Zylinderkatalog", "Locks & cylinders catalogue", "Catalogue serrures & cylindres"), url: "https://www.mottura.it/" },
        ],
      },
      {
        slug: "x-lira",
        name: "X-Lira",
        logo: "/images/brands/x-lira.png",
        badge: "instore",
        desc: L(
          "Sifoni salvaspazio, pilette Basket, scarichi e ricambi idraulici per lavelli da cucina e bagno (Lira, dal 1925).",
          "Raumsparsiphons, Ablaufventile und Sanitär-Ersatzteile für Küche und Bad (Lira, seit 1925).",
          "Space-saving traps, basket strainers and plumbing spare parts for kitchen sinks and bathrooms (Lira).",
          "Siphons gain de place, bondes et pièces sanitaires pour éviers de cuisine et salle de bain (Lira)."
        ),
        keywords: "x-lira xlira lira sifoni pilette scarichi lavello idraulica ricambi cucina bagno",
        links: [
          { label: L("Catalogo sifoni e pilette", "Siphon- & Ablaufkatalog", "Traps & strainers catalogue", "Catalogue siphons & bondes"), url: "https://www.lira.com/index.php/it/" },
        ],
      },
      {
        slug: "vinavil",
        name: "Vinavil",
        logo: "/images/brands/vinavil.png",
        badge: "instore",
        desc: L(
          "Storiche colle viniliche e adesivi per legno, carta, edilizia, fai-da-te e falegnameria.",
          "Traditionelle Weißleime und Klebstoffe für Holz, Papier, Bau, Heimwerken und Schreinerei.",
          "Iconic PVA glues and adhesives for wood, paper, construction, DIY and woodworking.",
          "Colles vinyliques historiques et adhésifs pour bois, papier, bâtiment, bricolage et menuiserie."
        ),
        keywords: "vinavil colla vinilica adesivi legno falegnameria bricolage",
        links: [
          { label: L("Catalogo colle e adesivi", "Klebstoff-Katalog", "Glues & adhesives catalogue", "Catalogue colles & adhésifs"), url: "https://www.vinavil.com/" },
        ],
      },
      {
        slug: "duracell",
        name: "Duracell",
        logo: "/images/brands/duracell.svg",
        badge: "instore",
        desc: L(
          "Pile alcaline, batterie a bottone al litio, batterie speciali per radiocomandi, torce e dispositivi di casa.",
          "Alkaline-Batterien, Lithium-Knopfzellen und Spezialbatterien für Fernbedienungen, Lampen und Haushalt.",
          "Alkaline batteries, lithium coin cells and specialty batteries for remotes, torches and home devices.",
          "Piles alcalines, piles boutons lithium et piles spéciales pour télécommandes et appareils."
        ),
        keywords: "duracell pile batterie stilo ministilo bottone litio radiocomandi",
        links: [
          { label: L("Gamma pile e batterie", "Batterie-Sortiment", "Batteries range", "Gamme piles & batteries"), url: "https://www.duracell.it/" },
        ],
      },
      {
        slug: "claber",
        name: "Claber",
        badge: "instore",
        desc: L(
          "Sistemi completi per l'irrigazione di giardini, orti e terrazzi: raccordi, tubi, avvolgitubo, irrigatori e centraline.",
          "Komplette Bewässerungssysteme für Garten, Gemüsegarten und Terrasse: Kupplungen, Schläuche, Regner und Zeitschaltuhren.",
          "Complete irrigation systems for gardens, vegetable plots and terraces: couplings, hoses, reels and timers.",
          "Systèmes d'arrosage complets pour jardins, potagers et terrasses : raccords, tuyaux, dévidoirs et programmateurs."
        ),
        keywords: "claber irrigazione giardino orto raccordi tubi avvolgitubo centraline goccia",
        links: [
          { label: L("Catalogo irrigazione giardino", "Gartenbewässerungs-Katalog", "Garden irrigation catalogue", "Catalogue arrosage jardin"), url: "https://www.claber.com/it/" },
        ],
      },
      {
        slug: "ipierre",
        name: "Ipierre",
        logo: "/images/brands/ipierre.png",
        badge: "instore",
        desc: L(
          "Raccordi, lance, irrigatori, tubi e accessori per il giardinaggio e l'irrigazione Made in Italy.",
          "Kupplungen, Spritzdüsen, Regner, Schläuche und Gartenzubehör Made in Italy.",
          "Made-in-Italy fittings, spray nozzles, sprinklers, hoses and garden watering accessories.",
          "Raccords, lances, arroseurs, tuyaux et accessoires d'arrosage Made in Italy."
        ),
        keywords: "ipierre irrigazione giardino raccordi lance tubi acqua",
        links: [
          { label: L("Catalogo giardino e irrigazione", "Garten- & Bewässerungskatalog", "Garden & watering catalogue", "Catalogue jardin & arrosage"), url: "https://ipierre.eu/" },
        ],
      },
      {
        slug: "felco",
        name: "Felco",
        logo: "/images/brands/felco.svg",
        badge: "instore",
        desc: L(
          "Forbici da potatura svizzere, troncarami, segacci e ricambi originali per viticoltura, frutteto e giardino.",
          "Schweizer Baumscheren, Astscheren, Klappsägen und Original-Ersatzteile für Garten und Weinbau.",
          "Swiss pruning shears, loppers, folding saws and genuine spare parts for vineyards and gardens.",
          "Sécateurs suisses, ébrancheurs, scies et pièces détachées d'origine pour jardin et viticulture."
        ),
        keywords: "felco forbici potatura troncarami segacci giardino ricambi svizzera",
        links: [
          { label: L("Catalogo potatura Felco", "Felco Schnittwerkzeug-Katalog", "Felco pruning catalogue", "Catalogue taille Felco"), url: "https://eu.felco.com/it" },
        ],
      },
      {
        slug: "falci",
        name: "Falci",
        logo: "/images/brands/falci.png",
        badge: "instore",
        desc: L(
          "Attrezzi agricoli, falci, zappe, badili, rastrelli e utensili da giardino e cantiere forgiati in Italia.",
          "Landwirtschafts- und Gartengeräte: Sensen, Hacken, Schaufeln, Rechen und Bauwerkzeuge aus Italien.",
          "Italian-made agricultural and garden tools: scythes, hoes, shovels, rakes and construction tools.",
          "Outils agricoles et de jardin fabriqués en Italie : faux, houes, pelles, râteaux et outils de chantier."
        ),
        keywords: "falci attrezzi agricoli giardinaggio zappe badili rastrelli fienagione",
        links: [
          { label: L("Catalogo agricoltura e giardino", "Landwirtschafts- & Gartenkatalog", "Agriculture & garden catalogue", "Catalogue agriculture & jardin"), url: "https://www.falcitools.com/" },
        ],
      },
      {
        slug: "rinaldi",
        name: "Rinaldi",
        logo: "/images/brands/rinaldi.png",
        badge: "instore",
        desc: L(
          "Asce, accette, scuri, roncole, mazze e attrezzi agricoli ed edili forgiati a mano in Italia da oltre 200 anni.",
          "Äxte, Beile, Hippen, Vorschlaghämmer sowie Land- und Bauwerkzeuge, seit über 200 Jahren in Italien geschmiedet.",
          "Axes, hatchets, billhooks, sledges and agricultural/building tools hand-forged in Italy for over 200 years.",
          "Haches, hachettes, serpes, masses et outils agricoles et de chantier forgés en Italie depuis plus de 200 ans."
        ),
        keywords: "rinaldi br rinaldi asce accette scuri roncole mazze legna forgiato",
        links: [
          { label: L("Catalogo attrezzi forgiati", "Geschmiedete Werkzeuge", "Forged tools catalogue", "Catalogue outils forgés"), url: "https://www.br-rinaldi.it/" },
        ],
      },
      {
        slug: "mass",
        name: "Mass",
        logo: "/images/brands/mass.svg",
        badge: "instore",
        desc: L(
          "Azienda italiana di attrezzatura da cantiere: badili superleggeri in lega d'alluminio, frattoni professionali, martelli da carpentiere, cutter e spazzoloni.",
          "Italienischer Hersteller von Baustellenbedarf: ultraleichte Aluschaufeln, Profi-Reibebretter, Zimmermannshämmer, Cutter und Besen.",
          "Italian job-site tool maker: ultralight aluminum-alloy shovels, professional plastering floats, framing hammers, utility knives and brooms.",
          "Fabricant italien d'outils de chantier : pelles ultralégères en alliage d'aluminium, taloches pro, marteaux de charpentier, cutters et balais."
        ),
        keywords: "mass badili alluminio cantiere edilizia muratori frattoni martelli cutter spazzoloni",
        links: [
          { label: L("Catalogo utensili da cantiere", "Baustellenwerkzeug-Katalog", "Construction tools catalogue", "Catalogue outils de chantier"), url: "https://masssrl.it/" },
        ],
      },
      {
        slug: "camp",
        name: "C.A.M.P. (Premana)",
        logo: "/images/brands/camp.png",
        badge: "order",
        desc: L(
          "Dispositivi anticaduta e sicurezza per lavoro in quota (C.A.M.P. Safety) e attrezzatura tecnica da montagna da Premana.",
          "Absturzsicherung und PSA für Höhenarbeiten (C.A.M.P. Safety) sowie Bergsportausrüstung aus Premana.",
          "Fall-protection PPE for work at height (C.A.M.P. Safety) and technical mountain gear from Premana.",
          "EPI antichute pour travaux en hauteur (C.A.M.P. Safety) et équipement technique de montagne de Premana."
        ),
        keywords: "camp premana lavoro in quota anticaduta imbracature moschettoni caschi dpi sicurezza montagna",
        links: [
          { label: L("Catalogo lavoro in quota e montagna", "Höhensicherung & Bergsport", "Work at height & mountain", "Travail en hauteur & montagne"), url: "https://www.camp.it/" },
        ],
      },
    ],
  },
  {
    id: "grossisti",
    title: L(
      "Grossisti e distributori",
      "Großhändler und Distributoren",
      "Wholesalers and distributors",
      "Grossistes et distributeurs"
    ),
    intro: L(
      "Cataloghi generali dei nostri principali grossisti di ferramenta, utensileria professionale, giardinaggio e casalinghi: se cerchi un articolo specifico, lo ordiniamo per te.",
      "Gesamtkataloge unserer wichtigsten Großhändler für Eisenwaren, Profi-Werkzeuge, Garten und Haushalt: Gesuchte Artikel bestellen wir gerne für Sie.",
      "General catalogues from our main hardware, professional tool, garden and homeware wholesalers: if you need a specific item, we can order it for you.",
      "Catalogues généraux de nos principaux grossistes en quincaillerie, outillage pro, jardin et maison : nous commandons sur demande l'article qu'il vous faut."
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
        slug: "malfatti-tacchini",
        name: "Malfatti & Tacchini",
        logo: "/images/brands/malfatti.jpg",
        badge: "order",
        desc: L(
          "Gruppo specializzato in sicurezza sul lavoro e ferramenta professionale con catalogo online consultabile e ordinabile da noi.",
          "Spezialist für Arbeitssicherheit und professionelle Eisenwaren mit Online-Katalog, Bestellung über uns.",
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
      {
        slug: "kaufgut",
        name: "Kaufgut",
        logo: "/images/brands/kaufgut.svg",
        badge: "order",
        desc: L(
          "Fornitore grossista specializzato in casalinghi, utensili da cucina, pasticceria, tavola e piccoli elettrodomestici ordinabili in negozio.",
          "Großhandelslieferant für Haushaltswaren, Küchenutensilien, Backzubehör, Tischkultur und Kleingeräte, im Laden bestellbar.",
          "Wholesale supplier of housewares, kitchen utensils, bakeware, tableware and small appliances available to order in store.",
          "Fournisseur grossiste en articles ménagers, ustensiles de cuisine, pâtisserie et arts de la table sur commande en magasin."
        ),
        keywords: "kaufgut fornitore grossista casalinghi cucina pasticceria eva forever bilance",
        links: [
          { label: L("Catalogo casalinghi e cucina", "Haushalts- & Küchenkatalog", "Housewares & kitchen catalogue", "Catalogue cuisine & maison"), url: "https://www.kaufgut.it/it/prodotti" },
        ],
      },
      {
        slug: "maniver",
        name: "Maniver",
        logo: "/images/brands/maniver.png",
        badge: "order",
        desc: L(
          "Distributore di articoli per giardinaggio, ferramenta, cordami, reti, teli e fai-da-te (Comignago, NO).",
          "Großhändler für Gartenbedarf, Eisenwaren, Seile, Netze, Planen und Heimwerkerartikel.",
          "Distributor of gardening supplies, hardware, ropes, nets, tarps and DIY products.",
          "Distributeur d'articles de jardinage, quincaillerie, cordages, filets, bâches et bricolage."
        ),
        keywords: "maniver grossista giardinaggio ferramenta cordami reti teli comignago",
        links: [
          { label: L("Catalogo giardinaggio e ferramenta", "Garten- & Eisenwarenkatalog", "Garden & hardware catalogue", "Catalogue jardin & quincaillerie"), url: "https://maniver.it/" },
        ],
      },
      {
        slug: "sicutool",
        name: "Sicutool",
        logo: "/images/brands/sicutool.png",
        badge: "order",
        desc: L(
          "Grande catalogo di utensileria professionale per officina, meccanica, industria e artigiani.",
          "Umfangreicher Katalog für Profi-Werkzeuge in Werkstatt, Mechanik, Industrie und Handwerk.",
          "Extensive catalogue of professional tools for workshops, mechanics, industry and trades.",
          "Grand catalogue d'outillage professionnel pour atelier, mécanique, industrie et artisans."
        ),
        keywords: "sicutool grossista utensileria professionale officina meccanica industria catalogo",
        links: [
          { label: L("Catalogo utensili Sicutool", "Sicutool Werkzeugkatalog", "Sicutool tools catalogue", "Catalogue outils Sicutool"), url: "https://www.sicutool.it/it-it/Catalogo" },
        ],
      },
      {
        slug: "abc-tools",
        name: "ABC Tools",
        badge: "order",
        desc: L(
          "Catalogo utensileria professionale, strumenti di misura, officina e ferramenta tecnica per professionisti.",
          "Katalog für Profi-Werkzeuge, Messtechnik, Werkstattbedarf und technische Eisenwaren.",
          "Professional tools, measuring instruments, workshop supplies and technical hardware catalogue.",
          "Catalogue d'outillage professionnel, mesure, atelier et quincaillerie technique."
        ),
        keywords: "abc tools grossista utensileria professionale officina misura ferramenta tecnica",
        links: [
          { label: L("Catalogo utensili ABC Tools", "ABC Tools Werkzeugkatalog", "ABC Tools catalogue", "Catalogue ABC Tools"), url: "https://www.abctools.it/it/prodotti.html" },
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
      "Molti marchi selezionati tra stufe, elettroutensili, elettrodomestici, cucina e ferramenta. Cerca un marchio, sfoglia i cataloghi ufficiali o scrivici per ordinare qualsiasi codice.",
      "Zahlreiche ausgewählte Marken für Öfen, Elektrowerkzeuge, Haushaltsgeräte, Küche und Eisenwaren. Marke suchen, offizielle Kataloge entdecken oder direkt bestellen.",
      "Many selected brands across stoves, power tools, appliances, cookware and hardware. Search a brand, browse official catalogues or message us to order any item.",
      "De nombreuses marques sélectionnées en poêles, outillage, électroménager, cuisine et quincaillerie. Cherchez une marque, feuilletez les catalogues officiels ou commandez sur demande."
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
      "Le Creuset ha scelto di puntare su boutique monomarca, outlet e vendita diretta, tagliando fuori i piccoli negozi indipendenti.",
      "Le Creuset setzt auf eigene Boutiquen, Outlets und Direktvertrieb und schließt viele kleine, unabhängige Fachgeschäfte aus.",
      "Le Creuset has shifted to monobrand boutiques, outlets and direct sales, cutting out small independent local shops.",
      "Le Creuset a choisi de miser sur ses boutiques monomarques, ses outlets et la vente directe, en écartant les petits commerces indépendants."
    ),
    cta: L(
      "Leggi perché",
      "Warum das so ist",
      "Read why",
      "Lire pourquoi"
    ),
  },
  seoTitle: L(
    "Perché i negozi locali non vendono più Le Creuset | Ferramenta Mosoni Domodossola",
    "Warum lokale Fachgeschäfte kein Le Creuset mehr führen | Ferramenta Mosoni",
    "Why local independent shops no longer sell Le Creuset | Ferramenta Mosoni",
    "Pourquoi les commerces locaux ne vendent plus Le Creuset | Ferramenta Mosoni"
  ),
  seoDesc: L(
    "Ferramenta Mosoni non è più rivenditore Le Creuset: ecco perché il marchio ha scelto boutique monomarca, outlet e vendita diretta tagliando fuori i piccoli negozi indipendenti.",
    "Ferramenta Mosoni ist kein Le-Creuset-Händler mehr: Warum die Marke auf eigene Boutiquen, Outlets und Direktvertrieb setzt und kleine Fachgeschäfte ausschließt.",
    "Ferramenta Mosoni is no longer a Le Creuset dealer: why the brand shifted to flagship boutiques, outlets and direct-to-consumer sales, sidelining independent local shops.",
    "Ferramenta Mosoni n'est plus revendeur Le Creuset : pourquoi la marque privilégie boutiques monomarques, outlets et vente directe au détriment des commerces indépendants."
  ),
  eyebrow: L("Aggiornamento distribuzione · Cucina", "Vertriebs-Info · Küche", "Retail update · Cookware", "Information distribution · Cuisine"),
  headline: L(
    "Perché non siamo più rivenditori Le Creuset",
    "Warum wir kein Le-Creuset-Händler mehr sind",
    "Why we are no longer a Le Creuset dealer",
    "Pourquoi nous ne sommes plus revendeur Le Creuset"
  ),
  lead: L(
    "Molti clienti continuano a chiederci le pentole in ghisa smaltata Le Creuset. Preferiamo dirlo chiaramente: non abbiamo smesso noi di credere nel prodotto, ma l'azienda ha scelto una strada che taglia fuori i piccoli negozi indipendenti.",
    "Viele Kunden fragen uns weiterhin nach den emaillierten Gusseisen-Töpfen von Le Creuset. Wir sagen es offen: Nicht wir haben das Produkt aufgegeben, sondern der Hersteller verfolgt eine Strategie, die kleine, unabhängige Fachgeschäfte ausschließt.",
    "Many customers still ask us for Le Creuset enamelled cast-iron cookware. We prefer to be direct: we did not choose to drop the product, the company chose a path that cuts out small independent shops.",
    "De nombreux clients nous demandent encore les cocottes en fonte émaillée Le Creuset. Autant le dire clairement : ce n'est pas nous qui avons renoncé au produit, mais la marque qui a choisi une voie qui écarte les petits commerces indépendants."
  ),
  sections: [
    {
      heading: L(
        "Dal negozio di fiducia alle boutique monomarca e alla vendita diretta",
        "Vom Fachgeschäft vor Ort zu eigenen Boutiquen und Direktvertrieb",
        "From local specialist shops to flagship boutiques and direct sales",
        "Du commerce de proximité aux boutiques monomarques et à la vente directe"
      ),
      paragraphs: [
        L(
          "Negli ultimi anni Le Creuset ha cambiato radicalmente modello commerciale in tutta Europa, passando dalla distribuzione tradizionale nei negozi specializzati a una strategia sempre più diretta (direct-to-consumer). Come dichiarato dalla stessa direzione retail del marchio, il focus oggi è su e-commerce ufficiale, boutique monomarca nelle grandi città, negozi nei villaggi outlet ed esclusive riservate ai grandi magazzini.",
          "In den letzten Jahren hat Le Creuset sein Geschäftsmodell in ganz Europa grundlegend umgestellt: weg vom klassischen Fachhandel hin zu einer immer stärkeren Direct-to-Consumer-Strategie. Wie das Retail-Management der Marke selbst erklärt, liegt der Schwerpunkt heute auf dem eigenen Online-Shop, Monobrand-Boutiquen in Großstädten, Outlet-Centern und Exklusivaktionen mit großen Warenhäusern.",
          "In recent years Le Creuset has reshaped its business model across Europe, moving away from traditional specialist wholesale toward a direct-to-consumer strategy. As the brand's own retail leadership has publicly stated, the priority today is its official e-commerce store, monobrand boutiques in major cities, outlet villages and exclusives with large department stores.",
          "Ces dernières années, Le Creuset a profondément transformé son modèle commercial en Europe, passant de la distribution traditionnelle en magasin spécialisé à une stratégie directe (direct-to-consumer). Comme l'indique sa propre direction retail, la priorité va désormais à la boutique en ligne officielle, aux boutiques monomarques dans les grandes villes, aux villages outlets et aux exclusivités dans les grands magasins."
        ),
        L(
          "In questo schema c'è sempre meno spazio per i negozi indipendenti e le attività storiche di provincia: realtà che per decenni hanno fatto conoscere il marchio, spiegando al banco come usare e curare la ghisa, e che oggi si vedono chiudere le forniture.",
          "In diesem Modell bleibt kaum noch Platz für unabhängige Fachgeschäfte und Traditionsbetriebe in der Provinz: Geschäfte, die die Marke über Jahrzehnte aufgebaut und den Kunden persönlich erklärt haben, wie Gusseisen genutzt und gepflegt wird, und denen heute einfach die Belieferung gestrichen wird.",
          "In that model there is less and less room for independent shops and historic local businesses: stores that spent decades introducing customers to the brand and explaining at the counter how to cook with and care for cast iron, and are now simply having their supply cut off.",
          "Dans ce schéma, il y a de moins en moins de place pour les commerces indépendants et les maisons historiques de province : des magasins qui ont fait connaître la marque pendant des décennies, en conseillant les clients au comptoir, et qui se voient aujourd'hui couper l'approvisionnement."
        ),
      ],
    },
    {
      heading: L(
        "Una logica che penalizza i territori e chi compra dal vivo",
        "Eine Logik, die Regionen und persönliche Beratung benachteiligt",
        "A model that sidelines local communities and in-person shopping",
        "Une logique qui pénalise les territoires et l'achat de proximité"
      ),
      paragraphs: [
        L(
          "Concentrare tutto sui propri canali permette a un marchio di controllare prezzi, margini, dati dei clienti ed edizioni limitate da collezione. Ma il rovescio della medaglia è evidente: si trasforma uno strumento da cucina nato per durare una vita in un prodotto da boutique o da comprare a distanza, svuotando il commercio di prossimità.",
          "Alles über eigene Kanäle zu bündeln, sichert einer Marke volle Kontrolle über Preise, Margen, Kundendaten und limitierte Sammlerfarben. Die Kehrseite liegt auf der Hand: Ein langlebiges Kochwerkzeug wird zum Boutique- und Versandprodukt gemacht, während der lokale Handel ausgehöhlt wird.",
          "Keeping sales inside directly owned channels gives a brand tighter control over prices, margins, customer data and limited-edition collector drops. The downside is clear: a tool built to last a lifetime is turned into a boutique or mail-order lifestyle item, hollowing out local retail.",
          "Tout concentrer sur ses propres canaux permet à une marque de contrôler prix, marges, données clients et éditions limitées de collection. Le revers de la médaille est clair : on transforme un ustensile conçu pour durer toute une vie en produit de boutique ou de vente à distance, au détriment du commerce local."
        ),
        L(
          "Per chi vive in Ossola, nelle valli o nella vicina Svizzera significa non poter più vedere e pesare una pentola dal vivo vicino a casa, né avere un negoziante in carne e ossa a cui chiedere un consiglio sincero prima o dopo l'acquisto.",
          "Für Menschen im Ossolatal, in den Tälern oder in der nahen Schweiz bedeutet das: Man kann einen Topf vor Ort weder in die Hand nehmen noch vergleichen und hat keinen Ansprechpartner vor Ort für ehrliche Beratung vor oder nach dem Kauf.",
          "For people living in the Ossola valley or nearby Switzerland, that means no longer being able to see and hold a pot in person near home, or talk to a real shopkeeper for honest advice before and after buying.",
          "Pour les habitants de l'Ossola, des vallées ou de la Suisse voisine, cela signifie ne plus pouvoir voir ni soupeser une cocotte près de chez soi, ni compter sur un commerçant pour un conseil sincère avant ou après l'achat."
        ),
      ],
    },
    {
      heading: L(
        "La nostra scelta",
        "Unsere Haltung",
        "Where we stand",
        "Notre choix"
      ),
      paragraphs: [
        L(
          "Da oltre un secolo lavoriamo con un principio semplice: vendere prodotti solidi, consigliarli dal vivo e restare un punto di riferimento anche dopo l'acquisto. Preferiamo continuare a investire tempo e spazio sui marchi che rispettano ancora il lavoro dei negozi indipendenti e il rapporto diretto con il cliente.",
          "Seit über einem Jahrhundert arbeiten wir nach einem einfachen Grundsatz: solide Produkte verkaufen, persönlich beraten und auch nach dem Kauf erreichbar bleiben. Deshalb investieren wir unsere Zeit und Ausstellungsfläche lieber in Marken, die unabhängige Fachgeschäfte und den direkten Kundenkontakt noch respektieren.",
          "For over a century we have worked by a simple principle: sell solid products, advise customers face to face, and remain a point of reference after the sale. We prefer to invest our time and shelf space in brands that still respect independent local shops and direct relationships with customers.",
          "Depuis plus d'un siècle, nous travaillons selon un principe simple : vendre des produits durables, conseiller en personne et rester disponibles après l'achat. Nous préférons consacrer notre temps et nos rayons aux marques qui respectent encore le travail des commerces indépendants et la relation directe avec le client."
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
  { name: "Beta", logo: "/images/brands/beta.png" },
  { name: "Fischer", logo: "/images/brands/fischer.svg" },
  { name: "Cisa", logo: "/images/brands/cisa.png" },
  { name: "Oleo-Mac", logo: "/images/brands/oleomac.png" },
  { name: "Ilsa", logo: "/images/brands/ilsa.png" },
  { name: "Kaufgut", logo: "/images/brands/kaufgut.svg" },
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
  { name: "Birra Ferrari", logo: "/images/brands/birra-ferrari.png" },
];
