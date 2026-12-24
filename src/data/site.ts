/* Dati generali dell'attività — modificare qui, vale per tutte le lingue. */

export const CONTACT = {
  name: "Ferramenta Mosoni Remigio srl",
  phoneDisplay: "0324 242959",
  phone: "+390324242959",
  whatsapp: "390324242959",
  email: "ferramenta.mosoni@cpn.it",
  address: "Via Romita 20, 28845 Domodossola (VB)",
  mapsQuery: "46.118554,8.286626",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=46.118554,8.286626",
  facebook: "https://www.facebook.com/ferramentamosoni",
  piva: "00114160039",
};

/* Coordinate del negozio (usate da JSON-LD e dai link mappa). */
export const GEO = { lat: 46.118554, lng: 8.286626 };

/* Orari di apertura (jsDay: 0 = domenica … 6 = sabato).*/
export const HOURS: { jsDay: number; intervals: [string, string][] }[] = [
  { jsDay: 0, intervals: [] },
  { jsDay: 1, intervals: [["08:00", "12:00"], ["14:30", "19:00"]] },
  { jsDay: 2, intervals: [["08:00", "12:00"], ["14:30", "19:00"]] },
  { jsDay: 3, intervals: [["08:00", "12:00"], ["14:30", "19:00"]] },
  { jsDay: 4, intervals: [["08:00", "12:00"], ["14:30", "19:00"]] },
  { jsDay: 5, intervals: [["08:00", "12:00"], ["14:30", "19:00"]] },
  { jsDay: 6, intervals: [["08:30", "12:30"]] },
];

/* Giorni di chiusura festivi e straordinari.
   Formati supportati:
   - "MM-DD"      → festività ricorrente ogni anno (es. "12-25" = Natale)
   - "YYYY-MM-DD" → chiusura specifica di un singolo anno (es. "2027-01-02") */
export const CLOSED_DATES: string[] = [
  // Festività italiane ricorrenti
  "01-01", // Capodanno
  "01-06", // Epifania
  "04-25", // Festa della Liberazione
  "05-01", // Festa dei Lavoratori
  "06-02", // Festa della Repubblica
  "08-15", // Ferragosto
  "11-01", // Ognissanti
  "12-08", // Immacolata
  "12-25", // Natale
  "12-26", // Santo Stefano
  // Chiusure straordinarie feste invernali (25-26-27 dic, 1-2-3 gen)
  "2026-12-25",
  "2026-12-26",
  "2026-12-27",
  "2027-01-01",
  "2027-01-02",
  "2027-01-03",
];
