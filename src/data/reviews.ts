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
