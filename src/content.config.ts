import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Catalogo prodotti: src/data/products.json ({ "products": [...] }),
 * validato a build time. I colleghi lo modificano da /admin (app custom
 * mobile con login Netlify Identity) oppure a mano aggiungendo una voce
 * con `id` univoco.
 */
const products = defineCollection({
  loader: file("src/data/products.json", {
    parser: (text) =>
      (JSON.parse(text) as { products: Record<string, unknown>[] }).products.filter(
        (p) => !p.hidden
      ),
  }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    cat: z.enum(["giardino", "utensileria", "lavoro", "casalinghi", "pittura"]),
    price: z.number(),
    oldPrice: z.number().optional(),
    tag: z.enum(["bestseller", "new"]).optional(),
    featured: z.boolean().optional(),
    hidden: z.boolean().optional(),
    barcode: z.string().optional(),
    sku: z.string().optional(),
    brand: z.string().optional(),
    //  disponibilità in negozio: "in-store" disponibile, "limited" ultimi pezzi, "order" su ordinazione
    stock: z.enum(["in-store", "limited", "order"]).optional(),
    // foto aggiuntive mostrate nella pagina prodotto (img resta la principale)
    gallery: z.array(z.string()).optional(),
    img: z.string(),
    desc: z
      .object({
        it: z.string(),
        de: z.string().optional(),
        en: z.string().optional(),
        fr: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { products };
