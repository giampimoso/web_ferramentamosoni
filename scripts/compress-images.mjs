/**
 * Comprime le immagini in public/images (in place, stesso nome/formato).
 * - ridimensiona a max 1600px sul lato lungo (mai ingrandisce)
 * - JPEG/WebP q78-80, PNG con palette quando conviene
 * - riscrive il file solo se il risultato è più piccolo
 *
 * Uso:  npm run compress-images
 * Gli originali restano nella cronologia git e in backups/images-original.
 */
import sharp from 'sharp';
import { readdir, readFile, stat, writeFile, rename } from 'node:fs/promises';
import { join, extname } from 'node:path';

const ROOT = 'public/images';
const MAX_PX = 1600;
const MIN_BYTES = 100 * 1024; // sotto i 100 KB non vale la pena
const FORMATS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (FORMATS.has(extname(entry.name).toLowerCase())) yield full;
  }
}

const fmt = (n) => (n / 1024).toFixed(0) + ' KB';

let saved = 0;
let totalBefore = 0;
let totalAfter = 0;

for await (const path of walk(ROOT)) {
  const before = (await stat(path)).size;
  totalBefore += before;
  if (before < MIN_BYTES) {
    totalAfter += before;
    continue;
  }

  try {
    // Buffer in ingresso: evita problemi di file-lock su Windows
    const input = await readFile(path);
    const img = sharp(input);
    const meta = await img.metadata();
    if (Math.max(meta.width ?? 0, meta.height ?? 0) > MAX_PX) {
      img.resize({ width: MAX_PX, height: MAX_PX, fit: 'inside' });
    }

    const ext = extname(path).toLowerCase();
    let buf;
    if (ext === '.png') {
      buf = await img.png({ palette: true, quality: 80, compressionLevel: 9 }).toBuffer();
    } else if (ext === '.webp') {
      buf = await img.webp({ quality: 80 }).toBuffer();
    } else {
      buf = await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
    }

    if (buf.length < before) {
      // Scrittura atomica: temp file + rename (il file originale può essere lockato)
      const tmp = `${path}.tmp`;
      await writeFile(tmp, buf);
      await rename(tmp, path);
      saved++;
      totalAfter += buf.length;
      console.log(`${fmt(before)} -> ${fmt(buf.length)}  ${path}`);
    } else {
      totalAfter += before;
      console.log(`skip (no gain)     ${path}`);
    }
  } catch (err) {
    totalAfter += before;
    console.error(`ERRORE ${path}: ${err.message}`);
  }
}

console.log('---');
console.log(`${saved} immagini compresse`);
console.log(`Totale: ${(totalBefore / 1048576).toFixed(1)} MB -> ${(totalAfter / 1048576).toFixed(1)} MB`);
