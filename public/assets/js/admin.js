/* Admin prodotti | Ferramenta Mosoni
 * Auth: Netlify Identity. Dati: Git Gateway API (/.netlify/git/github/...).
 * Salvataggi = commit con [skip netlify] → nessun rebuild. Il pulsante
 * «Pubblica» crea un commit vuoto senza skip → rebuild del sito.
 * Funziona solo sul sito pubblicato su Netlify (in locale le API non esistono).
 */

'use strict';

const REPO_API = '/.netlify/git/github';
const CONTENTS_API = `${REPO_API}/contents`;
const PRODUCTS_PATH = 'src/data/products.json';
const UPLOAD_DIR = 'public/images/uploads';
const SKIP_BUILD = '[skip netlify]';
const FALLBACK_BRANCHES = ['master', 'main'];
const IMG_MAX_PX = 1200;
const IMG_QUALITY = 0.82;

const $ = (sel) => document.querySelector(sel);

const state = {
  user: null,
  branch: null,
  sha: null,
  products: [],
  editingId: null,
  pendingImage: null, // dataURL compressa, in attesa di upload al salvataggio
  dirty: false,       // true = commit salvati ma non ancora pubblicati
  selectMode: false,
  selectedIds: new Set(),
  scanStream: null,
  zxingReader: null,
  scanTimer: null,
};

/* ---------- UI helpers ---------- */

let toastTimer = null;
function toast(msg, isError = false) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.toggle('error', isError);
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 4000);
}

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const b64ToText = (b64) => {
  const bin = atob(b64.replace(/\n/g, ''));
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
};

const textToB64 = (text) => {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 8192) {
    bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(bin);
};

/* ---------- Auth ---------- */

function onLogin(user) {
  state.user = user;
  $('#view-login').hidden = true;
  $('#view-app').hidden = false;
  $('#user-box').hidden = false;
  $('#user-email').textContent = user.email || '';
  loadProducts();
}

function initAuth() {
  const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname);
  if (isLocal) $('#login-hint').hidden = false;

  if (typeof netlifyIdentity === 'undefined') {
    toast('Widget Netlify Identity non caricato (sei in locale?)', true);
    return;
  }
  // Gli handler vanno registrati PRIMA di init(): l'evento 'init' può
  // essere emesso durante init() stesso e andrebbe perso.
  netlifyIdentity.on('init', (u) => u && onLogin(u));
  netlifyIdentity.on('login', (u) => {
    netlifyIdentity.close();
    onLogin(u);
  });
  netlifyIdentity.on('logout', () => location.reload());
  netlifyIdentity.init();

  // Fallback: se la sessione esiste già ma 'init' è andato perso,
  // entra comunque senza aprire il widget ("already logged in as…").
  const current = netlifyIdentity.currentUser();
  if (current) onLogin(current);

  $('#btn-login').addEventListener('click', () => {
    const u = netlifyIdentity.currentUser();
    if (u) onLogin(u);
    else netlifyIdentity.open('login');
  });
  $('#btn-logout').addEventListener('click', () => netlifyIdentity.logout());
}

/* ---------- Git Gateway API ---------- */

async function api(path, options = {}) {
  const token = await state.user.jwt();
  const res = await fetch(`${REPO_API}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Git API ${res.status}: ${body.slice(0, 200)}`);
  }
  return res.json();
}

async function detectBranch() {
  try {
    const repo = await api('');
    if (repo && repo.default_branch) return repo.default_branch;
  } catch {
    /* ignora, prova i fallback */
  }
  for (const b of FALLBACK_BRANCHES) {
    try {
      await api(`/contents/${PRODUCTS_PATH}?ref=${b}`);
      return b;
    } catch {
      /* prova il prossimo */
    }
  }
  return 'master';
}

async function getFile(path) {
  const data = await api(`/contents/${path}?ref=${state.branch}`);
  return { sha: data.sha, text: b64ToText(data.content) };
}

async function putFile(path, b64Content, message, sha = undefined) {
  const body = {
    message: `${message} ${SKIP_BUILD}`,
    content: b64Content,
    branch: state.branch,
  };
  if (sha) body.sha = sha;
  const res = await api(`/contents/${path}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  });
  markDirty();
  return res;
}

/* ---------- Prodotti ---------- */

async function loadProducts() {
  try {
    if (!state.branch) state.branch = await detectBranch();
    const file = await getFile(PRODUCTS_PATH);
    state.sha = file.sha;
    const parsed = JSON.parse(file.text);
    state.products = Array.isArray(parsed.products) ? parsed.products : [];
    renderList();
    refreshPublishState(); // non bloccante
  } catch (err) {
    console.error(err);
    toast('Errore nel caricamento: ' + err.message, true);
  }
}

async function saveProducts(message) {
  const b64 = textToB64(JSON.stringify({ products: state.products }, null, 2) + '\n');
  try {
    await putFile(PRODUCTS_PATH, b64, message, state.sha);
  } catch (err) {
    // Conflitto di sha: rileggo e riprovo una volta
    const file = await getFile(PRODUCTS_PATH);
    state.sha = file.sha;
    await putFile(PRODUCTS_PATH, b64, message, state.sha);
  }
  const file = await getFile(PRODUCTS_PATH);
  state.sha = file.sha;
}

/* ---------- Pubblicazione ---------- */

function markDirty() {
  state.dirty = true;
  updatePublishBar();
}

function updatePublishBar() {
  $('#publish-bar').hidden = !state.dirty;
  document.body.classList.toggle('has-publish-bar', state.dirty);
}

// Se l'ultimo commit del branch è un salvataggio «[skip netlify]», ci sono
// modifiche non pubblicate — vale anche per salvataggi di altri utenti.
async function refreshPublishState() {
  try {
    const ref = await api(`/git/ref/heads/${state.branch}`);
    const commit = await api(`/git/commits/${ref.object.sha}`);
    state.dirty = (commit.message || '').includes(SKIP_BUILD);
  } catch {
    state.dirty = false;
  }
  updatePublishBar();
}

// Commit vuoto (stesso tree, messaggio senza skip): il push su GitHub
// innesca il rebuild Netlify come un normale push.
async function publish() {
  const ref = await api(`/git/ref/heads/${state.branch}`);
  const headSha = ref.object.sha;
  const head = await api(`/git/commits/${headSha}`);
  const commit = await api('/git/commits', {
    method: 'POST',
    body: JSON.stringify({
      message: 'Admin: pubblica modifiche',
      tree: head.tree.sha,
      parents: [headSha],
    }),
  });
  await api(`/git/refs/heads/${state.branch}`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commit.sha }),
  });
}

async function onPublish() {
  const btn = $('#btn-publish');
  btn.disabled = true;
  try {
    await publish();
    state.dirty = false;
    updatePublishBar();
    toast('Pubblicato. Il sito si aggiorna in ~1 minuto.');
  } catch (err) {
    console.error(err);
    toast('Errore pubblicazione: ' + err.message, true);
  } finally {
    btn.disabled = false;
  }
}

function getFilteredProducts() {
  const q = ($('#search').value || '').toLowerCase().trim();
  return state.products.filter(
    (p) =>
      !q ||
      (p.name || '').toLowerCase().includes(q) ||
      (p.brand || '').toLowerCase().includes(q) ||
      (p.sku || '').toLowerCase().includes(q) ||
      (p.barcode || '').includes(q)
  );
}

function getSelectableProducts() {
  const filtered = getFilteredProducts();
  const active = filtered.filter((p) => !p.hidden);
  const hiddenSec = $('#hidden-section');
  const includeHidden = (hiddenSec && hiddenSec.open) || active.length === 0;
  return includeHidden ? filtered : active;
}

function updateBulkBar() {
  const bar = $('#bulk-bar');
  const toggleBtn = $('#btn-select-mode');
  bar.hidden = !state.selectMode;
  toggleBtn.classList.toggle('btn-select-active', state.selectMode);
  if (!state.selectMode) return;

  const selectable = getSelectableProducts();
  const selected = state.products.filter((p) => state.selectedIds.has(p.id));
  const count = selected.length;
  $('#bulk-count').textContent =
    count === 1 ? '1 selezionato' : `${count} selezionati`;

  const delBtn = $('#btn-bulk-delete');
  delBtn.disabled = count === 0;
  delBtn.textContent = count > 0 ? `Elimina (${count})` : 'Elimina';

  const hideBtn = $('#btn-bulk-hide');
  const allSelectedHidden = count > 0 && selected.every((p) => !!p.hidden);
  hideBtn.disabled = count === 0;
  hideBtn.textContent =
    count > 0
      ? `${allSelectedHidden ? 'Mostra' : 'Nascondi'} (${count})`
      : 'Nascondi';

  const allVisibleSelected =
    selectable.length > 0 && selectable.every((p) => state.selectedIds.has(p.id));
  $('#btn-select-all').textContent = allVisibleSelected ? 'Nessuno' : 'Tutti';
  $('#btn-select-all').disabled = selectable.length === 0;
}

function toggleSelectMode(force) {
  state.selectMode = typeof force === 'boolean' ? force : !state.selectMode;
  if (!state.selectMode) state.selectedIds.clear();
  renderList();
}

function toggleSelectAll() {
  const selectable = getSelectableProducts();
  const allSelected =
    selectable.length > 0 && selectable.every((p) => state.selectedIds.has(p.id));
  if (allSelected) {
    for (const p of selectable) state.selectedIds.delete(p.id);
  } else {
    for (const p of selectable) state.selectedIds.add(p.id);
  }
  renderList();
}

async function onBulkToggleHide() {
  const selected = state.products.filter((p) => state.selectedIds.has(p.id));
  if (!selected.length) return;
  const allHidden = selected.every((p) => !!p.hidden);
  const nextHidden = !allHidden;
  const verb = nextHidden ? 'Nascondere' : 'Mostrare in vetrina';
  const label =
    selected.length === 1
      ? `"${selected[0].name}"`
      : `${selected.length} prodotti selezionati`;
  if (!confirm(`${verb} ${label}?`)) return;

  const btn = $('#btn-bulk-hide');
  btn.disabled = true;
  try {
    const ids = new Set(selected.map((p) => p.id));
    for (const p of state.products) {
      if (!ids.has(p.id)) continue;
      if (nextHidden) p.hidden = true;
      else delete p.hidden;
    }
    const actionWord = nextHidden
      ? (selected.length === 1 ? 'nascosto' : 'nascosti')
      : (selected.length === 1 ? 'ripristinato' : 'ripristinati');
    const msg =
      selected.length === 1
        ? `Admin: ${actionWord} "${selected[0].name}"`
        : `Admin: ${actionWord} ${selected.length} prodotti`;
    await saveProducts(msg);
    state.selectedIds.clear();
    state.selectMode = false;
    renderList();
    toast(
      selected.length === 1
        ? `${nextHidden ? 'Nascosto' : 'Ripristinato'}, premi «Pubblica» per aggiornare il sito.`
        : `${selected.length} prodotti ${nextHidden ? 'nascosti' : 'ripristinati'}, premi «Pubblica» per aggiornare il sito.`
    );
  } catch (err) {
    console.error(err);
    toast('Errore aggiornamento: ' + err.message, true);
    updateBulkBar();
  }
}

async function onBulkDelete() {
  const toDelete = state.products.filter((p) => state.selectedIds.has(p.id));
  if (!toDelete.length) return;
  const label =
    toDelete.length === 1
      ? `"${toDelete[0].name}"`
      : `${toDelete.length} prodotti selezionati`;
  if (!confirm(`Eliminare ${label}?`)) return;

  const btn = $('#btn-bulk-delete');
  btn.disabled = true;
  try {
    const ids = new Set(toDelete.map((p) => p.id));
    state.products = state.products.filter((p) => !ids.has(p.id));
    const msg =
      toDelete.length === 1
        ? `Admin: eliminato "${toDelete[0].name}"`
        : `Admin: eliminati ${toDelete.length} prodotti`;
    await saveProducts(msg);
    state.selectedIds.clear();
    state.selectMode = false;
    renderList();
    toast(
      toDelete.length === 1
        ? 'Eliminato, premi «Pubblica» per aggiornare il sito.'
        : `${toDelete.length} prodotti eliminati, premi «Pubblica» per aggiornare il sito.`
    );
  } catch (err) {
    console.error(err);
    toast('Errore eliminazione: ' + err.message, true);
    updateBulkBar();
  }
}

function buildProductItem(p) {
  const li = document.createElement('li');
  const isSelected = state.selectMode && state.selectedIds.has(p.id);
  li.className =
    'product-item' +
    (p.hidden ? ' is-hidden' : '') +
    (isSelected ? ' selected' : '');

  if (state.selectMode) {
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.className = 'select-check';
    cb.checked = isSelected;
    cb.setAttribute('aria-label', `Seleziona ${p.name}`);
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => {
      if (cb.checked) state.selectedIds.add(p.id);
      else state.selectedIds.delete(p.id);
      li.classList.toggle('selected', cb.checked);
      updateBulkBar();
    });
    li.appendChild(cb);

    li.addEventListener('click', () => {
      const next = !state.selectedIds.has(p.id);
      if (next) state.selectedIds.add(p.id);
      else state.selectedIds.delete(p.id);
      cb.checked = next;
      li.classList.toggle('selected', next);
      updateBulkBar();
    });
  } else {
    li.addEventListener('click', () => openForm(p));
  }

  if (p.img) {
    const img = document.createElement('img');
    img.src = p.img;
    img.alt = '';
    img.loading = 'lazy';
    li.appendChild(img);
  } else {
    const ph = document.createElement('div');
    ph.className = 'no-img';
    ph.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>';
    li.appendChild(ph);
  }

  const info = document.createElement('div');
  info.className = 'product-info';

  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = p.name + (p.featured && !p.hidden ? ' ★' : '');
  if (p.hidden) {
    const badge = document.createElement('span');
    badge.className = 'hidden-badge';
    badge.textContent = 'Nascosto';
    name.appendChild(badge);
  }
  info.appendChild(name);

  const meta = document.createElement('div');
  meta.className = 'meta';
  const bits = [];
  if (p.price != null) bits.push(`€${p.price}`);
  if (p.oldPrice != null) bits.push(`(era €${p.oldPrice})`);
  if (p.brand) bits.push(`· ${p.brand}`);
  if (p.stock === 'limited') bits.push('· ultimi pezzi');
  else if (p.stock === 'order') bits.push('· su ordinazione');
  if (p.barcode) bits.push(`· ${p.barcode}`);
  meta.textContent = bits.join(' ');
  info.appendChild(meta);

  li.appendChild(info);
  return li;
}

function renderList() {
  const list = $('#product-list');
  const hiddenList = $('#hidden-list');
  const hiddenSec = $('#hidden-section');
  const hiddenSummary = $('#hidden-summary');
  list.innerHTML = '';
  hiddenList.innerHTML = '';

  const items = getFilteredProducts();
  const activeItems = items.filter((p) => !p.hidden);
  const hiddenItems = items.filter((p) => !!p.hidden);

  $('#empty-msg').hidden = activeItems.length > 0;
  for (const p of activeItems) list.appendChild(buildProductItem(p));

  hiddenSec.hidden = hiddenItems.length === 0;
  hiddenSummary.textContent = `Prodotti nascosti (${hiddenItems.length})`;
  for (const p of hiddenItems) hiddenList.appendChild(buildProductItem(p));

  updateBulkBar();
}

/* ---------- Form ---------- */

function openForm(product) {
  state.editingId = product ? product.id : null;
  state.pendingImage = null;

  $('#form-title').textContent = product ? 'Modifica prodotto' : 'Nuovo prodotto';
  $('#f-barcode').value = product?.barcode || '';
  $('#f-name').value = product?.name || '';
  $('#f-brand').value = product?.brand || '';
  $('#f-sku').value = product?.sku || '';
  $('#f-stock').value = product?.stock || 'in-store';
  $('#f-price').value = product?.price ?? '';
  $('#f-oldprice').value = product?.oldPrice ?? '';
  $('#f-cat').value = product?.cat || 'giardino';
  $('#f-tag').value = product?.tag || '';
  $('#f-featured').checked = !!product?.featured;
  $('#f-hidden').checked = !!product?.hidden;
  $('#f-img-url').value = product?.img || '';
  $('#f-desc-it').value = product?.desc?.it || '';
  $('#f-desc-de').value = product?.desc?.de || '';
  $('#f-desc-en').value = product?.desc?.en || '';
  $('#f-desc-fr').value = product?.desc?.fr || '';
  $('#btn-delete').hidden = !product;
  $('#form-msg').hidden = true;
  $('#barcode-msg').hidden = true;

  updateImagePreview();
  $('#sheet').hidden = false;
}

function closeForm() {
  $('#sheet').hidden = true;
  state.pendingImage = null;
}

function updateImagePreview() {
  const preview = $('#img-preview');
  const src = state.pendingImage || $('#f-img-url').value;
  if (src) {
    preview.src = src;
    preview.hidden = false;
    $('#btn-img-clear').hidden = false;
  } else {
    preview.hidden = true;
    $('#btn-img-clear').hidden = true;
  }
}

function formMessage(msg, isError = true) {
  const el = $('#form-msg');
  el.textContent = msg;
  el.style.color = isError ? 'var(--danger)' : 'var(--muted)';
  el.hidden = false;
}

async function onSubmit(e) {
  e.preventDefault();
  const name = $('#f-name').value.trim();
  const price = parseFloat($('#f-price').value);
  const descIt = $('#f-desc-it').value.trim();
  if (!name || !Number.isFinite(price) || !descIt) {
    formMessage('Compila nome, prezzo e descrizione IT.');
    return;
  }

  const btn = $('#btn-save');
  btn.disabled = true;
  formMessage('Salvataggio in corso…', false);

  try {
    // 1. Upload immagine se c'è una nuova foto in attesa
    let imgPath = $('#f-img-url').value.trim();
    if (state.pendingImage) {
      const id = state.editingId || slugify(name) || 'prodotto';
      const filename = `${id}-${Date.now().toString(36)}.jpg`;
      const b64 = state.pendingImage.split(',')[1];
      await putFile(
        `${UPLOAD_DIR}/${filename}`,
        b64,
        `Admin: foto ${filename}`
      );
      imgPath = `/images/uploads/${filename}`;
    }

    // 2. Costruisci l'oggetto prodotto
    const oldPrice = parseFloat($('#f-oldprice').value);
    const descDe = $('#f-desc-de').value.trim();
    const descEn = $('#f-desc-en').value.trim();
    const descFr = $('#f-desc-fr').value.trim();
    const existing = state.products.find((p) => p.id === state.editingId);

    const product = { ...(existing || {}) };
    product.id = existing ? existing.id : uniqueId(slugify(name));
    product.name = name;
    product.cat = $('#f-cat').value;
    product.price = price;
    if (Number.isFinite(oldPrice) && oldPrice > 0) product.oldPrice = oldPrice;
    else delete product.oldPrice;
    const tag = $('#f-tag').value;
    if (tag) product.tag = tag;
    else delete product.tag;
    if ($('#f-featured').checked) product.featured = true;
    else delete product.featured;
    if ($('#f-hidden').checked) product.hidden = true;
    else delete product.hidden;
    if (imgPath) product.img = imgPath;
    else delete product.img;
    const barcode = $('#f-barcode').value.trim();
    if (barcode) product.barcode = barcode;
    else delete product.barcode;
    const brand = $('#f-brand').value.trim();
    if (brand) product.brand = brand;
    else delete product.brand;
    const sku = $('#f-sku').value.trim();
    if (sku) product.sku = sku;
    else delete product.sku;
    const stock = $('#f-stock').value;
    if (stock && stock !== 'in-store') product.stock = stock;
    else delete product.stock;
    product.desc = { it: descIt };
    if (descDe) product.desc.de = descDe;
    else delete product.desc.de;
    if (descEn) product.desc.en = descEn;
    else delete product.desc.en;
    if (descFr) product.desc.fr = descFr;
    else delete product.desc.fr;

    if (existing) {
      const idx = state.products.findIndex((p) => p.id === existing.id);
      state.products[idx] = product;
    } else {
      state.products.push(product);
    }

    // 3. Commit su GitHub
    await saveProducts(`Admin: ${existing ? 'modifica' : 'nuovo'} "${name}"`);
    closeForm();
    renderList();
    toast('Salvato, premi «Pubblica» per aggiornare il sito.');
  } catch (err) {
    console.error(err);
    formMessage('Errore: ' + err.message);
  } finally {
    btn.disabled = false;
  }
}

function uniqueId(base) {
  let id = base || 'prodotto';
  let n = 2;
  const ids = new Set(state.products.map((p) => p.id));
  while (ids.has(id)) id = `${base}-${n++}`;
  return id;
}

async function onDelete() {
  const product = state.products.find((p) => p.id === state.editingId);
  if (!product) return;
  if (!confirm(`Eliminare "${product.name}"?`)) return;

  const btn = $('#btn-delete');
  btn.disabled = true;
  try {
    state.products = state.products.filter((p) => p.id !== product.id);
    await saveProducts(`Admin: eliminato "${product.name}"`);
    closeForm();
    renderList();
    toast('Eliminato, non ancora pubblicato.');
  } catch (err) {
    console.error(err);
    formMessage('Errore: ' + err.message);
  } finally {
    btn.disabled = false;
  }
}

/* ---------- Immagini ---------- */

async function processImage(file) {
  let source;
  if (typeof createImageBitmap === 'function') {
    source = await createImageBitmap(file);
  } else {
    source = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }
  const w = source.width;
  const h = source.height;
  const scale = Math.min(1, IMG_MAX_PX / Math.max(w, h));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', IMG_QUALITY);
}

async function onFilePicked(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    state.pendingImage = await processImage(file);
    updateImagePreview();
  } catch (err) {
    console.error(err);
    toast('Impossibile leggere l’immagine', true);
  }
}

/* ---------- Barcode ---------- */

const BARCODE_FORMATS = [
  'ean_13',
  'ean_8',
  'upc_a',
  'upc_e',
  'code_128',
  'code_39',
  'itf',
  'qr_code',
];

async function startScanner() {
  $('#scanner').hidden = false;
  const video = $('#scan-video');
  try {
    state.scanStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false,
    });
    video.srcObject = state.scanStream;
    await video.play();
  } catch (err) {
    console.error(err);
    stopScanner();
    toast('Fotocamera non disponibile: ' + err.message, true);
    return;
  }

  if ('BarcodeDetector' in window) {
    const detector = new BarcodeDetector({ formats: BARCODE_FORMATS });
    state.scanTimer = setInterval(async () => {
      try {
        const codes = await detector.detect(video);
        if (codes.length) onScan(codes[0].rawValue);
      } catch {
        /* frame non pronto */
      }
    }, 300);
  } else {
    // Fallback ZXing (Safari/iOS)
    try {
      await loadScript(
        'https://unpkg.com/@zxing/browser@0.1.5/umd/index.min.js'
      );
      const reader = new ZXingBrowser.BrowserMultiFormatReader();
      state.zxingReader = reader;
      reader.decodeFromVideoElement(video, (result) => {
        if (result) onScan(result.getText());
      });
    } catch (err) {
      console.error(err);
      stopScanner();
      toast('Scanner non supportato su questo browser', true);
    }
  }
}

function stopScanner() {
  clearInterval(state.scanTimer);
  state.scanTimer = null;
  if (state.zxingReader && typeof state.zxingReader.release === 'function') {
    try {
      state.zxingReader.release();
    } catch {
      /* ignore */
    }
  }
  state.zxingReader = null;
  if (state.scanStream) {
    state.scanStream.getTracks().forEach((t) => t.stop());
    state.scanStream = null;
  }
  $('#scan-video').srcObject = null;
  $('#scanner').hidden = true;
}

function onScan(code) {
  stopScanner();
  $('#f-barcode').value = code;
  const msg = $('#barcode-msg');

  const existing = state.products.find((p) => p.barcode === code);
  if (existing && existing.id !== state.editingId) {
    msg.textContent = `Questo codice è già assegnato a "${existing.name}".`;
    msg.hidden = false;
    return;
  }

  msg.textContent = 'Cerco il prodotto online…';
  msg.hidden = false;
  lookupBarcode(code).then((title) => {
    if (title) {
      msg.textContent = `Trovato: ${title}`;
      if (!$('#f-name').value.trim()) $('#f-name').value = title;
    } else {
      msg.textContent =
        'Prodotto non trovato online: compila il nome a mano.';
    }
  });
}

async function lookupBarcode(code) {
  try {
    const res = await fetch(
      `https://api.upcitemdb.com/prod/trial/lookup?upc=${encodeURIComponent(code)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    const item = data.items && data.items[0];
    return item ? item.title || null : null;
  } catch {
    return null;
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

/* ---------- Init ---------- */

function init() {
  initAuth();

  $('#search').addEventListener('input', renderList);
  $('#btn-select-mode').addEventListener('click', () => toggleSelectMode());
  $('#btn-select-all').addEventListener('click', toggleSelectAll);
  $('#btn-bulk-hide').addEventListener('click', onBulkToggleHide);
  $('#btn-bulk-delete').addEventListener('click', onBulkDelete);
  $('#btn-select-cancel').addEventListener('click', () => toggleSelectMode(false));
  $('#hidden-section').addEventListener('toggle', updateBulkBar);
  $('#btn-new').addEventListener('click', () => {
    if (state.selectMode) toggleSelectMode(false);
    openForm(null);
  });
  $('#btn-close').addEventListener('click', closeForm);
  $('#sheet').addEventListener('click', (e) => {
    if (e.target === $('#sheet')) closeForm();
  });
  $('#product-form').addEventListener('submit', onSubmit);
  $('#btn-delete').addEventListener('click', onDelete);
  $('#btn-publish').addEventListener('click', onPublish);

  $('#btn-photo').addEventListener('click', () => $('#file-camera').click());
  $('#btn-library').addEventListener('click', () => $('#file-library').click());
  $('#file-camera').addEventListener('change', onFilePicked);
  $('#file-library').addEventListener('change', onFilePicked);
  $('#f-img-url').addEventListener('input', () => {
    state.pendingImage = null;
    updateImagePreview();
  });
  $('#btn-img-clear').addEventListener('click', () => {
    state.pendingImage = null;
    $('#f-img-url').value = '';
    updateImagePreview();
  });

  $('#btn-scan').addEventListener('click', startScanner);
  $('#btn-scan-close').addEventListener('click', stopScanner);
}

// Avvisa se si chiude la pagina con modifiche non pubblicate
window.addEventListener('beforeunload', (e) => {
  if (state.dirty) e.preventDefault();
});

document.addEventListener('DOMContentLoaded', init);
