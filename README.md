# Ferramenta Mosoni — sito web

Sito statico generato con [Astro](https://astro.build): contenuti centralizzati,
multilingua (IT + DE + EN), catalogo prodotti basato su dati validati.

## Comandi

```bash
npm run dev       # server di sviluppo → http://localhost:4321
npm run build     # genera il sito statico in dist/
npm run preview   # anteprima della build di produzione
```

## Struttura

```
src/
  i18n/ui.ts            # tutti i testi del sito, per lingua (it / de / en / fr)
  i18n/utils.ts         # helper per URL localizzati (href, productHref)
  data/site.ts          # contatti, orari, endpoint form
  data/products.json    # catalogo prodotti (validato da schema)
  content.config.ts     # schema del catalogo (Astro Content Collection)
  lib/products.ts       # helper prodotti (availability schema.org)
  layouts/BaseLayout.astro
  components/           # Header, Footer, ProductCard, HoursTable, CtaBanner, Icon
  views/                # le pagine "piene", ricevono `lang` come prop
  pages/                # rotte sottili: /..., /de/... + prodotti/[id] dinamiche
public/assets/          # CSS e JS statici
```

## Catalogo prodotti consultabile

`/prodotti` (e `/<lang>/prodotti`) mostra l'intero assortimento con ricerca
client-side e filtri per categoria; ogni prodotto ha una pagina dettaglio
`/prodotti/<id>/` con prezzo, disponibilità, dati strutturati
`Product`/`Offer`/`BreadcrumbList` e CTA "Prenota e ritira in negozio"
(porta al form contatti precompilato) + WhatsApp precompilato.

Campi magazzino opzionali per prodotto in `products.json`: `brand`, `sku`,
`stock` (`in-store` | `limited` | `order`), `gallery` (foto extra).
Il formato di `products.json` è il contratto dati previsto per la futura
integrazione col gestionale: il gestionale potrà generare lo stesso JSON
ed esporlo via file o API, triggerando il rebuild con un Netlify Build Hook.

## Gestire i prodotti in offerta (senza codice)

I colleghi usano `/admin`, una mini-app pensata per il telefono
(`src/pages/admin.astro` + `public/assets/js/admin.js`): lista prodotti,
form con foto da fotocamera/libreria, scanner del codice a barre e
salvataggio diretto su GitHub.

- **In produzione (Netlify)**: nel pannello Netlify attiva **Identity** e
  **Git Gateway**, poi invita gli utenti da Identity → Invite users.
  Il login da `/admin` fa il commit sul repo e riparte il build.
  L'app rileva da sola il branch predefinito (`master` o `main`).
- **In locale**: l'app si apre ma non può salvare (le API Git Gateway
  esistono solo su Netlify) — modifica `src/data/products.json` a mano.

La vecchia config Decap CMS resta in `public/admin/config.yml` come
riferimento; Decap non è più servito da `/admin`.

In alternativa si può ancora modificare `src/data/products.json` a mano:
il file è `{ "products": [...] }` e ogni prodotto ha `id` univoco, `name`,
`cat` (giardino | utensileria | lavoro | casalinghi | pittura), `price`,
`oldPrice`, `tag` (bestseller | new), `featured` (mostra in home),
`barcode` (opzionale), `img`, `desc.it` / `desc.de` / `desc.en`.
Lo schema valida i dati a build time.

## Aggiungere una lingua (es. francese)

1. Copia il blocco `en` in `src/i18n/ui.ts`, rinominalo `fr` e traduci.
2. Aggiungi `fr: "FR"` in `languages`, più le voci in `langNames` e `langFlags`
   (la bandiera va in `public/images/flags/`), poi `"fr"` in `astro.config.mjs > i18n.locales`.
3. Crea `src/pages/fr/` con le 5 pagine (copia quelle in `src/pages/en/` e cambia `lang`).
4. Per prodotti/team aggiungi la chiave `fr` accanto a `it`/`de`/`en` nei file in `src/data/`.

## E-commerce / gestione prodotti senza codice

Il catalogo è già un file dati gestito dall'app admin su `/admin`
(vedi sezione sopra). Restano possibili:
- **Vendita online leggera** — Shopify Buy Button, Stripe Payment Links o
  Snipcart si integrano nelle pagine statiche senza migrare.
- **Vero e-commerce** — i prodotti possono essere caricati dall'API di un
  backend headless (Shopify Storefront, Medusa) al posto del JSON.

## Form contatti

Senza configurazione usa `mailto:` come fallback. Per ricevere email vere:
crea un form gratuito su formspree.io e incolla l'endpoint in
`src/data/site.ts > CONTACT.formspreeEndpoint`.

## Deploy

```bash
npm run build   # → dist/ pronto da caricare ovunque
```

Consigliato **Cloudflare Pages** o **Netlify** (gratis, HTTPS incluso):
imposta build command `npm run build` e output `dist`, poi collega il dominio.
