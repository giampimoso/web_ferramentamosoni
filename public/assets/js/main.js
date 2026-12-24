/* ============================================================
   Ferramenta Mosoni — client-side JS
   - header shadow on scroll + mobile nav
   - reveal-on-scroll animations
   - "aperto ora" pill + evidenziazione giorno corrente
     (i dati orari arrivano dal markup generato da Astro)
   - filtro categorie prodotti
   - form contatti (Formspree se configurato, altrimenti mailto)
   - lightbox galleria installazioni
   - timeline storia: anteprima foto su hover/focus/scroll
   - smooth scroll (Lenis, disattivato con prefers-reduced-motion)
   - mappa Google caricata solo dopo consenso (GDPR)
   - statistiche home: count-up animato allo scroll
   - home: foto installazioni a "mazzo" sfogliabile
   ============================================================ */

"use strict";

/* Vecchi permalink WP (?p=NNN, ?page_id=NNN): la query non è matchabile
   via _redirects, quindi puliamo l'URL lato client mandando alla home. */
(() => {
  const q = new URLSearchParams(window.location.search);
  if (q.has("p") || q.has("page_id")) {
    window.location.replace(window.location.pathname.split("?")[0] || "/");
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initReveal();
  initHours();
  initFilters();
  initContactForm();
  initLightbox();
  initBeforeAfter();
  initTimeline();
  initCarousels();
  initHeroChips();
  initMapConsent();
  initLangBanner();
  initStats();
  initPhotoDeck();
  initSmoothScroll();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* ---------- Header / mobile nav ---------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Orari: badge aperto/chiuso + riga "oggi" ---------- */
function initHours() {
  const pills = document.querySelectorAll("#status-pill, [data-status-pill]");
  const rows = document.querySelectorAll(".hours-table tr[data-jsday]");
  if (!pills.length) return;

  const intervals = JSON.parse(pills[0].dataset.intervals || "[]");
  const closedDates = JSON.parse(pills[0].dataset.closedDates || "[]");

  // Calcola data e ora locali del negozio (Europe/Rome)
  const now = new Date();
  let today = now.getDay();
  let mins = now.getHours() * 60 + now.getMinutes();
  let fullDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  try {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Rome",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
        .formatToParts(now)
        .map((p) => [p.type, p.value])
    );
    const wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    if (parts.weekday in wdMap) today = wdMap[parts.weekday];
    const h = Number(parts.hour) % 24;
    const m = Number(parts.minute);
    if (!Number.isNaN(h) && !Number.isNaN(m)) mins = h * 60 + m;
    if (parts.year && parts.month && parts.day) {
      fullDate = `${parts.year}-${parts.month}-${parts.day}`;
    }
  } catch {
    // fallback all'ora locale del dispositivo
  }
  const monthDay = fullDate.slice(5);
  const isClosedDate = closedDates.includes(fullDate) || closedDates.includes(monthDay);

  // evidenzia la riga di oggi
  rows.forEach((row) => {
    if (Number(row.dataset.jsday) === today) {
      row.classList.add("today");
      const suffix = row.querySelector(".today-suffix");
      if (suffix) suffix.hidden = false;
    }
  });

  const day = intervals.find((h) => h.jsDay === today);
  const open = !isClosedDate && !!day && day.intervals.some(([a, b]) => {
    const [ah, am] = a.split(":").map(Number);
    const [bh, bm] = b.split(":").map(Number);
    return mins >= ah * 60 + am && mins < bh * 60 + bm;
  });

  pills.forEach((pill) => {
    pill.textContent = open ? pill.dataset.open : pill.dataset.closed;
    pill.classList.add(open ? "open" : "closed");
  });
}

/* ---------- Filtro prodotti (categoria + ricerca opzionale) ---------- */
function initFilters() {
  const bar = document.getElementById("filters");
  const grid = document.getElementById("products-grid");
  if (!bar || !grid) return;

  const search = document.getElementById("products-search");
  const emptyMsg = document.getElementById("products-empty");
  let cat = "tutte";

  /* normalizza: minuscolo + senza accenti, così "creuset" trova "Le Creuset",
     "scala" trova "scàla" ecc. */
  const norm = (t) =>
    (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const apply = () => {
    const q = norm(search ? search.value.trim() : "");
    let visible = 0;
    grid.querySelectorAll(".product-card").forEach((card) => {
      const show =
        (cat === "tutte" || card.dataset.cat === cat) &&
        (!q || norm(card.dataset.search).includes(q));
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });
    if (emptyMsg) emptyMsg.hidden = visible > 0;
  };

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    bar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    cat = btn.dataset.cat;
    apply();
  });

  if (search) search.addEventListener("input", apply);
}

/* ---------- Form contatti ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Precompila il messaggio quando si arriva dal bottone "Chiedi informazioni"
  // di una scheda prodotto: /contatti?prodotto=<id>#contact-form
  const productId = new URLSearchParams(window.location.search).get("prodotto");
  if (productId && /^[a-z0-9-]+$/i.test(productId)) {
    const productUrl = `${window.location.origin}${form.dataset.productsPath}#prodotto-${productId}`;
    const template = form.dataset.productMsg;
    const textarea = form.querySelector("#cf-message");
    if (textarea && template) {
      textarea.value = template.replace("{url}", productUrl);
    }
    const topic = form.querySelector("#cf-topic");
    if (topic) topic.selectedIndex = 0; // "Informazioni su un prodotto"
  }

  const isNetlify = form.hasAttribute("data-netlify");
  const mailto = form.dataset.mailto;
  const subjectLabel = form.dataset.subject || "Website message";
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (isNetlify) {
        try {
          const encoded = new URLSearchParams();
          data.forEach((value, key) => {
            if (typeof value === "string") encoded.append(key, value);
          });
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: encoded.toString(),
          });
          if (res.ok) {
            showSuccess(form);
            return;
          }
        } catch (_) { /* fallback mailto sotto */ }
      }

      // Fallback (es. in locale): apre il client mail dell'utente
      const subject = encodeURIComponent(`${subjectLabel}: ${data.get("name")}`);
      const body = encodeURIComponent(
        `Nome: ${data.get("name")}\nEmail: ${data.get("email")}\nTelefono: ${data.get("phone") || "-"}\nArgomento: ${data.get("topic")}\n\n${data.get("message")}`
      );
      window.location.href = `mailto:${mailto}?subject=${subject}&body=${body}`;
      showSuccess(form);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function showSuccess(form) {
  const box = form.querySelector(".form-success");
  if (box) box.classList.add("show");
  form.reset();
}

/* ---------- Lightbox galleria ---------- */
function initLightbox() {
  const links = Array.from(document.querySelectorAll("[data-lightbox]"));
  if (!links.length) return;

  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML =
    '<img alt="">' +
    '<button class="lb-close" type="button" aria-label="Chiudi">&times;</button>' +
    '<button class="lb-prev" type="button" aria-label="Precedente">&lsaquo;</button>' +
    '<button class="lb-next" type="button" aria-label="Successiva">&rsaquo;</button>' +
    '<span class="lb-count"></span>';
  document.body.appendChild(lb);

  const img = lb.querySelector("img");
  const count = lb.querySelector(".lb-count");
  const srcs = links.map((a) => a.getAttribute("href"));
  let i = 0;

  const render = () => {
    img.src = srcs[i];
    img.alt = links[i].querySelector("img")?.alt || "";
    count.textContent = `${i + 1} / ${srcs.length}`;
  };
  const open = (idx) => {
    i = idx;
    render();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    window.__lenis && window.__lenis.stop();
  };
  const close = () => {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    window.__lenis && window.__lenis.start();
  };
  const go = (d) => { i = (i + d + srcs.length) % srcs.length; render(); };

  links.forEach((a, idx) =>
    a.addEventListener("click", (e) => { e.preventDefault(); open(idx); })
  );
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.querySelector(".lb-prev").addEventListener("click", () => go(-1));
  lb.querySelector(".lb-next").addEventListener("click", () => go(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  /* swipe orizzontale per cambiare foto (touch) */
  let swipeX = 0, swipeY = 0;
  lb.addEventListener("touchstart", (e) => {
    swipeX = e.touches[0].clientX;
    swipeY = e.touches[0].clientY;
  }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - swipeX;
    const dy = e.changedTouches[0].clientY - swipeY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });
}

/* ---------- Comparatore prima/dopo (installazioni) ---------- */
function initBeforeAfter() {
  document.querySelectorAll(".ba-compare").forEach((el) => {
    const range = el.querySelector(".ba-range");
    if (!range) return;
    const setPos = () => el.style.setProperty("--pos", `${range.value}%`);
    range.addEventListener("input", setPos);
    setPos();
  });
}

/* ---------- Timeline storia: foto sincronizzata ---------- */
function initTimeline() {
  const wrap = document.querySelector("[data-timeline]");
  const img = document.getElementById("tl-img");
  const yearEl = document.getElementById("tl-year");
  if (!wrap || !img) return;

  const items = Array.from(wrap.querySelectorAll(".tl-item"));
  let cur = -1;

  const show = (i) => {
    if (i === cur) return;
    cur = i;
    items.forEach((it, j) => it.classList.toggle("active", j === i));
    const src = items[i].dataset.tlImg;
    const pos = items[i].dataset.tlPos || "center";
    if (src && img.dataset.cur !== src) {
      const pre = new Image();
      pre.onload = () => {
        img.src = src;
        img.style.objectPosition = pos;
        img.style.opacity = "1";
      };
      pre.src = src;
      img.style.opacity = "0";
      img.dataset.cur = src;
    } else {
      img.style.objectPosition = pos;
    }
    if (yearEl) yearEl.textContent = items[i].dataset.tlYear || "";
  };

  items.forEach((it, i) => {
    it.addEventListener("mouseenter", () => show(i));
    it.addEventListener("focus", () => show(i));
  });

  // sincronizza mentre si scorre (mobile e desktop)
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) show(items.indexOf(e.target));
      }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((it) => io.observe(it));
  }

  items[0].classList.add("active");
  // preload delle foto per transizioni istantanee
  items.forEach((it) => { const p = new Image(); p.src = it.dataset.tlImg; });
}

/* ---------- Caroselli orizzontali riutilizzabili ([data-carousel]):
   frecce prev/next, pallini sincronizzati, tastiera e autoplay ---------- */
function initCarousels() {
  const carousels = document.querySelectorAll("[data-carousel]");
  if (!carousels.length) return;

  const AUTOPLAY_MS = 4500;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  carousels.forEach((carousel) => {
    const track = carousel.querySelector("[data-carousel-track]");
    if (!track) return;

    const prev = carousel.querySelector("[data-carousel-prev]");
    const next = carousel.querySelector("[data-carousel-next]");
    const slides = [...track.querySelectorAll("[data-carousel-slide]")];
    const dots = [...carousel.querySelectorAll("[data-dot]")];

    const step = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return (slides[0] ? slides[0].offsetWidth : track.clientWidth) + gap;
    };

    const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth - 2);

    const syncDots = () => {
      if (!dots.length) return;
      const s = step();
      const idx = s > 0 ? Math.min(dots.length - 1, Math.max(0, Math.round(track.scrollLeft / s))) : 0;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };

    const goNext = () => {
      if (track.scrollLeft >= maxScroll()) track.scrollTo({ left: 0, behavior: "smooth" });
      else track.scrollBy({ left: step(), behavior: "smooth" });
    };
    const goPrev = () => {
      if (track.scrollLeft <= 2) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      else track.scrollBy({ left: -step(), behavior: "smooth" });
    };

    prev && prev.addEventListener("click", () => { goPrev(); startAuto(); });
    next && next.addEventListener("click", () => { goNext(); startAuto(); });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        track.scrollTo({ left: i * step(), behavior: "smooth" });
        startAuto();
      });
    });

    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goNext(); startAuto(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); startAuto(); }
    });

    let raf = 0;
    track.addEventListener("scroll", () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; syncDots(); });
    }, { passive: true });
    syncDots();

    let auto = null;
    let hovering = false;
    let inView = true;

    const canAuto = () => !reduced && !hovering && inView && !document.hidden;
    function stopAuto() {
      if (auto) { clearInterval(auto); auto = null; }
    }
    function startAuto() {
      stopAuto();
      if (canAuto()) auto = setInterval(goNext, AUTOPLAY_MS);
    }

    carousel.addEventListener("pointerenter", () => { hovering = true; stopAuto(); });
    carousel.addEventListener("pointerleave", () => { hovering = false; startAuto(); });
    track.addEventListener("pointerdown", stopAuto);
    window.addEventListener("pointerup", () => {
      if (!carousel.matches(":hover")) { hovering = false; startAuto(); }
    });
    document.addEventListener("visibilitychange", startAuto);

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView) startAuto(); else stopAuto();
      }, { threshold: 0.25 }).observe(track);
    }

    startAuto();
  });
}

/* ---------- Banner discreto suggerimento lingua (browser language, zero cookie) ---------- */
function initLangBanner() {
  const KEY = "fm-lang-dismiss";
  document.querySelectorAll(".lang-switch a").forEach((a) => {
    a.addEventListener("click", () => {
      try { sessionStorage.setItem(KEY, "1"); } catch {}
    });
  });

  const banner = document.getElementById("lang-banner");
  if (!banner) return;
  try { if (sessionStorage.getItem(KEY)) return; } catch {}

  const current = banner.dataset.current || "it";
  let urls = {};
  try { urls = JSON.parse(banner.dataset.urls || "{}"); } catch { return; }

  const supported = ["it", "de", "en", "fr"];
  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  let pref = null;
  for (const raw of langs) {
    const code = String(raw || "").toLowerCase().slice(0, 2);
    if (supported.includes(code)) { pref = code; break; }
  }
  if (!pref || pref === current || !urls[pref]) return;

  const copy = {
    it: { text: "Disponibile anche in italiano", btn: "Italiano" },
    de: { text: "Auch auf Deutsch verfügbar", btn: "Deutsch" },
    en: { text: "Also available in English", btn: "English" },
    fr: { text: "Aussi disponible en français", btn: "Français" },
  }[pref];
  if (!copy) return;

  const textEl = banner.querySelector("[data-lang-text]");
  const goEl = banner.querySelector("[data-lang-go]");
  const closeEl = banner.querySelector("[data-lang-close]");
  if (!textEl || !goEl || !closeEl) return;

  textEl.textContent = copy.text;
  goEl.textContent = copy.btn;
  goEl.setAttribute("href", urls[pref]);

  const dismiss = () => {
    banner.hidden = true;
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  };
  goEl.addEventListener("click", () => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
  });
  closeEl.addEventListener("click", dismiss);

  banner.hidden = false;
}

/* ---------- Hero chips: pallini tondi; al tap si espande la pill.
   Fisarmonica: massimo una aperta. Quando una è aperta il contenitore
   prende .has-open e le altre collassano dietro di lei (vedi CSS);
   un tap fuori richiude tutto. ---------- */
function initHeroChips() {
  const wrap = document.querySelector(".hero-chips");
  if (!wrap) return;
  const chips = wrap.querySelectorAll(".chip");
  if (!chips.length) return;
  const closeAll = () => {
    chips.forEach((c) => {
      c.classList.remove("open");
      c.setAttribute("aria-expanded", "false");
    });
    wrap.classList.remove("has-open");
  };
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const wasOpen = chip.classList.contains("open");
      closeAll();
      if (!wasOpen) {
        // ogni puntino scivola fino al centro della chip aperta
        const t = chip.getBoundingClientRect();
        const tx = t.left + t.width / 2;
        chips.forEach((c) => {
          if (c === chip) { c.style.removeProperty("--slide"); return; }
          const r = c.getBoundingClientRect();
          c.style.setProperty("--slide", `${tx - (r.left + r.width / 2)}px`);
        });
        chip.classList.add("open");
        chip.setAttribute("aria-expanded", "true");
        wrap.classList.add("has-open");
      }
    });
  });
  document.addEventListener("click", (e) => {
    if (wrap.classList.contains("has-open") && !e.target.closest(".hero-chips")) closeAll();
  });
}

/* ---------- Mappa Google: caricamento solo dopo consenso (GDPR) ----------
   Consenso in localStorage: { granted, v, at, exp } con TTL 180 giorni.
   Se cambia la versione (v) i consensi precedenti vengono invalidati.
   L'iframe non ha src nell'HTML: nessuna richiesta a Google prima del
   consenso. Revoca da «Disattiva mappa» o dal toggle nel footer. */
const MAP_CONSENT_KEY = "fm:google-maps-consent";
const MAP_CONSENT_VERSION = 1;
const MAP_CONSENT_TTL = 180 * 24 * 60 * 60 * 1000; // 180 giorni

function mapConsentValid() {
  try {
    const raw = localStorage.getItem(MAP_CONSENT_KEY);
    if (!raw) return false;
    const c = JSON.parse(raw);
    return !!c && c.granted === true && c.v === MAP_CONSENT_VERSION && Date.now() < c.exp;
  } catch (_) { return false; }
}

function setMapConsent(granted) {
  try {
    if (granted) {
      localStorage.setItem(MAP_CONSENT_KEY, JSON.stringify({
        granted: true, v: MAP_CONSENT_VERSION, at: Date.now(), exp: Date.now() + MAP_CONSENT_TTL,
      }));
    } else {
      localStorage.removeItem(MAP_CONSENT_KEY);
    }
  } catch (_) { /* localStorage non disponibile: il consenso vale solo per la sessione visiva */ }
}

function renderMapConsent() {
  const granted = mapConsentValid();
  document.querySelectorAll("[data-map-consent]").forEach((frame) => {
    const off = frame.querySelector("[data-map-consent-off]");
    const iframe = frame.querySelector("iframe");
    const revoke = frame.querySelector("[data-map-revoke]");
    if (granted) {
      if (iframe) {
        if (!iframe.src && iframe.dataset.src) iframe.src = iframe.dataset.src;
        iframe.hidden = false;
      }
      if (off) off.hidden = true;
      if (revoke) revoke.hidden = false;
    } else {
      if (iframe) { iframe.hidden = true; iframe.removeAttribute("src"); }
      if (off) off.hidden = false;
      if (revoke) revoke.hidden = true;
    }
  });
  // toggle preferenze nel footer (o ovunque con data-map-prefs)
  document.querySelectorAll("[data-map-prefs]").forEach((btn) => {
    btn.textContent = granted ? btn.dataset.on : btn.dataset.off;
    btn.setAttribute("aria-pressed", String(granted));
  });
}

function initMapConsent() {
  renderMapConsent();
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-map-accept]")) {
      setMapConsent(true); renderMapConsent();
    } else if (e.target.closest("[data-map-revoke]")) {
      setMapConsent(false); renderMapConsent();
    } else if (e.target.closest("[data-map-prefs]")) {
      setMapConsent(!mapConsentValid()); renderMapConsent();
    }
  });
}

/* ---------- Statistiche home: count-up animato ---------- */
function initStats() {
  const els = document.querySelectorAll("[data-stat-value]");
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const run = (el) => {
    const m = (el.dataset.statValue || "").match(/^(\d+)(.*)$/);
    if (!m) return;
    const target = parseInt(m[1], 10);
    const suffix = m[2] || "";
    const dur = 1400;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubico
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Home: foto installazioni a "mazzo" ----------
   Le carte sono impilate con offset/rotazione; click, frecce, swipe o
   tastiera sfogliano il mazzo: la foto in cima esce e torna in fondo. */
function initPhotoDeck() {
  document.querySelectorAll("[data-deck]").forEach((wrap) => {
    const deck = wrap.querySelector(".photo-deck");
    const cards = deck ? Array.from(deck.querySelectorAll(".deck-card")) : [];
    if (cards.length < 2) return;
    const count = deck.querySelector(".deck-count");

    // strati visibili: posizione 0 = carta in cima
    const LAYERS = [
      { x: 0, y: 0, r: -1.5, s: 1 },
      { x: 4, y: 3, r: 2.5, s: 0.95 },
      { x: -4, y: 6, r: -4, s: 0.9 },
      { x: 3, y: 9, r: 5, s: 0.85 },
    ];
    let order = cards.map((_, i) => i);
    let busy = false;
    let swiped = false;

    const render = () => {
      order.forEach((ci, pos) => {
        const card = cards[ci];
        const p = LAYERS[Math.min(pos, LAYERS.length - 1)];
        const hidden = pos >= LAYERS.length;
        card.style.zIndex = String(50 - pos);
        card.style.opacity = hidden ? "0" : "1";
        card.style.transform =
          `translate(${p.x}%, ${p.y}%) rotate(${p.r}deg) scale(${hidden ? p.s * 0.95 : p.s})`;
        card.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
      });
      if (count) count.textContent = `${order[0] + 1} / ${cards.length}`;
    };

    const next = () => {
      if (busy) return;
      busy = true;
      const front = cards[order[0]];
      front.classList.add("deck-exit");
      setTimeout(() => {
        order.push(order.shift());
        front.classList.remove("deck-exit");
        render();
        setTimeout(() => { busy = false; }, 380);
      }, 340);
    };

    const prev = () => {
      if (busy) return;
      busy = true;
      const idx = order[order.length - 1];
      const card = cards[idx];
      order.unshift(order.pop());
      // posiziona la carta "fuori scena" senza transizione, poi rientra
      card.style.transition = "none";
      card.classList.add("deck-exit");
      void card.offsetHeight; // reflow
      card.style.transition = "";
      render();
      card.classList.remove("deck-exit");
      setTimeout(() => { busy = false; }, 420);
    };

    wrap.addEventListener("click", (e) => {
      if (swiped) return;
      if (e.target.closest("[data-deck-prev]")) { prev(); return; }
      if (e.target.closest("[data-deck-next]")) { next(); return; }
      if (e.target.closest(".photo-deck")) next();
    });

    deck.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
        e.preventDefault(); next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault(); prev();
      }
    });

    // swipe orizzontale per sfogliare (il tap resta "avanti")
    let sx = 0, sy = 0;
    deck.addEventListener("touchstart", (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    deck.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        swiped = true;
        setTimeout(() => { swiped = false; }, 60);
        if (dx < 0) next(); else prev();
      }
    }, { passive: true });

    render();
  });
}

/* ---------- Smooth scroll (Lenis) ---------- */
function initSmoothScroll() {
  if (typeof Lenis !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({
    autoRaf: true,      // rAF gestito internamente: niente loop persi
    lerp: 0.16,         // più reattivo di 0.11: scroll fluido ma meno "melmoso"
    wheelMultiplier: 1,
    syncTouch: false,   // su touch si usa lo scroll nativo (più affidabile)
  });
  window.__lenis = lenis; // usato dalla lightbox per fermare/riprendere lo scroll

  // anchor interni: delega a lenis, con offset per l'header sticky
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const el = document.querySelector(a.getAttribute("href"));
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -84 }); }
    });
  });
}
