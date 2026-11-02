import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://ferramentamosoni.it", // dominio reale (serve per canonical, hreflang e sitemap)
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
