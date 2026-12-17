/**
 * Dati per la landing page /tax-free/ (IT, DE, EN, FR). Acquisti Tax-Free per residenti in Svizzera con STAMP.
 */

export interface LocalizedText { it: string; de: string; en: string; fr: string }
const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export const TAXFREE_UI = {
  meta: {
    title: L(
      "Acquisti Tax-Free per la Svizzera con STAMP | Ferramenta Mosoni Domodossola",
      "Tax-Free Einkaufen in Domodossola mit STAMP | Ferramenta Mosoni",
      "Tax-Free Shopping in Domodossola with STAMP (Switzerland) | Ferramenta Mosoni",
      "Achats Tax-Free à Domodossola avec STAMP (Suisse) | Ferramenta Mosoni"
    ),
    desc: L(
      "Risiedi in Svizzera? Da Ferramenta Mosoni a Domodossola acquisti subito con lo sconto dell'IVA tramite STAMP: stufe, cucine Rizzoli, elettroutensili Makita e Bosch, robot Ambrogio e casalinghi.",
      "Wohnsitz in der Schweiz? Bei Ferramenta Mosoni in Domodossola kaufen Sie mit STAMP sofort ohne italienische MwSt.: Öfen, Rizzoli-Herde, Makita/Bosch-Werkzeuge, Ambrogio-Roboter und Haushaltswaren.",
      "Living in Switzerland? At Ferramenta Mosoni in Domodossola you shop VAT-free directly at checkout with STAMP: stoves, Rizzoli cookers, Makita/Bosch tools, Ambrogio robots and cookware.",
      "Résident en Suisse ? Chez Ferramenta Mosoni à Domodossola, payez immédiatement hors TVA italienne grâce à STAMP : poêles, cuisinières Rizzoli, outillage Makita/Bosch, robots Ambrogio et cuisine."
    ),
  },
  eyebrow: L("Tax-Free · Clienti dalla Svizzera", "Tax-Free · Kunden aus der Schweiz", "Tax-Free · Swiss Residents", "Tax-Free · Résidents suisses"),
  headline: L(
    "Acquisti Tax-Free a Domodossola: paghi subito senza IVA con STAMP",
    "Tax-Free einkaufen in Domodossola: sofort ohne MwSt. zahlen mit STAMP",
    "Tax-Free shopping in Domodossola: pay VAT-free at checkout with STAMP",
    "Achats Tax-Free à Domodossola : payez hors TVA en caisse avec STAMP"
  ),
  lead: L(
    "Se risiedi in Svizzera (o fuori dall'UE), in negozio a Domodossola usufruisci dello sconto immediato dell'IVA italiana tramite STAMP: niente attese per il rimborso e gestione rapida alla cassa.",
    "Mit Wohnsitz in der Schweiz (oder außerhalb der EU) profitieren Sie bei uns in Domodossola vom sofortigen Abzug der italienischen MwSt. über STAMP, ohne Warten auf nachträgliche Rückerstattungen.",
    "If you live in Switzerland (or outside the EU), you get immediate Italian VAT deduction right at our checkout via STAMP, with no waiting for post-purchase refunds.",
    "Si vous résidez en Suisse (ou hors UE), profitez en magasin à Domodossola de la déduction immédiate de la TVA italienne via STAMP, sans attente de remboursement."
  ),
  facts: [
    {
      value: L("Sconto dell'IVA", "MwSt.-Abzug", "VAT discount", "Remise de la TVA") as string | LocalizedText,
      label: L("IVA italiana scontata subito alla cassa", "Italienische MwSt. direkt an der Kasse abgezogen", "Italian VAT deducted at checkout", "TVA italienne déduite en caisse"),
      info: {
        trigger: L("Info calcolo (−18,04%)", "Berechnung (−18,04 %)", "How it's calculated (−18.04%)", "Détail calcul (−18,04 %)"),
        title: L(
          "Sconto effettivo sul prezzo di vendita: −18,04%",
          "Effektiver Rabatt auf den Verkaufspreis: −18,04 %",
          "Effective discount on retail price: −18.04%",
          "Remise réelle sur le prix affiché : −18,04 %"
        ),
        body: L(
          "L'IVA del 22% è già inclusa nel prezzo esposto (imponibile + 22%). Scorporandola (prezzo ÷ 1,22), lo sconto reale sul prezzo di vendita è del 18,04% (es. su 122 € paghi 100 €).",
          "Die italienische MwSt. von 22 % ist im Verkaufspreis bereits enthalten (Netto + 22 %). Beim Herausrechnen (Preis ÷ 1,22) beträgt der reale Rabatt 18,04 % (z. B. 100 € statt 122 €).",
          "Italian 22% VAT is already included in the shelf price (net + 22%). Removing it (price ÷ 1.22) gives a real discount of 18.04% off the retail price (e.g. €100 instead of €122).",
          "La TVA italienne de 22 % est déjà comprise dans le prix affiché (HT + 22 %). En la retirant (prix ÷ 1,22), la remise réelle sur le prix de vente est de 18,04 % (ex. 100 € au lieu de 122 €)."
        ),
      },
    },
    {
      value: "70,01 €" as string | LocalizedText,
      label: L("Spesa minima IVA inclusa (uso personale)", "Mindesteinkauf inkl. MwSt. (Privatgebrauch)", "Minimum spend incl. VAT (personal use)", "Achat minimum TTC (usage personnel)"),
    },
    {
      value: "20 min" as string | LocalizedText,
      label: L("Dal confine svizzero di Iselle / Gondo", "Ab der Schweizer Grenze Iselle / Gondo", "From Iselle / Gondo Swiss border", "Depuis la frontière Iselle / Gondo"),
    },
    {
      value: "30 min" as string | LocalizedText,
      label: L("Dal confine di Ponte Ribellasca (Centovalli)", "Ab der Grenze Ponte Ribellasca (Centovalli)", "From Ponte Ribellasca border (Centovalli)", "Depuis la frontière Ponte Ribellasca"),
    },
  ],
  stepsEyebrow: L("Come funziona con STAMP", "So funktioniert es mit STAMP", "How it works with STAMP", "Comment ça marche avec STAMP"),
  stepsTitle: L(
    "Quattro passaggi semplici, dal negozio alla dogana",
    "Vier einfache Schritte, vom Laden bis zum Zoll",
    "Four simple steps, from checkout to customs",
    "Quatre étapes simples, du magasin à la douane"
  ),
  stepsLead: L(
    "Con STAMP niente moduli cartacei: basta il tuo cellulare e facciamo tutto insieme alla cassa in pochi minuti.",
    "Mit STAMP brauchen Sie keine Papierformulare: Ihr Handy genügt, den Rest erledigen wir in wenigen Minuten an der Kasse.",
    "With STAMP there are no paper forms: your mobile phone is all you need, and we handle everything at checkout in minutes.",
    "Avec STAMP, pas de formulaires papier : votre téléphone suffit et nous préparons tout en caisse en quelques minutes."
  ),
  steps: [
    {
      num: "01",
      tag: L("Cosa portare", "Was Sie brauchen", "What to bring", "À apporter"),
      title: L("Cellulare, documento e carta", "Handy, Ausweis & Karte", "Phone, ID & payment card", "Téléphone, pièce d'identité & carte"),
      text: L(
        "Bastano il tuo numero di cellulare (per ricevere l'SMS di STAMP), un documento d'identità svizzero e una carta di credito o debito.",
        "Es reichen Ihre Handynummer (für die STAMP-SMS), ein Schweizer Ausweis und eine Kredit- oder Debitkarte.",
        "Just your mobile number (to receive the STAMP SMS), a Swiss ID or passport, and a credit or debit card.",
        "Il suffit de votre numéro de téléphone (pour le SMS STAMP), d'une pièce d'identité suisse et d'une carte bancaire."
      ),
    },
    {
      num: "02",
      tag: L("Alla cassa", "An der Kasse", "At checkout", "En caisse"),
      title: L("Paghi subito senza IVA", "Sofort ohne MwSt. zahlen", "Pay VAT-free right away", "Payez directement hors TVA"),
      text: L(
        "Emettiamo la fattura elettronica Tax-Free direttamente in negozio. Paghi subito l'importo senza IVA (oltre alla piccola commissione STAMP); sulla carta resta solo una garanzia temporanea, senza addebito.",
        "Wir erstellen die digitale Tax-Free-Rechnung direkt an der Kasse. Sie zahlen sofort netto ohne MwSt. (zuzüglich kleiner STAMP-Gebühr); auf der Karte wird nur eine vorübergehende Garantie vorgemerkt.",
        "We issue the electronic Tax-Free invoice right at checkout. You pay the VAT-free amount immediately (plus a small STAMP service fee); only a temporary, uncharged guarantee is held on your card.",
        "Nous émettons la facture électronique Tax-Free en caisse. Vous réglez tout de suite hors TVA (plus de petits frais STAMP) ; seule une garantie temporaire sans débit est enregistrée sur votre carte."
      ),
    },
    {
      num: "03",
      tag: L("Alla dogana italiana", "Am italienischen Zoll", "At Italian customs", "À la douane italienne"),
      title: L("Mostra la fattura al confine", "Rechnung am Zoll vorzeigen", "Show the invoice at the border", "Présentez la facture à la frontière"),
      text: L(
        "Rientrando in Svizzera (entro 3 mesi), fermati alla Dogana Italiana con documento, fattura e merce ancora inutilizzata per il visto digitale. Nessuna coda agli uffici di rimborso.",
        "Bei der Rückkehr in die Schweiz (innerhalb von 3 Monaten) zeigen Sie am italienischen Zoll Ausweis, Rechnung und unbenutzte Ware für die digitale Bestätigung. Kein Anstehen an Refund-Schaltern.",
        "When returning to Switzerland (within 3 months), stop at Italian Customs with your ID, invoice and unused goods for digital validation. No queues at refund desks.",
        "En rentrant en Suisse (sous 3 mois), présentez pièce d'identité, facture et articles non utilisés à la douane italienne pour le visa numérique. Aucune file aux guichets de remboursement."
      ),
    },
    {
      num: "04",
      tag: L("Fatto", "Fertig", "Done", "Terminé"),
      title: L("Sblocco automatico", "Automatische Freigabe", "Automatic release", "Libération automatique"),
      text: L(
        "Appena la dogana registra il visto digitale, STAMP ti avvisa e sblocca automaticamente la garanzia sulla carta. Ricorda poi la dichiarazione alla Dogana Svizzera secondo le franchigie vigenti.",
        "Sobald der Zoll den Stempel digital erfasst, informiert STAMP Sie und gibt die Garantie automatisch frei. Beachten Sie anschließend die Schweizer Einfuhrfreigrenzen.",
        "As soon as customs logs the digital stamp, STAMP notifies you and automatically releases the card guarantee. Then declare goods at Swiss Customs according to current allowances.",
        "Dès que la douane enregistre le visa numérique, STAMP vous prévient et libère la garantie automatiquement. Pensez ensuite à la déclaration en douane suisse selon les franchises."
      ),
    },
  ],
  stampRef: {
    url: L(
      "https://askforstamp.com/it-it/solutions/for-shoppers",
      "https://askforstamp.com/solutions/for-shoppers",
      "https://askforstamp.com/solutions/for-shoppers",
      "https://askforstamp.com/solutions/for-shoppers"
    ),
    text: L(
      "Servizio Tax-Free ufficiale gestito con STAMP: consulta il sito per tutti i dettagli, le commissioni e l'app facoltativa.",
      "Offizieller Tax-Free-Service mit STAMP: Alle Details, Gebühren und die optionale App finden Sie direkt auf der STAMP-Website.",
      "Official Tax-Free service powered by STAMP: visit the STAMP website for full details, fees and the optional app.",
      "Service Tax-Free officiel géré avec STAMP : consultez le site STAMP pour tous les détails, les frais et l'application facultative."
    ),
    cta: L("Scopri STAMP", "Zu STAMP", "Visit STAMP", "Découvrir STAMP"),
  },
  customsEyebrow: L("Valichi doganali vicini", "Nahegelegene Grenzübergänge", "Nearby border crossings", "Postes-frontières proches"),
  customsTitle: L(
    "Dove effettuare il visto doganale rientrando in Svizzera",
    "Wo Sie auf dem Rückweg die Zollbestätigung erhalten",
    "Where to get customs validation on your way back",
    "Où faire valider votre facture en rentrant en Suisse"
  ),
  customs: [
    {
      name: L("Iselle / Gondo (Passo del Sempione)", "Iselle / Gondo (Simplonpass)", "Iselle / Gondo (Simplon Pass)", "Iselle / Gondo (Col du Simplon)"),
      dir: L("Direzione Vallese: Briga, Visp, Sion", "Richtung Wallis: Brig, Visp, Sitten", "Towards Valais: Brig, Visp, Sion", "Direction Valais : Brigue, Viège, Sion"),
      dist: L("~20 min da Domodossola", "~20 Min. ab Domodossola", "~20 min from Domodossola", "~20 min de Domodossola"),
    },
    {
      name: L("Ponte Ribellasca / Camedo (Val Vigezzo)", "Ponte Ribellasca / Camedo (Centovalli)", "Ponte Ribellasca / Camedo (Centovalli)", "Ponte Ribellasca / Camedo (Centovalli)"),
      dir: L("Direzione Ticino: Locarno, Ascona, Bellinzona", "Richtung Tessin: Locarno, Ascona, Bellinzona", "Towards Ticino: Locarno, Ascona, Bellinzona", "Direction Tessin : Locarno, Ascona, Bellinzone"),
      dist: L("~30 min da Domodossola", "~30 Min. ab Domodossola", "~30 min from Domodossola", "~30 min de Domodossola"),
    },
    {
      name: L("Piaggio Valmara / Brissago (Lago Maggiore)", "Piaggio Valmara / Brissago (Lago Maggiore)", "Piaggio Valmara / Brissago (Lake Maggiore)", "Piaggio Valmara / Brissago (Lac Majeur)"),
      dir: L("Direzione Ticino: Ascona, Locarno", "Richtung Tessin: Ascona, Locarno", "Towards Ticino: Ascona, Locarno", "Direction Tessin : Ascona, Locarno"),
      dist: L("~45 min da Domodossola", "~45 Min. ab Domodossola", "~45 min from Domodossola", "~45 min de Domodossola"),
    },
  ],
  popularEyebrow: L("Cosa scelgono i clienti dalla Svizzera", "Beliebt bei Schweizer Kunden", "Popular with Swiss customers", "Les plus demandés par nos clients suisses"),
  popularTitle: L(
    "I reparti più convenienti con il Tax-Free",
    "Besonders attraktive Bereiche mit Tax-Free",
    "Most popular departments for Tax-Free shopping",
    "Les rayons les plus avantageux en Tax-Free"
  ),
  popularItems: [
    {
      title: L("Stufe e cucine a legna", "Öfen & Holzherde", "Stoves & wood cookers", "Poêles & cuisinières à bois"),
      sub: "La Nordica · Extraflame, Rizzoli Cucine",
      route: "cataloghi" as const,
    },
    {
      title: L("Forni pizza & barbecue", "Pizzaöfen & Grills", "Pizza ovens & BBQs", "Fours à pizza & barbecues"),
      sub: "Fontana Forni, Ooni",
      route: "cataloghi" as const,
    },
    {
      title: L("Elettroutensili & giardino", "Elektrowerkzeuge & Garten", "Power tools & garden", "Outillage & jardin"),
      sub: "Makita, Bosch, Ryobi, Kärcher, Ambrogio Robot",
      route: "prodotti" as const,
    },
    {
      title: L("Pentole & casa Made in Italy", "Kochgeschirr Made in Italy", "Made-in-Italy cookware", "Cuisine Made in Italy"),
      sub: "Pentole Agnelli, Lagostina, Bialetti, Victorinox",
      route: "cataloghi" as const,
    },
  ],
  faqEyebrow: L("Domande frequenti", "Häufige Fragen", "FAQ", "Questions fréquentes"),
  faqTitle: L(
    "Domande pratiche sul Tax-Free con STAMP",
    "Praktische Fragen zu Tax-Free mit STAMP",
    "Practical questions about Tax-Free with STAMP",
    "Questions pratiques sur le Tax-Free avec STAMP"
  ),
  faqs: [
    {
      q: L(
        "Qual è l'importo minimo per fare il Tax-Free in Italia?",
        "Wie hoch ist der Mindestbetrag für Tax-Free in Italien?",
        "What is the minimum purchase amount for Tax-Free in Italy?",
        "Quel est le montant minimum pour le Tax-Free en Italie ?"
      ),
      a: L(
        "La soglia di legge in Italia è di 70,01 € IVA inclusa sullo stesso scontrino/fattura, per beni destinati a uso personale o familiare portati fuori dall'UE entro 3 mesi.",
        "Die gesetzliche Mindestgrenze in Italien liegt bei 70,01 € inkl. MwSt. auf derselben Rechnung für Waren zum persönlichen Gebrauch bei Ausfuhr innerhalb von 3 Monaten.",
        "The legal threshold in Italy is €70.01 including VAT on a single invoice, for personal/family-use goods taken out of the EU within 3 months.",
        "Le seuil légal en Italie est de 70,01 € TTC sur une même facture, pour des biens à usage personnel sortis de l'UE sous 3 mois."
      ),
    },
    {
      q: L(
        "Devo scaricare un'app per usare STAMP?",
        "Muss ich für STAMP eine App herunterladen?",
        "Do I need to download an app to use STAMP?",
        "Dois-je télécharger une application pour utiliser STAMP ?"
      ),
      a: L(
        "No, non serve scaricare nessuna app: bastano il tuo cellulare per ricevere l'SMS, un documento d'identità e una carta. Prepariamo tutto noi alla cassa in un paio di minuti.",
        "Nein, eine App ist nicht nötig: Es reichen Ihr Handy für die SMS, ein Ausweis und eine Karte. Wir erledigen alles in wenigen Minuten an der Kasse.",
        "No app is required: you only need your mobile phone to receive an SMS, an ID and a payment card. We set everything up for you at checkout in a couple of minutes.",
        "Non, aucune application n'est nécessaire : votre téléphone pour recevoir le SMS, une pièce d'identité et une carte suffisent. Nous préparons tout en caisse en deux minutes."
      ),
    },
    {
      q: L(
        "Posso pagare in negozio e ritirare una stufa o un elettroutensile in giornata?",
        "Kann ich im Laden bezahlen und die Ware direkt mitnehmen?",
        "Can I pay in store and take my purchase home the same day?",
        "Puis-je payer en magasin et repartir avec mes achats le jour même ?"
      ),
      a: L(
        "Sì per tutti gli articoli disponibili in pronta consegna. Per modelli particolari su ordinazione (es. cucine Rizzoli o stufe specifiche), ti consigliamo di passare in negozio o chiamarci prima per verificare i tempi di arrivo.",
        "Ja, für alle lagernden Artikel. Bei Sonderbestellungen (z. B. bestimmte Rizzoli-Herde oder Öfen) kommen Sie am besten kurz vorbei oder rufen vorab an, um die Lieferzeit abzustimmen.",
        "Yes for all in-stock items. For special-order models (e.g. specific Rizzoli cookers or stoves), stop by or call us beforehand to confirm lead times.",
        "Oui pour tous les articles en stock. Pour les commandes spéciales (ex. cuisinières Rizzoli ou poêles précis), passez nous voir ou appelez avant pour confirmer le délai."
      ),
    },
  ],
  visitTitle: L(
    "Ti aspettiamo nel centro di Domodossola",
    "Wir freuen uns auf Ihren Besuch in Domodossola",
    "Visit us in central Domodossola",
    "Nous vous attendons au centre de Domodossola"
  ),
  visitLead: L(
    "Via Romita 20, nel centro di Domodossola, con largo posteggio disponibile e comodo da raggiungere dal Sempione o dalla Val Vigezzo. Passa in negozio e chiedi del Tax-Free con STAMP alla cassa.",
    "Via Romita 20 im Zentrum von Domodossola, mit großem Parkplatz und bequem über den Simplon oder das Centovalli erreichbar. Fragen Sie an der Kasse einfach nach Tax-Free mit STAMP.",
    "Via Romita 20 in central Domodossola, with spacious parking available and easily reached from the Simplon Pass or Centovalli. Drop by and ask for STAMP Tax-Free at checkout.",
    "Via Romita 20 au centre de Domodossola, avec un grand parking disponible et un accès facile depuis le Simplon ou les Centovalli. Demandez simplement le Tax-Free STAMP en caisse."
  ),
  visitCtaHours: L("Orari e indicazioni", "Öffnungszeiten & Anfahrt", "Hours & directions", "Horaires et accès"),
  visitCtaCall: L("Chiama", "Anrufen", "Call", "Appeler"),
};
