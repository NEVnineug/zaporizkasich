// Generates favicons/app icons and video posters
import fs from 'node:fs';
import sharp from 'sharp';
const svg = fs.readFileSync('src/assets/brand/kozak.svg', 'utf8');
const path = svg.match(/<path[^>]+>/)[0].replace(/fill="[^"]*"/, '').replace('<path', '<path fill="#FFEEAF"');
const [x, y, w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
const icon = (rx) => {
  const S = 512, pad = 70, scale = (S - pad * 2) / Math.max(w, h);
  const tx = (S - w * scale) / 2 - x * scale, ty = (S - h * scale) / 2 - y * scale;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}"><rect width="${S}" height="${S}" rx="${rx}" fill="#5D311B"/><g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${scale.toFixed(4)})">${path}</g></svg>`;
};
fs.writeFileSync('src/assets/brand/favicon.svg', icon(96));
const sq = Buffer.from(icon(0));
await sharp(Buffer.from(icon(96))).resize(32, 32).png().toFile('src/assets/brand/favicon-32.png');
await sharp(sq).resize(180, 180).png().toFile('src/assets/brand/apple-touch-icon.png');
await sharp(sq).resize(192, 192).png().toFile('src/assets/brand/icon-192.png');
await sharp(sq).resize(512, 512).png().toFile('src/assets/brand/icon-512.png');
const S = process.env.SCRATCH;
if (S) {
  await sharp(`${S}/tour-poster.jpg`).resize(1600).webp({ quality: 74 }).toFile('src/assets/video/hotel-tour-poster.webp');
  await sharp(`${S}/rest-poster.jpg`).resize(1600).webp({ quality: 72 }).toFile('src/assets/video/restaurant-poster.webp');
}
console.log('brand ok');
