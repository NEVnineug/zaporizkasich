// Optimizes source photos into responsive WebP files and writes src/data/images.json
// Usage: SRC_IMG=/path/to/original/uploads node tools/images.mjs
// Source originals are not stored in the repo (they are the hotel's original uploads).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = process.env.SRC_IMG;
if (!SRC) { console.error('Set SRC_IMG to the folder with original uploads'); process.exit(1); }

const sources = JSON.parse(fs.readFileSync(path.join(root, 'tools/image-sources.json'), 'utf8'));
const media = JSON.parse(fs.readFileSync(path.join(root, 'src/data/media.json'), 'utf8'));
const OUT = path.join(root, 'src/assets/img');
fs.mkdirSync(OUT, { recursive: true });
const manifestPath = path.join(root, 'src/data/images.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};

// collect keys
const keys = new Set();
for (const [group, list] of Object.entries(media)) {
  if (group === 'gallery') continue; // legacy 2018 gallery superseded by newer room photos
  for (const k of list) keys.add(k);
}
const extra = (process.env.EXTRA_KEYS || '').split(',').filter(Boolean);
extra.forEach((k) => keys.add(k));

const WIDTHS = [480, 960, 1600];
const HERO = new Set(['20221122-092013', '20221122-092344', '20221122-094720']);

let done = 0;
for (const key of keys) {
  const file = sources[key];
  if (!file) { console.warn('no source for', key); continue; }
  const src = path.join(SRC, file);
  if (!fs.existsSync(src)) { console.warn('missing file', src); continue; }
  const img = sharp(src, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  let w = meta.width, h = meta.height;
  if ([5, 6, 7, 8].includes(meta.orientation)) [w, h] = [h, w];
  const widths = (HERO.has(key) ? [640, 1280, 1920, 2560] : WIDTHS).filter((x) => x < w * 1.02);
  if (!widths.length || widths[widths.length - 1] < Math.min(w, 1600) * 0.9) widths.push(Math.min(w, HERO.has(key) ? 2560 : 1600));
  const uniq = [...new Set(widths)].sort((a, b) => a - b);
  for (const width of uniq) {
    const out = path.join(OUT, `${key}-${width}.webp`);
    if (fs.existsSync(out)) continue;
    await sharp(src, { failOn: 'none' }).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality: width <= 480 ? 68 : 72, effort: 5 }).toFile(out);
  }
  // tiny blurred placeholder colour
  const { dominant } = await sharp(src, { failOn: 'none' }).rotate().resize(32).stats();
  const hex = '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
  manifest[key] = { w, h, widths: uniq, bg: hex };
  done++;
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1));
console.log('processed', done, 'images');
