/**
 * Team della Ferramenta Mosoni — mostrato nella pagina "Chi siamo".
 *
 * TODO: sostituire con nomi, ruoli e foto reali.
 * - `img`: percorso in /public/images (es. "/images/team-marco.jpg").
 *          Se null viene mostrato un avatar con le iniziali.
 * - `role`: localizzato it/de/en/fr.
 */
export interface TeamMember {
  name: string;
  role: { it: string; de: string; en: string; fr: string };
  img: string | null;
}

export const TEAM: TeamMember[] = [
  {
    name: "Nome Cognome",
    role: { it: "Titolare", de: "Inhaber", en: "Owner", fr: "Propriétaire" },
    img: null,
  },
  {
    name: "Nome Cognome",
    role: { it: "Vendita & consulenza", de: "Verkauf & Beratung", en: "Sales & advice", fr: "Vente & conseil" },
    img: null,
  },
  {
    name: "Nome Cognome",
    role: { it: "Installazione stufe", de: "Ofeninstallation", en: "Stove installation", fr: "Installation de poêles" },
    img: null,
  },
  {
    name: "Nome Cognome",
    role: { it: "Assistenza tecnica", de: "Technischer Service", en: "Technical service", fr: "Assistance technique" },
    img: null,
  },
];
