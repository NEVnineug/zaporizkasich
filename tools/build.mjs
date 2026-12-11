// Static site builder: renders all pages from src/ into dist/
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ctx } from '../src/templates/helpers.mjs';
import { layout } from '../src/templates/layout.mjs';
import { buildPages, redirects } from '../src/templates/pages.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://zaporizkasich.com/';

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const copyDir = (from, to, filter = () => true) => {
  if (!fs.existsSync(from)) return;
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, f.name), b = path.join(to, f.name);
    if (f.isDirectory()) copyDir(a, b, filter);
    else if (filter(f.name)) fs.copyFileSync(a, b);
  }
};

// ---- assets ----
const A = path.join(root, 'src/assets');
copyDir(path.join(A, 'img'), path.join(dist, 'assets/img'));
copyDir(path.join(A, 'video'), path.join(dist, 'assets/video'));
copyDir(path.join(A, 'brand'), path.join(dist, 'assets/brand'));
copyDir(path.join(A, 'css'), path.join(dist, 'assets/css'));
copyDir(path.join(A, 'js'), path.join(dist, 'assets/js'));

// fonts from @fontsource packages
const fonts = [
  ['@fontsource/gabriela', ['gabriela-cyrillic-400-normal.woff2', 'gabriela-latin-400-normal.woff2']],
  ['@fontsource/marck-script', ['marck-script-cyrillic-400-normal.woff2', 'marck-script-latin-400-normal.woff2']],
  ['@fontsource/cookie', ['cookie-latin-400-normal.woff2']],
  ['@fontsource-variable/manrope', ['manrope-cyrillic-wght-normal.woff2', 'manrope-latin-wght-normal.woff2']],
];
fs.mkdirSync(path.join(dist, 'assets/fonts'), { recursive: true });
for (const [pkg, files] of fonts) {
  for (const f of files) fs.copyFileSync(path.join(root, 'node_modules', pkg, 'files', f), path.join(dist, 'assets/fonts', f));
}

// cache-busting version from css+js content
const v = crypto.createHash('md5')
  .update(fs.readFileSync(path.join(A, 'css/main.css')))
  .update(fs.readFileSync(path.join(A, 'js/main.js')))
  .digest('hex').slice(0, 8);

// ---- pages ----
const pages = buildPages();
const sitemap = [];
for (const make of pages) {
  ctx.path = '';
  const probe = make();
  const isFile = probe.path.endsWith('.html');
  ctx.path = isFile ? '' : probe.path;
  const page = make();
  let html = layout({ ...page, v });
  if (page.absoluteRoot) {
    // 404 is served from any URL depth: make root-relative links absolute
    const base = process.env.BASE_PATH || '/';
    html = html.replace(/(["\s,])\.\/(?=[a-z])/g, '$1' + base).replace(/(href|src)="\.\/"/g, `$1="${base}"`).replace(/href="\/(rooms-2|bronyuvannya)\/"/g, `href="${base}$1/"`).replace(/href="\/"/g, `href="${base}"`);
  }
  const out = isFile ? path.join(dist, page.path) : path.join(dist, page.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  if (!page.noindex) sitemap.push(page.path);
}

// ---- legacy redirects ----
for (const [from, to] of redirects) {
  ctx.path = from;
  const depth = from.split('/').filter(Boolean).length;
  const rel = '../'.repeat(depth) + to || './';
  const html = `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Перенаправлення…</title><link rel="canonical" href="${SITE}${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${rel || './'}"></head><body><p><a href="${rel || './'}">Перейти на нову сторінку</a></p></body></html>`;
  const out = path.join(dist, from, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

// ---- sitemap, robots, manifest ----
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><priority>${p === '' ? '1.0' : p.split('/').length > 2 ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}sitemap.xml\n`);
fs.writeFileSync(path.join(dist, 'site.webmanifest'), JSON.stringify({
  name: 'Готель «Запорізька Січ», Буковель', short_name: 'Запорізька Січ', start_url: './', display: 'browser',
  background_color: '#FBF9F1', theme_color: '#3E1F10', lang: 'uk',
  icons: [{ src: 'assets/brand/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

// ---- server files (PHP hosting) ----
copyDir(path.join(root, 'server'), dist, () => true);
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

console.log(`Built ${pages.length} pages + ${redirects.length} redirects → dist/ (v=${v})`);
