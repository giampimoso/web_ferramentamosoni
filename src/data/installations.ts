/**
 * Dati per la pagina /installazioni/ (stile editoriale chiaro, in-store first).
 *
 * COME AGGIUNGERE LE TUE DIDASCALIE SEO:
 * Compila `location` (es. "Domodossola (VB)") e `caption` (es. "Cucina a legna Rizzoli con nuova canna fumaria inox")
 * sulle foto qui sotto: appariranno automaticamente sotto l'immagine e nell'attributo alt per Google!
 * Se restano vuoti (""), la foto viene mostrata pulita senza didascalia.
 */

export interface LocalizedText { it: string; de: string; en: string; fr: string }
const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export interface GalleryPhoto {
  img: string;
  /** Comune (es. "Domodossola (VB)") — opzionale, compilabile da te */
  location?: string;
  /** Didascalia SEO breve (es. "Stufa a pellet La Nordica con risanamento canna fumaria") */
  caption?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { img: "/images/gallery-11.jpg", location: "", caption: "" },
  { img: "/images/gallery-12.jpg", location: "", caption: "" },
  { img: "/images/gallery-13.jpg", location: "", caption: "" },
  { img: "/images/gallery-14.jpg", location: "", caption: "" },
  { img: "/images/gallery-01.jpg", location: "", caption: "" },
  { img: "/images/gallery-02.jpg", location: "", caption: "" },
  { img: "/images/gallery-03.jpg", location: "", caption: "" },
  { img: "/images/gallery-06.jpg", location: "", caption: "" },
  { img: "/images/gallery-07.jpg", location: "", caption: "" },
  { img: "/images/gallery-08.jpg", location: "", caption: "" },
  { img: "/images/gallery-09.jpg", location: "", caption: "" },
  { img: "/images/gallery-10.jpg", location: "", caption: "" },
  { img: "/images/gallery-15.jpg", location: "", caption: "" },
  { img: "/images/gallery-16.jpg", location: "", caption: "" },
  { img: "/images/gallery-17.jpg", location: "", caption: "" },
  { img: "/images/gallery-18.jpg", location: "", caption: "" },
  { img: "/images/gallery-19.jpg", location: "", caption: "" },
  { img: "/images/gallery-20.jpg", location: "", caption: "" },
  { img: "/images/gallery-21.jpg", location: "", caption: "" },
];

/** Comuni principali della Val d'Ossola in cui operiamo regolarmente */
export const OSSOLA_TOWNS = [
  "Domodossola",
  "Villadossola",
  "Crevoladossola",
  "Masera",
  "Montecrestese",
  "Trontano",
  "Beura-Cardezza",
  "Piedimulera",
  "Pieve Vergonte",
  "Vogogna",
  "Premosello-Chiovenda",
  "Varzo",
  "Crodo",
  "Baceno",
  "Santa Maria Maggiore",
  "Malesco",
  "Antrona Schieranco",
  "Macugnaga",
];

export const INSTALLATIONS_UI = {
  stepsEyebrow: L("Come lavoriamo", "So arbeiten wir", "How we work", "Notre méthode"),
  stepsTitle: L(
    "Dalla scelta in negozio alla prima accensione",
    "Von der Beratung im Laden bis zur ersten Inbetriebnahme",
    "From in-store advice to certified commissioning",
    "Du conseil en magasin à la première mise en service"
  ),
  stepsLead: L(
    "Preferiamo incontrarti di persona in negozio a Domodossola: è il modo più semplice e preciso per capire cosa serve davvero alla tua casa.",
    "Am liebsten beraten wir Sie persönlich in unserem Geschäft in Domodossola, der einfachste und genaueste Weg zur richtigen Lösung.",
    "We prefer to meet you in person at our Domodossola store: it is the simplest, most reliable way to find the right solution for your home.",
    "Nous privilégions l'accueil en magasin à Domodossola : c'est la façon la plus simple et fiable de trouver la solution adaptée à votre logement."
  ),
  steps: [
    {
      num: "01",
      tag: L("In negozio", "Im Laden", "In store", "En magasin"),
      title: L("Passa in Via Romita 20", "Besuchen Sie uns in der Via Romita 20", "Visit us at Via Romita 20", "Passez Via Romita 20"),
      text: L(
        "Vediamo insieme stufe a legna e pellet, termostufe, cucine economiche a legna e termocucine, valutiamo gli ambienti da scaldare e scegliamo il modello più adatto.",
        "Wir schauen uns Holz- und Pelletöfen, wasserführende Öfen, Holzherde und Zentralheizungsherde gemeinsam an, besprechen Ihre Räume und wählen das passende Modell.",
        "We look at wood and pellet stoves, hydro stoves, wood cookers and thermo-cookers together, discuss your rooms and narrow down the right model.",
        "Nous voyons ensemble poêles à bois et granulés, thermopoêles, cuisinières à bois et thermocuisinières, évaluons vos pièces et choisissons le modèle adapté."
      ),
    },
    {
      num: "02",
      tag: L("A casa tua", "Vor Ort", "On site", "Sur place"),
      title: L("Verifica tecnica e canna fumaria", "Technische Prüfung & Schornstein", "Site check & flue inspection", "Visite technique & conduit"),
      text: L(
        "Controlliamo la canna fumaria esistente, le misure e il percorso fumi per valutare se serve intubare o posare un nuovo sistema inox.",
        "Wir prüfen den vorhandenen Schornstein, Maße und Abgasführung, ob Sanierung oder neuer Edelstahlschornstein nötig ist.",
        "We inspect your existing chimney, measurements and flue path to see whether relining or a new stainless flue is needed.",
        "Nous vérifions le conduit existant, les dimensions et l'évacuation pour savoir s'il faut tuber ou poser un conduit inox."
      ),
    },
    {
      num: "03",
      tag: L("Chiarezza", "Transparenz", "Clarity", "Transparence"),
      title: L("Preventivo chiaro voce per voce", "Klares, detailliertes Angebot", "Clear itemised quote", "Devis détaillé poste par poste"),
      text: L(
        "Ti consegnamo un preventivo dettagliato con stufa, canna fumaria e installazione, così decidi con calma senza sorprese.",
        "Sie erhalten ein transparentes Angebot mit Ofen, Schornstein und Montage, ohne versteckte Kosten.",
        "You receive a clear quote covering stove, flue system and installation so you can decide comfortably with no surprises.",
        "Vous recevez un devis précis incluant poêle, conduit et pose, pour décider sereinement sans mauvaise surprise."
      ),
    },
    {
      num: "04",
      tag: L("Certificato", "Zertifiziert", "Certified", "Certifié"),
      title: L("Installazione, collaudo e documenti", "Montage, Abnahme & Dokumente", "Installation & certification", "Pose, mise en service & suivi"),
      text: L(
        "Installazione a norma UNI 10683 con tecnico abilitato lettera C (DM 37/08), prima accensione con spiegazione d'uso, dichiarazione di conformità e registrazione del libretto d'impianto.",
        "Fachgerechte Montage nach UNI 10683 durch zertifizierten Techniker (DM 37/08 Buchst. C), Erstinbetriebnahme mit Einweisung, Konformitätserklärung und Registrierung des Anlagenbuchs.",
        "Installation to UNI 10683 standards by a certified Letter C technician (DM 37/08), first ignition and handover, declaration of conformity and plant booklet registration.",
        "Pose conforme UNI 10683 par un technicien habilité lettre C (DM 37/08), première mise en service, déclaration de conformité et enregistrement du livret d'installation."
      ),
    },
  ],
  zonesEyebrow: L("Dove operiamo", "Einsatzgebiet", "Service area", "Zone d'intervention"),
  zonesTitle: L(
    "Installazioni in tutta la Val d'Ossola",
    "Installationen im gesamten Ossolatal",
    "Installations across the Ossola Valley",
    "Installations dans toute la vallée d'Ossola"
  ),
  zonesLead: L(
    "Lavoriamo quotidianamente a Domodossola e in tutti i comuni della Val d'Ossola; su richiesta interveniamo anche nel resto della provincia del Verbano-Cusio-Ossola.",
    "Wir arbeiten täglich in Domodossola und allen Gemeinden des Ossolatals; auf Anfrage auch im übrigen Gebiet der Provinz Verbano-Cusio-Ossola.",
    "We work daily in Domodossola and throughout the Ossola Valley; on request we also serve the wider Verbano-Cusio-Ossola province.",
    "Nous intervenons au quotidien à Domodossola et dans toutes les communes de la vallée d'Ossola, et sur demande dans le reste de la province du VCO."
  ),
  zonesNote: L(
    "E su richiesta anche nel resto della provincia del VCO.",
    "Und auf Anfrage auch im übrigen Gebiet der Provinz VCO.",
    "And on request across the wider VCO province.",
    "Et sur demande dans le reste de la province du VCO."
  ),
  faqEyebrow: L("Domande frequenti", "Häufige Fragen", "FAQ", "Questions fréquentes"),
  faqTitle: L(
    "Quello che ci chiedono più spesso prima di installare",
    "Häufige Fragen vor dem Einbau",
    "Common questions before installing a stove",
    "Questions fréquentes avant l'installation"
  ),
  faqs: [
    {
      q: L(
        "Come faccio a sapere quale stufa è adatta alla mia casa?",
        "Wie finde ich heraus, welcher Ofen zu meinem Haus passt?",
        "How do I know which stove is right for my home?",
        "Comment savoir quel poêle convient à ma maison ?"
      ),
      a: L(
        "Il modo più veloce è passare in negozio a Domodossola in Via Romita 20: con una piantina o le misure indicative delle stanze valutiamo subito potenza, combustibile (legna o pellet) e modelli adatti.",
        "Am einfachsten kommen Sie in der Via Romita 20 in Domodossola vorbei: Mit den ungefähren Raummaßen klären wir sofort Leistung, Brennstoff (Holz oder Pellet) und passende Modelle.",
        "The easiest way is to stop by our store at Via Romita 20 in Domodossola: with approximate room sizes we immediately advise on output, fuel (wood or pellet) and suitable models.",
        "Le plus simple est de passer en magasin Via Romita 20 à Domodossola : avec les dimensions approximatives de vos pièces, nous définissons puissance, combustible et modèles."
      ),
    },
    {
      q: L(
        "Vi occupate anche della canna fumaria?",
        "Kümmern Sie sich auch um den Schornstein?",
        "Do you also handle the flue and chimney system?",
        "Vous occupez-vous aussi du conduit de fumée ?"
      ),
      a: L(
        "Sì: forniamo e installiamo canne fumarie certificate (anche sistemi inox coibentati De Marinis) e verifichiamo se la canna fumaria esistente è idonea o va risanata tramite intubamento.",
        "Ja: Wir liefern und montieren zertifizierte Schornsteinsysteme (u. a. De Marinis Edelstahl) und prüfen, ob Ihr bestehender Kamin geeignet ist oder saniert werden muss.",
        "Yes: we supply and install certified stainless-steel flue systems (including De Marinis insulated flues) and check whether your existing chimney is suitable or requires relining.",
        "Oui : nous fournissons et posons des conduits de fumée certifiés (dont De Marinis inox isolé) et vérifions si votre conduit existant doit être tubé."
      ),
    },
    {
      q: L(
        "Seguite anche le pratiche per il Conto Termico?",
        "Unterstützen Sie auch beim Conto Termico?",
        "Do you help with Conto Termico incentives?",
        "Accompagnez-vous les démarches Conto Termico ?"
      ),
      a: L(
        "Sì, quando sostituisci una vecchia stufa o camino con un nuovo modello certificato 5 Stelle (La Nordica · Extraflame, Rizzoli), ti spieghiamo in negozio i requisiti e ti seguiamo nell'accesso all'incentivo.",
        "Ja, beim Austausch eines alten Ofens durch ein zertifiziertes 5-Sterne-Modell (La Nordica · Extraflame, Rizzoli) beraten wir Sie im Laden zu allen Voraussetzungen.",
        "Yes, when replacing an old stove or fireplace with a certified 5-Star model (La Nordica · Extraflame, Rizzoli), we explain eligibility in store and guide you through the incentive.",
        "Oui, lors du remplacement d'un ancien poêle par un modèle certifié 5 étoiles (La Nordica · Extraflame, Rizzoli), nous vous expliquons les conditions en magasin."
      ),
    },
  ],
  visitEyebrow: L("Inizia dal negozio", "Starten Sie im Laden", "Start in store", "Commencez en magasin"),
  visitTitle: L(
    "Passa a trovarci in Via Romita 20 a Domodossola",
    "Besuchen Sie uns in der Via Romita 20 in Domodossola",
    "Visit us at Via Romita 20 in Domodossola",
    "Passez nous voir Via Romita 20 à Domodossola"
  ),
  visitLead: L(
    "Senza moduli complicati: vieni in negozio, guarda dal vivo i modelli esposti e parliamone di persona. Se preferisci puoi anche chiamarci prima di passare.",
    "Ohne komplizierte Online-Formulare: Kommen Sie vorbei, schauen Sie sich die Modelle direkt an und wir besprechen alles persönlich.",
    "No complicated online forms: drop by the store, see the models in person and talk directly with our team. You can also call us before visiting.",
    "Sans formulaires compliqués : venez en magasin voir les modèles exposés et discutons de votre projet de vive voix."
  ),
  visitCtaHours: L("Orari e indicazioni", "Öffnungszeiten & Anfahrt", "Hours & directions", "Horaires et accès"),
  visitCtaCall: L("Chiama", "Anrufen", "Call", "Appeler"),
  galleryShowAll: L(
    "Mostra tutte le {count} foto",
    "Alle {count} Fotos anzeigen",
    "Show all {count} photos",
    "Afficher les {count} photos"
  ),
  galleryShowLess: L(
    "Mostra meno foto",
    "Weniger Fotos anzeigen",
    "Show fewer photos",
    "Afficher moins de photos"
  ),
};
