import { defaultLang, type Lang } from "./ui";

export type Route = "" | "prodotti" | "offerte" | "cataloghi" | "installazioni" | "chi-siamo" | "contatti" | "privacy";

/** Build a localized path. it → "/offerte/", de → "/de/offerte/" */
export function href(lang: Lang, route: Route): string {
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  return route === "" ? `${prefix}/` : `${prefix}/${route}/`;
}

/** URL della pagina dettaglio prodotto: /prodotti/<id>/ o /<lang>/prodotti/<id>/ */
export function productHref(lang: Lang, id: string): string {
  return `${href(lang, "prodotti")}${id}/`;
}

/** Extract the current route key from a URL pathname ("/de/offerte/" → "offerte"). */
export function routeFromPath(pathname: string): Route {
  const seg = pathname.replace(/^\//, "").split("/")[0];
  const maybeLang = seg in { it: 1, de: 1, en: 1, fr: 1 } ? pathname.split("/")[2] : seg;
  const r = (maybeLang ?? "").replace(/\/$/, "");
  return (["prodotti", "offerte", "cataloghi", "installazioni", "chi-siamo", "contatti", "privacy"] as const).includes(r as Route)
    ? (r as Route)
    : "";
}
