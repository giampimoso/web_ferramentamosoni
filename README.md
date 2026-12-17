# Ferramenta Mosoni - Sito web

Sito statico generato con [Astro](https://astro.build) per **Ferramenta Mosoni Remigio srl** (Domodossola, dal 1917): multilingua (**IT / DE / EN / FR**), catalogo prodotti validato da schema, hub marchi/cataloghi, installazioni stufe, Tax-Free Svizzera con STAMP e pannello `/admin` mobile-first.

## Comandi

```bash
npm install       # installa le dipendenze (solo la prima volta)
npm run dev       # server di sviluppo → http://localhost:4321
npm run build     # genera il sito statico in dist/ (~102 pagine)
npm run preview   # anteprima locale della build di produzione
```

## Struttura del progetto

```text
src/
  i18n/ui.ts                # testi generali del sito in 4 lingue (it / de / en / fr)
  i18n/utils.ts             # helper URL localizzati, hreflang e cambio lingua
  data/
    site.ts                 # contatti, indirizzo, coordinate GPS e orari
    products.json           # prodotti in vetrina (validati da Astro Content Collection)
    catalogs.ts             # hub marchi e cataloghi (3 gruppi: stufe, casalinghi, ferramenta) + BRAND_STRIP
    installations.ts        # galleria foto installazioni, comuni Ossola e FAQ
    taxfree.ts              # landing Tax-Free Svizzera con STAMP (4 lingue)
    reviews.ts              # punteggio Google (4,7/5, 217 recensioni) e recensioni autentiche
    team.ts                 # dati team (sezione opzionale in Chi siamo)
  content.config.ts         # schema Zod del catalogo prodotti
  lib/products.ts           # helper schema.org availability
  layouts/BaseLayout.astro  # SEO (canonical, hreflang, JSON-LD HardwareStore + aggregateRating), cache-busting, banner lingua
  components/               # Header, Footer, ProductCard, HoursTable, CtaBanner, GoogleReviews, MapConsent, Icon
  views/                    # viste complete (Home, Products, ProductDetail, Catalogs, Brand, LeCreuset, Installations, TaxFree, Story, Contact, Privacy)
  pages/                    # rotte Astro per IT (root) + /de/, /en/, /fr/ + /admin + robots.txt
public/
  _redirects                # redirect 301 dai vecchi URL WordPress verso le nuove rotte
  assets/css/               # style.css, admin.css, fonts.css
  assets/js/                # main.js (caroselli [data-carousel], lightbox, form Netlify, banner lingua) e admin.js
  images/                   # foto reali del negozio, installazioni, furgone, loghi marchi e stemma
```

## Funzionalità principali

- **Multilingua IT / DE / EN / FR:** routing localizzato (`/`, `/de/`, `/en/`, `/fr/`), `hreflang` completi su tutte le pagine (comprese le singole schede prodotto `/prodotti/<id>/` e marchi `/marchi/<slug>/`) e banner discreto di suggerimento lingua basato su `navigator.languages` (senza cookie né geolocalizzazione IP).
- **Vetrina prodotti (`/prodotti/`):** ricerca e filtri client-side, pagine dettaglio `/prodotti/<id>/` con dati strutturati `Product`/`Offer`/`BreadcrumbList` e pulsante WhatsApp precompilato con link diretto al prodotto.
- **Hub Cataloghi & Marchi (`/cataloghi/`):** organizzato in 3 gruppi (*Stufe e riscaldamento*, *Casalinghi ed elettrodomestici*, *Ferramenta*), ricerca a scomparsa, schede dedicate per marchi di punta (`/marchi/la-nordica-extraflame/`, `/marchi/rizzoli/`) e pagina informativa `/le-creuset/`.
- **Installazioni (`/installazioni/`) e Tax-Free Svizzera (`/tax-free/`):** galleria installazioni reali con comparatore prima/dopo, comuni serviti in Val d'Ossola, guida Tax-Free STAMP con calcolo sconto IVA (`-18,04%`) e logo/link ufficiale STAMP.
- **Recensioni Google centralizzate:** punteggio e recensioni autentiche gestite in un unico file (`src/data/reviews.ts`), mostrate in Home, Installazioni e Chi siamo e incluse come `aggregateRating` nel JSON-LD.
- **Caroselli unificati (`[data-carousel]`):** sistema unico in `public/assets/js/main.js` con frecce e indicatori verdi riusato sia nei Servizi in Home sia nella galleria negozio in Chi siamo.

## Gestione prodotti da `/admin` (senza codice)

`/admin` (`src/pages/admin.astro` + `public/assets/js/admin.js`) è una mini-app ottimizzata per smartphone:

- lista prodotti, aggiunta/modifica con foto da fotocamera o libreria, scanner codice a barre;
- **selezione multipla ed eliminazione in blocco** (*Seleziona* → seleziona più articoli → *Elimina*);
- ogni salvataggio crea un commit marcato `[skip netlify]` su GitHub (senza consumare minuti di build); il tasto **Pubblica** lancia un unico deploy con tutte le modifiche.
- **In produzione (Netlify):** richiede **Identity** (consigliato *Invite only*) + **Git Gateway** attivi nel pannello Netlify.
- **In locale:** le API Git Gateway non esistono, quindi per modificare i prodotti in locale si edita direttamente `src/data/products.json`.

## Form contatti (Netlify Forms)

Il modulo in `/contatti/` (`name="contatti"`) usa **Netlify Forms** con honeypot antispam (`bot-field`), tracciamento della lingua (`lang`) e fallback automatico `mailto:` in ambiente locale.

Per ricevere le email su una o più caselle (fino a 100 invii/mese inclusi nel piano gratuito Netlify):
1. Nel pannello Netlify: **Forms → Enable form detection**.
2. **Site configuration → Notifications → Emails and webhooks → Add notification → Email notification**: seleziona il form `contatti` e aggiungi `ferramenta.mosoni@cpn.it` (ripeti per eventuali altre email destinatarie).

## SEO, dominio canonico e deploy

- **Dominio canonico:** impostato in `astro.config.mjs` su `https://ferramentamosoni.com` (sovrascrivibile via env `PUBLIC_SITE_URL`). Governa `canonical`, `hreflang`, `og:url`, JSON-LD, `sitemap-index.xml`, `robots.txt` e link WhatsApp prodotto.
- **Redirect 301:** tutti i vecchi URL WordPress (`/orario/`, `/informazioni/`, `/area-offerte/`, `/gallery-installazioni/`, `/cataloghi-e-volantini-prodotti/`, ecc.) sono mappati in `public/_redirects`.
- **Deploy su Netlify:** ogni push su `master` avvia automaticamente `npm run build` e pubblica `dist/`. Per fare push senza consumare crediti/minuti di build, includi `[skip netlify]` nel messaggio di commit.
- Per la guida completa al passaggio DNS e al go-live su `ferramentamosoni.com`, vedi [DEPLOY.md](./DEPLOY.md).
