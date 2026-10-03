import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example.com", // TODO: dominio reale in produzione
  i18n: {
    defaultLocale: "it",
    locales: ["it", "de", "en"],
    routing: {
      prefixDefaultLocale: false, // italiano alla root, tedesco sotto /de/
    },
  },
});
