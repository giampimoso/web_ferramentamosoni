# Deploy del sito — guida passo passo

Setup consigliato: **GitHub** (codice) + **Netlify** (hosting gratuito, build
automatico, CMS) + **register.it** (solo dominio/DNS, niente hosting da comprare).

```
Colleghi → /admin → commit su GitHub → Netlify ricostruisce → sito aggiornato
```

---

## 1. Mettere il codice su GitHub

L'account personale va benissimo; il repo può restare **privato** (Netlify ci
accede comunque dopo l'autorizzazione).

```bash
git init
git add .
git commit -m "Sito ferramenta"
# crea il repo su github.com (New repository → Private), poi:
git remote add origin https://github.com/TUO-UTENTE/web_ferramentamosoni.git
git push -u origin main
```

> In futuro, se più persone lavorano sul codice, si può spostare il repo in
> un'organizzazione GitHub — ma non serve per il CMS.

## 2. Hosting su Netlify

1. Registrati su [netlify.com](https://netlify.com) con l'account GitHub.
2. **Add new site → Import an existing project → GitHub** → autorizza e
   scegli il repo.
3. Impostazioni build (già precompilate da `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy → il sito va online su `nome-casuale.netlify.app` in ~1 minuto.

Da ora **ogni push su `main` ripubblica il sito automaticamente**.

## 3. Attivare l'admin (`/admin`) in produzione

`/admin` è una mini-app ottimizzata per il telefono: lista prodotti,
form con foto da fotocamera/libreria e scanner del codice a barre
(autocompila il nome quando il codice è noto online, altrimenti lo
salva comunque sul prodotto — utile in futuro per il gestionale).

Richiede Netlify Identity + Git Gateway (gli stessi del vecchio CMS):

1. **Identity → Enable Identity**.
2. **Identity → Services → Git Gateway → Enable Git Gateway**.
3. **Identity → Registration preferences → Invite only** (consigliato).
4. **Identity → Invite users** → inserisci le email dei colleghi: ricevono
   un link per creare la password.
5. I colleghi entrano su `https://tuodominio.it/admin`, fanno login e
   gestiscono le offerte. I salvataggi creano commit marcati
   `[skip netlify]` (nessun rebuild — risparmia i minuti build del piano
   gratuito); quando hanno finito premono **«Pubblica»**, che crea un
   commit vuoto e avvia un unico rebuild con tutte le modifiche.

> L'app rileva da sola il branch predefinito del repo, quindi funziona
> sia con `master` sia con `main`. In locale (`npm run dev`) il
> salvataggio non è disponibile: le API Git Gateway esistono solo sul
> sito pubblicato — in locale si modifica `src/data/products.json` a mano.
>
> La vecchia config Decap CMS resta in `public/admin/config.yml` come
> riferimento, ma Decap non è più servito da `/admin`.

## 4. Collegare il dominio di register.it

**Non serve cambiare provider né comprare hosting su register.it**: il dominio
resta lì, cambi solo i record DNS.

1. Su Netlify: **Domain settings → Add custom domain** → `ferramentamosoni.it`
   (o il dominio reale). Netlify mostra i record da creare.
2. Nel pannello **register.it → Gestione DNS** del dominio:

   | Tipo  | Nome | Valore                          |
   |-------|------|---------------------------------|
   | `A`   | `@`  | `75.2.60.5` (load balancer Netlify) |
   | `CNAME` | `www` | `nome-sito.netlify.app`       |

3. Attendi propagazione DNS (da pochi minuti a qualche ora).
4. Su Netlify: **HTTPS → Verify DNS → Provision certificate** → certificato
   SSL gratuito (Let's Encrypt) automatico.

Alternativa (più semplice ma delega tutto il DNS a Netlify): cambiare i
nameserver su register.it verso quelli Netlify. Consigliata solo se non usi
altri record DNS su register.it (es. email personalizzate — in quel caso
resta coi record manuali come sopra).

## 5. Ultimi ritocchi prima del go-live

- [ ] In `astro.config.mjs` sostituire `site: "https://example.com"` con
      il dominio reale (serve per sitemap/canonical).
- [ ] Push su `main` e verifica rebuild su Netlify.
- [ ] Test login `/admin` con un collega invitato.
- [ ] Test «Salva» (nessun rebuild atteso) + «Pubblica» (rebuild atteso).
- [ ] Controllare `/offerte` dopo una modifica dal CMS.
- [ ] Netlify → *Build & deploy → Continuous deployment*: disattiva
      branch deploys e deploy previews (consumano minuti build).

## Migrazione a ferramentamosoni.com (da WordPress.com)

Quando si sposta il sito sul dominio `.com` (oggi occupato dal sito
WordPress.com con buona SEO):

### Prima dello switch

- [ ] **Inventario URL**: scarica `https://ferramentamosoni.com/sitemap-1.xml`
      e l'export *Pagine indicizzate* da Search Console → confronta con le
      regole in `public/_redirects` (eventuali pagine extra vanno mappate).
- [ ] **Export WP**: WordPress.com → *Strumenti → Esporta → Tutto il
      contenuto* (XML: archivio contenuti + lista URL).
- [ ] **Search Console**: esporta report *Pagine* e *Link* (backlink) prima
      dello switch.
- [ ] Aggiungi `ferramentamosoni.com` come *domain alias* sul sito Netlify
      e attendi il certificato HTTPS **prima** di toccare il DNS.
- [ ] Verifica di avere ≥15 crediti disponibili per il deploy successivo.

### Switch DNS

- [ ] Se il dominio è registrato su WordPress.com: *Domini → DNS* →
      record `A` → `75.2.60.5`, `CNAME www` → `<sito>.netlify.app`
      (oppure nameserver Netlify / zona Cloudflare se si usa CF).
- [ ] Su WP.com rimuovi il *domain mapping* del `.com` — il sito resta
      vivo (gratis) su `ferramentamosoni.wordpress.com` come archivio.
- [ ] Su Netlify imposta `ferramentamosoni.com` come **dominio
      primario**: `.it` farà redirect automatico preservando il path.

### Dopo lo switch

- [ ] Reinvia `sitemap-index.xml` in Search Console; monitora *Coverage*
      per 404 nelle 2 settimane successive.
- [ ] Verifica manualmente ogni vecchio slug (`/orario/`, `/informazioni/`,
      ecc.) → deve dare 301 verso la pagina corretta.
- [ ] Le immagini WP (`/wp-content/uploads/...`) non sono mappabili 1:1:
      resteranno 404 finché Google non le reindicizza — previsto e
      accettabile.

## Costi

| Servizio | Costo |
|----------|-------|
| GitHub (repo privato) | 0 € |
| Netlify (piano Free, credit-based) | 0 € — **300 crediti/mese**: 15 cr per deploy di produzione (~20 deploy/mese), 20 cr per GB di traffico, 2 cr per 10k richieste. A crediti esauriti il sito va offline fino al rinnovo mensile (o upgrade a Personal ~1.000 crediti). |
| Dominio register.it | il rinnovo annuale che già paghi |
| **Totale** | **0 €/mese extra** |
