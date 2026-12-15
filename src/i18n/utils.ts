import { defaultLang, type Lang } from "./ui";

export type Route = "" | "prodotti" | "cataloghi" | "installazioni" | "chi-siamo" | "contatti" | "privacy" | "tax-free";

/** Build a localized path. it → "/prodotti/", de → "/de/prodotti/" */
export function href(lang: Lang, route: Route): string {
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  return route === "" ? `${prefix}/` : `${prefix}/${route}/`;
}

/** URL della pagina dettaglio prodotto: /prodotti/<id>/ o /<lang>/prodotti/<id>/ */
export function productHref(lang: Lang, id: string): string {
  return `${href(lang, "prodotti")}${id}/`;
}

/** URL della pagina dedicata a un top brand: /marchi/<slug>/ o /<lang>/marchi/<slug>/ */
export function brandHref(lang: Lang, slug: string): string {
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  return `${prefix}/marchi/${slug}/`;
}

/** Mappa completa degli URL localizzati per una pagina marchio (hreflang + lang-switch) */
export function brandAltUrls(slug: string): Record<Lang, string> {
  return {
    it: brandHref("it", slug),
    de: brandHref("de", slug),
    en: brandHref("en", slug),
    fr: brandHref("fr", slug),
  };
}

/** Mappa completa degli URL localizzati per una pagina prodotto (hreflang + lang-switch) */
export function productAltUrls(id: string): Record<Lang, string> {
  return {
    it: productHref("it", id),
    de: productHref("de", id),
    en: productHref("en", id),
    fr: productHref("fr", id),
  };
}

/** URL dell'articolo informativo su Le Creuset: /le-creuset/ o /<lang>/le-creuset/ */
export function leCreusetHref(lang: Lang): string {
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  return `${prefix}/le-creuset/`;
}

/** Mappa completa degli URL localizzati per l'articolo Le Creuset */
export function leCreusetAltUrls(): Record<Lang, string> {
  return {
    it: leCreusetHref("it"),
    de: leCreusetHref("de"),
    en: leCreusetHref("en"),
    fr: leCreusetHref("fr"),
  };
}

/** Extract the current route key from a URL pathname ("/de/prodotti/" → "prodotti"). */
export function routeFromPath(pathname: string): Route {
  const seg = pathname.replace(/^\//, "").split("/")[0];
  const maybeLang = seg in { it: 1, de: 1, en: 1, fr: 1 } ? pathname.split("/")[2] : seg;
  const r = (maybeLang ?? "").replace(/\/$/, "");
  return (["prodotti", "cataloghi", "installazioni", "chi-siamo", "contatti", "privacy", "tax-free"] as const).includes(r as Route)
    ? (r as Route)
    : "";
}
