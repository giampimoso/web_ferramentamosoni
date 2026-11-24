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
  initSvcCarousel();
  initHeroChips();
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
  const pill = document.getElementById("status-pill");
  const rows = document.querySelectorAll(".hours-table tr[data-jsday]");
  if (!pill || !rows.length) return;

  const intervals = JSON.parse(pill.dataset.intervals || "[]");
  const now = new Date();
  const today = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();

  // evidenzia la riga di oggi
  rows.forEach((row) => {
    if (Number(row.dataset.jsday) === today) {
      row.classList.add("today");
      const suffix = row.querySelector(".today-suffix");
      if (suffix) suffix.hidden = false;
    }
  });

  const day = intervals.find((h) => h.jsDay === today);
  const open = !!day && day.intervals.some(([a, b]) => {
    const [ah, am] = a.split(":").map(Number);
    const [bh, bm] = b.split(":").map(Number);
    return mins >= ah * 60 + am && mins < bh * 60 + bm;
  });

  pill.textContent = open ? pill.dataset.open : pill.dataset.closed;
  pill.classList.add(open ? "open" : "closed");
}

/* ---------- Filtro prodotti (categoria + ricerca opzionale) ---------- */
function initFilters() {
  const bar = document.getElementById("filters");
  const grid = document.getElementById("products-grid");
  if (!bar || !grid) return;

  const search = document.getElementById("products-search");
  const emptyMsg = document.getElementById("products-empty");
  let cat = "tutte";

  const apply = () => {
    const q = search ? search.value.trim().toLowerCase() : "";
    let visible = 0;
    grid.querySelectorAll(".product-card").forEach((card) => {
      const show =
        (cat === "tutte" || card.dataset.cat === cat) &&
        (!q || (card.dataset.search || "").includes(q));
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

  const endpoint = form.dataset.endpoint;
  const mailto = form.dataset.mailto;
  const subjectLabel = form.dataset.subject || "Website message";

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          showSuccess(form);
          return;
        }
      } catch (_) { /* fallback mailto sotto */ }
    }

    // Fallback: apre il client mail dell'utente
    const subject = encodeURIComponent(`${subjectLabel} — ${data.get("name")}`);
    const body = encodeURIComponent(
      `Nome: ${data.get("name")}\nEmail: ${data.get("email")}\nTelefono: ${data.get("phone") || "-"}\nArgomento: ${data.get("topic")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${mailto}?subject=${subject}&body=${body}`;
    showSuccess(form);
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
    if (src && img.dataset.cur !== src) {
      const pre = new Image();
      pre.onload = () => { img.src = src; img.style.opacity = "1"; };
      pre.src = src;
      img.style.opacity = "0";
      img.dataset.cur = src;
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

/* ---------- Carosello servizi (home): frecce overlay + autoplay ---------- */
function initSvcCarousel() {
  const track = document.getElementById("svc-track");
  if (!track) return;

  const prev = document.querySelector("[data-svc-prev]");
  const next = document.querySelector("[data-svc-next]");
  const slide = track.querySelector(".svc-slide");
  const carousel = track.closest(".svc-carousel") || track;

  const step = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return (slide ? slide.offsetWidth : track.clientWidth) + gap;
  };

  const maxScroll = () => track.scrollWidth - track.clientWidth - 1;
  // navigazione circolare: in fondo torna all'inizio e viceversa
  const goNext = () => {
    if (track.scrollLeft >= maxScroll()) track.scrollTo({ left: 0, behavior: "smooth" });
    else track.scrollBy({ left: step(), behavior: "smooth" });
  };
  const goPrev = () => {
    if (track.scrollLeft <= 0) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    else track.scrollBy({ left: -step(), behavior: "smooth" });
  };

  prev && prev.addEventListener("click", () => { goPrev(); startAuto(); });
  next && next.addEventListener("click", () => { goNext(); startAuto(); });

  /* autoplay ogni 4s — in pausa su hover/drag, tab nascosta,
     carosello fuori viewport o prefers-reduced-motion */
  const AUTOPLAY_MS = 4000;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
}

/* ---------- Hero chips: su mobile sono pallini tondi; al tap si
   espande la pill completa. Fisarmonica: massimo una aperta. ---------- */
function initHeroChips() {
  const chips = document.querySelectorAll(".hero-chips .chip");
  if (!chips.length) return;
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const wasOpen = chip.classList.contains("open");
      chips.forEach((c) => {
        c.classList.remove("open");
        c.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        chip.classList.add("open");
        chip.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ---------- Smooth scroll (Lenis) ---------- */
function initSmoothScroll() {
  if (typeof Lenis !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  window.__lenis = lenis; // usato dalla lightbox per fermare/riprendere lo scroll
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);

  // anchor interni: delega a lenis
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const el = document.querySelector(a.getAttribute("href"));
      if (el) { e.preventDefault(); lenis.scrollTo(el); }
    });
  });
}
