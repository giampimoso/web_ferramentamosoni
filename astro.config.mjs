import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Dominio canonico: governa canonical, hreflang, sitemap, JSON-LD, link WhatsApp e robots.txt.
const SITE_URL =
  process.env.PUBLIC_SITE_URL ?? "https://ferramentamosoni.com";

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
