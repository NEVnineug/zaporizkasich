import fs from 'node:fs';
const images = JSON.parse(fs.readFileSync(new URL('../data/images.json', import.meta.url), 'utf8'));

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Current page context, set by the builder before rendering each page
export const ctx = { path: '' };

/** Relative URL from current page to a site path ('' = home, 'rooms-2/' etc.) */
export function url(target = '') {
  if (/^(https?:|mailto:|tel:|#)/.test(target)) return target;
  const [p, hash = ''] = target.split('#');
  const depth = ctx.path.split('/').filter(Boolean).length;
  const prefix = depth ? '../'.repeat(depth) : './';
  let out = prefix + p;
  if (out === './') out = './';
  return out + (hash ? '#' + hash : '');
}
export const asset = (p) => url('assets/' + p);
export const abs = (p = '') => 'https://zaporizkasich.com/' + p;

export function imgMeta(key) {
  const m = images[key];
  if (!m) throw new Error('Unknown image key: ' + key);
  return m;
}

/**
 * Responsive image. sizes: CSS sizes attr. opts: {alt, cls, eager, ratio}
 */
export function img(key, { alt = '', sizes = '100vw', cls = '', eager = false, fetchpriority = '', attrs = '' } = {}) {
  const m = imgMeta(key);
  const srcset = m.widths.map((w) => `${asset(`img/${key}-${w}.webp`)} ${w}w`).join(', ');
  const fallbackW = m.widths.find((w) => w >= 960) || m.widths[m.widths.length - 1];
  const largest = m.widths[m.widths.length - 1];
  const h = Math.round((m.h / m.w) * largest);
  return `<img src="${asset(`img/${key}-${fallbackW}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${largest}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} ${eager ? 'loading="eager"' : 'loading="lazy"'} decoding="async"${fetchpriority ? ` fetchpriority="${fetchpriority}"` : ''} style="background-color:${m.bg}"${attrs ? ' ' + attrs : ''}>`;
}
export const imgSrc = (key, w = 1600) => {
  const m = imgMeta(key);
  const width = m.widths.find((x) => x >= w) || m.widths[m.widths.length - 1];
  return `img/${key}-${width}.webp`;
};
export const largestSrc = (key) => { const m = imgMeta(key); return `img/${key}-${m.widths[m.widths.length - 1]}.webp`; };

export const icon = (name, cls = '') => `<svg class="i${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export const kozakPath = fs.readFileSync(new URL('../assets/brand/kozak.svg', import.meta.url), 'utf8')
  .match(/<path[^>]+>/)[0];
export const kozakViewBox = fs.readFileSync(new URL('../assets/brand/kozak.svg', import.meta.url), 'utf8')
  .match(/viewBox="([^"]+)"/)[1];
export const kozak = (cls = '') => `<svg class="kozak${cls ? ' ' + cls : ''}" viewBox="${kozakViewBox}" aria-hidden="true" focusable="false">${kozakPath}</svg>`;

export const plural = (n, one, few, many) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
};
export const guestsText = (n) => `до ${n} ${plural(n, 'гостя', 'гостей', 'гостей')}`;

export const ornament = (cls = '') => `<div class="ornament${cls ? ' ' + cls : ''}" aria-hidden="true"><span></span>${kozak()}<span></span></div>`;

// SVG icon sprite — simple 24px line icons drawn for this site
export const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-external" viewBox="0 0 24 24"><path d="M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h3.2l1.6 4-2.2 1.4a11 11 0 0 0 7 7l1.4-2.2 4 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 10h17M8 3v4m8-4v4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5M15.5 5.2a3 3 0 0 1 0 5.8M17.5 14.7c1.9.6 3.1 2.2 3.5 4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-area" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/></symbol>
<symbol id="i-bed" viewBox="0 0 24 24"><path d="M3 18V6m0 7h18v5M21 13v-2a3 3 0 0 0-3-3h-7v5M3 18h18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7" cy="10" r="1.8" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
<symbol id="i-door" viewBox="0 0 24 24"><path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21M3 21h18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="15" cy="12" r="1" fill="currentColor"/></symbol>
<symbol id="i-walk" viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m9 21 2.5-6 2.5 2.5V21M11.5 15l1-6 3.5 3.5h3M12.5 9 9 10.5 7.5 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-breakfast" viewBox="0 0 24 24"><path d="M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-4ZM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 3c-1 1.3 1 2.3 0 4m4-4c-1 1.3 1 2.3 0 4M3 21h15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-parking" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 17V7.5h3.5a2.8 2.8 0 0 1 0 5.6H9.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-ski" viewBox="0 0 24 24"><circle cx="15.5" cy="4.5" r="1.8" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m3 15 16 6.5M7.5 12.5 11 9l3 3-2.5 3.5M11 9l3.5-1 2.5 3M17 11l2 1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-kids" viewBox="0 0 24 24"><circle cx="12" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 12.5c1.4 1.3 3.6 1.3 5 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="9.8" cy="9.3" r=".9" fill="currentColor"/><circle cx="14.2" cy="9.3" r=".9" fill="currentColor"/><path d="M12 3.5c0-1 1-1.5 2-1M8 21l1-4.5m7 4.5-1-4.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-paw" viewBox="0 0 24 24"><ellipse cx="7" cy="9" rx="1.8" ry="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="17" cy="9" rx="1.8" ry="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="10" cy="5.3" rx="1.7" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="14" cy="5.3" rx="1.7" ry="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 11.5c-2.6 0-5 3.6-5 5.8 0 2.6 2.6 2.4 5 1.4 2.4 1 5 1.2 5-1.4 0-2.2-2.4-5.8-5-5.8Z" fill="none" stroke="currentColor" stroke-width="1.6"/></symbol>
<symbol id="i-wifi" viewBox="0 0 24 24"><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.6a5 5 0 0 1 6.8 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="19" r="1.3" fill="currentColor"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M3.5 7h17M3.5 12h17M3.5 17h11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 11v5.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor"/></symbol>
<symbol id="i-snow" viewBox="0 0 24 24"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4l2.5 2 2.5-2m-5 16 2.5-2 2.5 2M4 10.8l3.2-.4-1-3M20 13.2l-3.2.4 1 3M6.2 16.6l1-3-3.2-.4M17.8 7.4l-1 3 3.2.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v2.2m0 14.6v2.2M2.5 12h2.2m14.6 0h2.2M5.3 5.3l1.6 1.6m10.2 10.2 1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-mountain" viewBox="0 0 24 24"><path d="m2.5 19.5 6.5-11 4 6.5 2.5-3.5 6 8H2.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m7.2 11.6 1.8 1.4 1.6-1.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></symbol>
<symbol id="i-heat" viewBox="0 0 24 24"><path d="M3 20h18M7 16c-1.3-1.6 1.3-3 0-4.6S7 8 8 6.5M12 16c-1.3-1.6 1.3-3 0-4.6S12 8 13 6.5M17 16c-1.3-1.6 1.3-3 0-4.6S17 8 18 6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-tv" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 20.5h7M12 17v3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-shower" viewBox="0 0 24 24"><path d="M5 21V7a3.5 3.5 0 0 1 7 0M9 10.5a3.5 3.5 0 0 1 7 0H9Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 14v.5m2.5 1v.5m2.5-2v.5m-5 3.5v.5m5 0v.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
<symbol id="i-balcony" viewBox="0 0 24 24"><path d="M6 12V5.5A1.5 1.5 0 0 1 7.5 4h9A1.5 1.5 0 0 1 18 5.5V12M3 12h18M4 12v8m4-8v8m4-8v8m4-8v8m4-8v8M3 20h18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
<symbol id="i-window" viewBox="0 0 24 24"><path d="M3 20 12 5l9 15H3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 15h6l-1-3.5h-4L9 15Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></symbol>
<symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M19 16.5c.2 1.4.9 2.1 2.3 2.3-1.4.2-2.1.9-2.3 2.3-.2-1.4-.9-2.1-2.3-2.3 1.4-.2 2.1-.9 2.3-2.3Z" fill="currentColor"/></symbol>
<symbol id="i-gift" viewBox="0 0 24 24"><rect x="3.5" y="8" width="17" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1-3.5-5.5-4.5-5.5-2S10 8 12 8Zm0 0c1-3.5 5.5-4.5 5.5-2S14 8 12 8Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
<symbol id="i-utensils" viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v5M17 21V3c-2.5 1.5-3.5 4-3.5 8 0 1.2.8 2 2 2H17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-spa" viewBox="0 0 24 24"><path d="M12 20c-4 0-8-2.5-8.5-7.5 3 0 6.5 1.5 8.5 4.5 2-3 5.5-4.5 8.5-4.5C20 17.5 16 20 12 20Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 16.5c-2.2-2.5-2.2-7.5 0-12.5 2.2 5 2.2 10 0 12.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path d="M14 8.5h2.5V5H14a4 4 0 0 0-4 4v2H8v3.5h2V21h3.5v-6.5H16l.5-3.5h-3V9.5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>
<symbol id="i-quote" viewBox="0 0 32 32"><path d="M6 25c-1.8-1.6-3-4-3-7.2C3 11.4 7.3 7 12.6 5.5l1 2.2C10.3 9 8.4 11.3 8.1 14h.6c3 0 5.3 2.2 5.3 5.4S11.6 25 8.6 25H6Zm15 0c-1.8-1.6-3-4-3-7.2C18 11.4 22.3 7 27.6 5.5l1 2.2C25.3 9 23.4 11.3 23.1 14h.6c3 0 5.3 2.2 5.3 5.4S26.6 25 23.6 25H21Z" fill="currentColor"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>
<symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="4" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="4" y="13" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="13" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.7"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="8" cy="15" r="4.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="m11.2 11.8 8.3-8.3M16.5 6.5l2.5 2.5M14 9l2 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m8.8 12 2.3 2.3 4.2-4.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-message" viewBox="0 0 24 24"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3.5V17h0A1.5 1.5 0 0 1 4 15.5v-10Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 9h8M8 12.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
</defs></svg>`;
