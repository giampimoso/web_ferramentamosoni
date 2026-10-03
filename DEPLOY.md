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

## 3. Attivare il CMS (`/admin`) in produzione

Nel pannello Netlify del sito:

1. **Identity → Enable Identity**.
2. **Identity → Services → Git Gateway → Enable Git Gateway**.
3. **Identity → Registration preferences → Invite only** (consigliato).
4. **Identity → Invite users** → inserisci le email dei colleghi: ricevono
   un link per creare la password.
5. I colleghi entrano su `https://tuodominio.it/admin`, fanno login e
   modificano le offerte. Ogni salvataggio = commit su GitHub = rebuild.

> Nessun altro codice serve: `public/admin/config.yml` usa già
> `backend: git-gateway`.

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
- [ ] Controllare `/offerte` dopo una modifica dal CMS.

## Costi

| Servizio | Costo |
|----------|-------|
| GitHub (repo privato) | 0 € |
| Netlify (piano Starter) | 0 € — 100 GB traffico/mese, più che sufficienti |
| Dominio register.it | il rinnovo annuale che già paghi |
| **Totale** | **0 €/mese extra** |
