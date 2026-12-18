import type { Lang } from "../i18n/ui";

/**
 * Dati centralizzati delle recensioni Google (Opzione A: statico, 0 cookie, istantaneo).
 * Per aggiornare il punteggio o aggiungere nuove recensioni reali da Google Maps,
 * modifica solo questo file: si aggiornano automaticamente Home, Installazioni,
 * Chi siamo e il JSON-LD aggregateRating per la SEO.
 */
export const GOOGLE_RATING = {
  ratingValue: 4.7,
  reviewCount: 217,
  bestRating: 5,
  url: "https://www.google.com/maps/search/?api=1&query=Ferramenta+Mosoni+Via+Romita+20+Domodossola",
} as const;

export interface GoogleReview {
  name: string;
  rating: number;
  text: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    name: "Ennio Murelli",
    rating: 5,
    text: "Veramente tanti prodotti. Ho trovato ciò che cercavo grazie alle indicazioni e alle competenze del personale.",
  },
  {
    name: "Marco Tarantola",
    rating: 5,
    text: "Una grande ferramenta di una volta: qui ci trovo sempre tutto e il personale è disponibile oltre che ben preparato. C'è tutto e di qualità!",
  },
  {
    name: "Laura Fattibene",
    rating: 5,
    text: "Ottima, la consiglio vivamente. I commessi sono molto professionali ed esperti: si può trovare una soluzione per ogni problema.",
  },
];

/** Recensioni Google reali relative a stufe e installazioni (pagina Installazioni). Testi originali. */
export const INSTALL_REVIEWS: GoogleReview[] = [
  {
    name: "Anna Vicario",
    rating: 5,
    text: "Ho avuto un'esperienza fantastica presso questa ferramenta! Ho acquistato la stufa Nordica Alaska e sono rimasta davvero soddisfatta del servizio e della qualità del prodotto. Il personale è stato gentile, competente e disponibile a consigliarmi la soluzione migliore per le mie esigenze. La stufa, 350 kg di ghisa, è arrivata in perfette condizioni, ha fatto anche un bel giro in elicottero e funziona splendidamente, riscaldando la mia baita con efficienza e stile. […]",
  },
  {
    name: "Luca Gotti",
    rating: 5,
    text: "Grazie per la professionalità con cui ci avete aiutato nella scelta, nelle verifiche e nell'installazione della stufa a pellet. Difficile trovare in questi periodi professionisti come i ragazzi che hanno fatto tutti i lavori.",
  },
  {
    name: "Pascal Blanc",
    rating: 5,
    text: "Un servizio ottimo dal primo consiglio fino all'installazione. Operai performanti, simpatici che meritano il nostro rispetto. Grazie mille, una ditta da raccomandare.",
  },
];

export const INSTALL_REVIEWS_TITLE: Record<Lang, string> = {
  it: "Dicono delle nostre installazioni",
  de: "Was Kunden über unsere Installationen sagen",
  en: "What customers say about our installations",
  fr: "Ce que disent nos clients de nos installations",
};

export const REVIEWS_UI: Record<
  Lang,
  {
    eyebrow: string;
    title: string;
    reviewsWord: string;
    onGoogle: string;
    ctaAll: string;
    source: string;
    starsAria: string;
  }
> = {
  it: {
    eyebrow: "Recensioni Google",
    title: "Cosa dicono i nostri clienti",
    reviewsWord: "recensioni",
    onGoogle: "su Google",
    ctaAll: "Leggi tutte su Google",
    source: "Recensione Google",
    starsAria: "Valutazione media {rating} su 5 basata su {count} recensioni Google",
  },
  de: {
    eyebrow: "Google-Bewertungen",
    title: "Was unsere Kunden sagen",
    reviewsWord: "Bewertungen",
    onGoogle: "auf Google",
    ctaAll: "Alle auf Google lesen",
    source: "Google-Bewertung",
    starsAria: "Durchschnittsbewertung {rating} von 5 aus {count} Google-Bewertungen",
  },
  en: {
    eyebrow: "Google Reviews",
    title: "What our customers say",
    reviewsWord: "reviews",
    onGoogle: "on Google",
    ctaAll: "Read all on Google",
    source: "Google review",
    starsAria: "Average rating {rating} out of 5 based on {count} Google reviews",
  },
  fr: {
    eyebrow: "Avis Google",
    title: "Ce que disent nos clients",
    reviewsWord: "avis",
    onGoogle: "sur Google",
    ctaAll: "Voir tous les avis sur Google",
    source: "Avis Google",
    starsAria: "Note moyenne {rating} sur 5 basée sur {count} avis Google",
  },
};

export function formatRating(value: number, lang: Lang): string {
  return lang === "en" ? value.toFixed(1) : value.toFixed(1).replace(".", ",");
}
