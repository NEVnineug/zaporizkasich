// Checks every local link/asset referenced from dist/**/*.html resolves to a file
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dist');
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((f) => { const p = path.join(d, f.name); f.isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(dist);
let broken = 0, checked = 0, ids = 0;
const external = new Set();
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const refs = [];
  html.replace(/\s(?:href|src|poster|data-src)="([^"]+)"/g, (m, u) => refs.push(u));
  html.replace(/\s(?:srcset|imagesrcset)="([^"]+)"/g, (m, s) => s.split(',').forEach((x) => refs.push(x.trim().split(/\s+/)[0])));
  for (let u of refs) {
    if (/^(mailto:|tel:|data:|javascript:)/.test(u)) continue;
    if (/^https?:/.test(u)) { external.add(u.split('?')[0]); continue; }
    if (u.startsWith('#')) {
      const id = u.slice(1);
      if (id && !html.includes(`id="${id}"`)) { console.log('MISSING ANCHOR', path.relative(dist, file), u); broken++; }
      ids++; continue;
    }
    const base = process.env.BASE_PATH || '/';
    let clean = u.split('#')[0].split('?')[0];
    if (base !== '/' && clean.startsWith(base)) clean = '/' + clean.slice(base.length);
    let target = clean.startsWith('/') ? path.join(dist, clean) : path.resolve(path.dirname(file), clean);
    if (target.endsWith('api/lead.php')) continue;
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    checked++;
    if (!fs.existsSync(target)) { console.log('BROKEN', path.relative(dist, file), '→', u); broken++; }
  }
}
console.log(`${files.length} html files, ${checked} local refs, ${ids} anchors, ${broken} broken`);
console.log('External:', [...external].sort().join('\n  '));
process.exit(broken ? 1 : 0);
