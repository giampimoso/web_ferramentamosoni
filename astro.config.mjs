import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Dominio canonico: governa canonical, hreflang, sitemap e robots.txt.
// Allo switch su ferramentamosoni.com NON serve toccare codice:
// imposta PUBLIC_SITE_URL=https://ferramentamosoni.com nelle env di Netlify
// (Site settings → Environment variables) e triggera un deploy.
const SITE_URL =
  process.env.PUBLIC_SITE_URL ?? "https://ferramentamosoni.it";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      // /admin è già noindex: escludilo anche dalla sitemap
      filter: (page) => !page.includes("/admin"),
      // la config i18n di Astro qui sotto genera automaticamente
      // i link hreflang dentro la sitemap
    }),
  ],
  i18n: {
    defaultLocale: "it",
    locales: ["it", "de", "en", "fr"],
    routing: {
      prefixDefaultLocale: false, // italiano alla root, tedesco sotto /de/
    },
  },
});
