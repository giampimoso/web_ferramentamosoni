/**
 * Dati per la landing page /tax-free/ (IT, DE, EN, FR) — Acquisti Tax-Free per residenti in Svizzera con STAMP.
 * Stile chiaro e concreto (ispirato a TermoMarketing): fatti chiave, 4 passaggi precisi, dogane vicine, FAQ, invito in negozio.
 */

export interface LocalizedText { it: string; de: string; en: string; fr: string }
const L = (it: string, de: string, en: string, fr: string): LocalizedText => ({ it, de, en, fr });

export const TAXFREE_UI = {
  meta: {
    title: L(
      "Acquisti Tax-Free per la Svizzera con STAMP — Ferramenta Mosoni Domodossola",
      "Tax-Free Einkaufen in Domodossola mit STAMP — Sofort ohne MwSt. | Ferramenta Mosoni",
      "Tax-Free Shopping in Domodossola with STAMP (Switzerland) — Ferramenta Mosoni",
      "Achats Tax-Free à Domodossola avec STAMP (Suisse) — Ferramenta Mosoni"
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
    "Se risiedi in Svizzera (o fuori dall'UE), in negozio a Domodossola usufruisci dello sconto immediato dell'IVA italiana tramite STAMP: niente attese per il rimborso e gestione digitale rapida alla cassa.",
    "Mit Wohnsitz in der Schweiz (oder außerhalb der EU) profitieren Sie bei uns in Domodossola vom sofortigen Abzug der italienischen MwSt. über STAMP — ohne Warten auf nachträgliche Rückerstattungen.",
    "If you live in Switzerland (or outside the EU), you get immediate Italian VAT deduction right at our checkout via STAMP — no waiting for post-purchase refunds.",
    "Si vous résidez en Suisse (ou hors UE), profitez en magasin à Domodossola de la déduction immédiate de la TVA italienne via STAMP : aucune attente de remboursement."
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
      value: "35 min" as string | LocalizedText,
      label: L("Da Briga / Visp tramite Passo del Sempione", "Ab Brig / Visp über den Simplonpass", "From Brig / Visp via Simplon Pass", "Depuis Brigue / Viège via le Simplon"),
    },
    {
      value: "50 min" as string | LocalizedText,
      label: L("Da Locarno / Ascona tramite Centovalli", "Ab Locarno / Ascona durch das Centovalli", "From Locarno / Ascona via Centovalli", "Depuis Locarno / Ascona via Centovalli"),
    },
  ],
  stepsEyebrow: L("Come funziona con STAMP", "So funktioniert es mit STAMP", "How it works with STAMP", "Comment ça marche avec STAMP"),
  stepsTitle: L(
    "Quattro passaggi chiari, dal negozio alla dogana",
    "Vier klare Schritte — vom Laden bis zum Zoll",
    "Four clear steps, from checkout to customs",
    "Quatre étapes claires, du magasin à la douane"
  ),
  stepsLead: L(
    "Usiamo il circuito STAMP proprio per evitare moduli cartacei complicati e lunghe attese per i rimborsi: prepariamo tutto noi alla cassa.",
    "Wir nutzen STAMP, damit Sie keine komplizierten Papierformulare ausfüllen und nicht wochenlang auf Rückerstattungen warten müssen.",
    "We use STAMP so you avoid paper refund forms and weeks of waiting: we handle the invoice right at checkout.",
    "Nous utilisons STAMP pour éviter les formulaires papier et les longues attentes de remboursement : nous préparons tout en caisse."
  ),
  steps: [
    {
      num: "01",
      tag: L("Prima o in negozio", "Vorab oder im Laden", "Before or in store", "Avant ou en magasin"),
      title: L("Porta documento e carta", "Ausweis & Karte mitbringen", "Bring ID & payment card", "Pièce d'identité & carte"),
      text: L(
        "Vieni in negozio con un documento d'identità (passaporto o carta d'identità svizzera) e una carta di pagamento. Puoi scaricare l'app STAMP prima di arrivare oppure configurarla con noi in 2 minuti alla cassa.",
        "Bringen Sie Ihren Ausweis (Schweizer Pass oder ID) und eine Zahlungskarte mit. Die STAMP-App können Sie vorab laden oder in 2 Minuten gemeinsam an der Kasse einrichten.",
        "Bring your ID (Swiss passport or ID card) and a payment card. You can download the STAMP app beforehand or set it up with us in 2 minutes at checkout.",
        "Venez avec une pièce d'identité suisse et une carte bancaire. Vous pouvez télécharger l'app STAMP avant de venir ou la configurer avec nous en 2 minutes en caisse."
      ),
    },
    {
      num: "02",
      tag: L("Alla cassa", "An der Kasse", "At checkout", "En caisse"),
      title: L("Paghi subito il prezzo senza IVA", "Sofort netto ohne MwSt. zahlen", "Pay the net VAT-free price", "Payez directement hors TVA"),
      text: L(
        "Emettiamo la fattura elettronica Tax-Free tramite STAMP. Paghi subito l'importo netto senza IVA italiana; STAMP registra solo una garanzia temporanea sull'IVA fino alla convalida doganale.",
        "Wir erstellen die elektronische Tax-Free-Rechnung über STAMP. Sie zahlen sofort den Nettobetrag ohne italienische MwSt.; STAMP hinterlegt lediglich eine vorübergehende MwSt.-Garantie bis zur Zollbestätigung.",
        "We issue the electronic Tax-Free invoice via STAMP. You immediately pay the net VAT-free amount; STAMP holds only a temporary VAT guarantee until customs validation.",
        "Nous émettons la facture électronique Tax-Free via STAMP. Vous réglez immédiatement le montant hors TVA ; STAMP applique uniquement une garantie temporaire jusqu'au visa douanier."
      ),
    },
    {
      num: "03",
      tag: L("Alla dogana italiana", "Am italienischen Zoll", "At Italian customs", "À la douane italienne"),
      title: L("Fai validare l'uscita dei beni", "Ausfuhr beim Zoll bestätigen", "Validate export at customs", "Validez la sortie en douane"),
      text: L(
        "Rientrando in Svizzera (entro 3 mesi dall'acquisto), fermati all'ufficio della Dogana Italiana con documento e merce ancora inutilizzata per il visto digitale della fattura — non servono chioschi di rimborso.",
        "Bei der Rückkehr in die Schweiz (innerhalb von 3 Monaten) zeigen Sie beim italienischen Zoll Ausweis und unbenutzte Ware für den digitalen Ausfuhrstempel — kein Refund-Schalter nötig.",
        "When returning to Switzerland (within 3 months), stop at Italian Customs with your ID and unused goods for digital invoice validation — no tax-refund kiosk needed.",
        "En rentrant en Suisse (sous 3 mois), présentez pièce d'identité et articles non utilisés à la douane italienne pour le visa numérique — aucun guichet de remboursement nécessaire."
      ),
    },
    {
      num: "04",
      tag: L("Completato", "Erledigt", "Done", "Terminé"),
      title: L("Sblocco automatico della garanzia", "Automatische Freigabe", "Automatic guarantee release", "Libération automatique"),
      text: L(
        "Appena la Dogana registra il visto digitale, STAMP approva la pratica e sblocca automaticamente la garanzia IVA. Ricorda poi la dichiarazione alla Dogana Svizzera secondo le franchigie vigenti.",
        "Sobald der Zoll den digitalen Stempel setzt, genehmigt STAMP den Vorgang und gibt die MwSt.-Garantie automatisch frei. Bitte beachten Sie anschließend die Schweizer Einfuhrbestimmungen.",
        "As soon as customs logs the digital stamp, STAMP approves the invoice and automatically releases the VAT guarantee. Then declare goods at Swiss Customs per current allowances.",
        "Dès que la douane enregistre le visa numérique, STAMP valide la facture et libère la garantie TVA automatiquement. Pensez ensuite à la déclaration en douane suisse selon les franchises."
      ),
    },
  ],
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
      dir: L("Direzione Vallese — Briga, Visp, Sion", "Richtung Wallis — Brig, Visp, Sitten", "Towards Valais — Brig, Visp, Sion", "Direction Valais — Brigue, Viège, Sion"),
      dist: L("~20 min da Domodossola", "~20 Min. ab Domodossola", "~20 min from Domodossola", "~20 min de Domodossola"),
    },
    {
      name: L("Ponte Ribellasca / Camedo (Val Vigezzo)", "Ponte Ribellasca / Camedo (Centovalli)", "Ponte Ribellasca / Camedo (Centovalli)", "Ponte Ribellasca / Camedo (Centovalli)"),
      dir: L("Direzione Ticino — Locarno, Ascona, Bellinzona", "Richtung Tessin — Locarno, Ascona, Bellinzona", "Towards Ticino — Locarno, Ascona, Bellinzona", "Direction Tessin — Locarno, Ascona, Bellinzone"),
      dist: L("~30 min da Domodossola", "~30 Min. ab Domodossola", "~30 min from Domodossola", "~30 min de Domodossola"),
    },
    {
      name: L("Piaggio Valmara / Brissago (Lago Maggiore)", "Piaggio Valmara / Brissago (Lago Maggiore)", "Piaggio Valmara / Brissago (Lake Maggiore)", "Piaggio Valmara / Brissago (Lac Majeur)"),
      dir: L("Direzione Ticino — Ascona, Locarno", "Richtung Tessin — Ascona, Locarno", "Towards Ticino — Ascona, Locarno", "Direction Tessin — Ascona, Locarno"),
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
        "Devo scaricare l'app STAMP prima di venire in negozio?",
        "Muss ich die STAMP-App schon vor dem Besuch herunterladen?",
        "Do I need to download the STAMP app before visiting?",
        "Dois-je télécharger l'app STAMP avant de venir ?"
      ),
      a: L(
        "È comodo farlo prima per risparmiare tempo, ma non è obbligatorio: possiamo guidarti noi in 2 minuti direttamente alla cassa in negozio.",
        "Vorab herunterladen spart ein paar Minuten, ist aber kein Muss: Wir helfen Ihnen in 2 Minuten direkt an der Kasse.",
        "Downloading it beforehand saves a couple of minutes, but it is not mandatory: we can walk you through it in 2 minutes at checkout.",
        "La télécharger avant fait gagner quelques minutes, mais ce n'est pas obligatoire : nous vous guidons en 2 minutes directement en caisse."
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
    "Via Romita 20 — a pochi passi dal centro storico e comodo da raggiungere dal Sempione o dalla Val Vigezzo. Passa in negozio e chiedi del Tax-Free con STAMP alla cassa.",
    "Via Romita 20 — wenige Schritte vom historischen Zentrum, bequem über den Simplon oder das Centovalli erreichbar. Fragen Sie an der Kasse einfach nach Tax-Free mit STAMP.",
    "Via Romita 20 — steps from the historic centre, easily reached from the Simplon Pass or Centovalli. Drop by and ask for STAMP Tax-Free at checkout.",
    "Via Romita 20 — à deux pas du centre historique, facilement accessible depuis le Simplon ou les Centovalli. Demandez simplement le Tax-Free STAMP en caisse."
  ),
  visitCtaHours: L("Orari e indicazioni", "Öffnungszeiten & Anfahrt", "Hours & directions", "Horaires et accès"),
  visitCtaCall: L("Chiama", "Anrufen", "Call", "Appeler"),
};
