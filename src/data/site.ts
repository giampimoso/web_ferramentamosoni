/* Dati generali dell'attività — modificare qui, vale per tutte le lingue. */

export const CONTACT = {
  name: "Ferramenta Mosoni Remigio srl",
  phoneDisplay: "0324 242959",
  phone: "+39324242959",
  whatsapp: "39324242959",
  email: "ferramenta.mosoni@cpn.it",
  address: "Via Romita 20, 28845 Domodossola (VB)",
  mapsQuery: "46.118554,8.286626",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=46.118554,8.286626",
  facebook: "https://www.facebook.com/ferramentamosoni",
  piva: "00114160039",
  // Endpoint Formspree per ricevere i messaggi del form via email.
  // Registrati gratis su formspree.io e incolla qui l'URL del form, es.:
  // "https://formspree.io/f/xxxxxxx"
  formspreeEndpoint: "",
};

/* Orari di apertura (jsDay: 0 = domenica … 6 = sabato).
   VERIFICARE gli orari reali — questi sono valori indicativi. */
export const HOURS: { jsDay: number; intervals: [string, string][] }[] = [
  { jsDay: 0, intervals: [] },
  { jsDay: 1, intervals: [["08:30", "12:30"], ["15:00", "19:00"]] },
  { jsDay: 2, intervals: [["08:30", "12:30"], ["15:00", "19:00"]] },
  { jsDay: 3, intervals: [["08:30", "12:30"], ["15:00", "19:00"]] },
  { jsDay: 4, intervals: [["08:30", "12:30"], ["15:00", "19:00"]] },
  { jsDay: 5, intervals: [["08:30", "12:30"], ["15:00", "19:00"]] },
  { jsDay: 6, intervals: [["08:30", "12:30"]] },
];
