/**
 * Post-build script ONLY for the GitHub Pages preview workflow.
 * Rewrites root-relative paths under `dist/` to work under `/web_ferramentamosoni/`
 * and blocks search-engine indexing on the preview copy.
 * Production builds on Netlify never run this script.
 */
import fs from "node:fs";
import path from "node:path";

const DIST_DIR = path.resolve("dist");
const BASE = (process.env.GH_PAGES_BASE || "/web_ferramentamosoni").replace(/\/+$/, "");

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function prefixPath(p) {
  if (!p.startsWith("/") || p.startsWith("//")) return p;
  if (p === BASE || p.startsWith(`${BASE}/`)) return p;
  return `${BASE}${p}`;
}

function rewriteCssUrls(text) {
  return text.replace(
    /url\(\s*(["']?)(\/(?!\/)[^)"']*)\1\s*\)/g,
    (_m, quote, urlPath) => `url(${quote}${prefixPath(urlPath)}${quote})`
  );
}

function rewriteHtml(html) {
  // Rewrite href, src, action, poster, data-tl-img attributes with root-relative paths
  let out = html.replace(
    /\b(href|src|action|poster|data-tl-img)=(["'])(\/(?!\/)[^"']*)\2/g,
    (_m, attr, quote, urlPath) => `${attr}=${quote}${prefixPath(urlPath)}${quote}`
  );

  // Rewrite inline CSS url(...)
  out = rewriteCssUrls(out);

  // Force noindex, nofollow on the preview copy
  if (/<meta\s+name=["']robots["'][^>]*>/i.test(out)) {
    out = out.replace(
      /<meta\s+name=["']robots["'][^>]*>/gi,
      '<meta name="robots" content="noindex, nofollow">'
    );
  } else {
    out = out.replace(
      /<head([^>]*)>/i,
      '<head$1>\n    <meta name="robots" content="noindex, nofollow">'
    );
  }

  return out;
}

const files = walk(DIST_DIR);
let htmlCount = 0;
let cssCount = 0;

for (const file of files) {
  if (file.endsWith(".html")) {
    const orig = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, rewriteHtml(orig), "utf8");
    htmlCount++;
  } else if (file.endsWith(".css")) {
    const orig = fs.readFileSync(file, "utf8");
    fs.writeFileSync(file, rewriteCssUrls(orig), "utf8");
    cssCount++;
  }
}

// Block all crawlers on the GitHub Pages preview
fs.writeFileSync(
  path.join(DIST_DIR, "robots.txt"),
  "User-agent: *\nDisallow: /\n",
  "utf8"
);

// Prevent Jekyll from ignoring _astro/
fs.writeFileSync(path.join(DIST_DIR, ".nojekyll"), "", "utf8");

console.log(
  `[gh-pages] Prepared ${htmlCount} HTML and ${cssCount} CSS files for base "${BASE}" (noindex + robots.txt blocked).`
);
