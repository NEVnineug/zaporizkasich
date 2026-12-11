import { esc, url, asset, abs, icon, kozak, sprite, imgSrc } from './helpers.mjs';
import { site, rooms, activities, events, offers } from '../data/site.mjs';

const phone0 = site.phones[0];

export const brand = (cls = '') => `<a class="brand ${cls}" href="${url('')}" aria-label="Готель «Запорізька Січ» — на головну">
  <span class="brand__word brand__word--a">Hotel</span>${kozak('brand__mark')}<span class="brand__word">Zaporizka Sich</span></a>`;

function navRooms() {
  const items = rooms.map((r) => `<li><a href="${url(r.path)}"><span>${esc(r.name)}</span><small>${r.area} м² · до ${r.guests} ${r.guests < 5 ? 'гостей' : 'гостей'}</small></a></li>`).join('');
  return `<div class="mega mega--rooms" role="region" aria-label="Номери">
    <ul class="mega__list mega__list--2">${items}</ul>
    <div class="mega__aside">
      <a class="mega__card" href="${url('rooms-2/')}"><strong>Усі ${rooms.length} категорій</strong><span>Порівняйте площу, місткість та ліжка</span>${icon('arrow')}</a>
      <a class="mega__card" href="${url('price-2/')}"><strong>Ціни та знижки</strong><span>Актуальні ціни онлайн, знижки за бронювання з сайту</span>${icon('arrow')}</a>
    </div></div>`;
}
function navLeisure() {
  const a = activities.map((x) => `<li><a href="${url(x.path)}"><span>${esc(x.short)}</span>${x.price ? `<small>${esc(x.price)}</small>` : ''}</a></li>`).join('');
  const e = events.map((x) => `<li><a href="${url(x.path)}"><span>${esc(x.short)}</span>${x.price ? `<small>${esc(x.price)}</small>` : ''}</a></li>`).join('');
  return `<div class="mega mega--leisure" role="region" aria-label="Відпочинок">
    <div><p class="mega__title"><a href="${url('dozvillya/')}">Дозвілля в Карпатах</a></p><ul class="mega__list">${a}<li><a href="${url('spa-v-bukoveli/')}"><span>SPA партнерів</span><small>від 200 грн</small></a></li></ul></div>
    <div><p class="mega__title"><a href="${url('osoblivi-podiyi/')}">Особливі події</a></p><ul class="mega__list">${e}</ul>
    <p class="mega__title"><a href="${url('restaurant-2/')}">Ресторан і банкети</a></p></div></div>`;
}
function navAbout() {
  const l = [['about-2/', 'Про готель'], ['fotogallery-2/', 'Фотогалерея'], ['news-2/', 'Новини та події'], ['rules-2/', 'Правила проживання'], ['contact-2/', 'Контакти']];
  return `<div class="mega mega--small" role="region" aria-label="Про готель"><ul class="mega__list">${l.map(([p, t]) => `<li><a href="${url(p)}"><span>${t}</span></a></li>`).join('')}</ul></div>`;
}

function header(page) {
  const is = (p) => (page.section === p ? ' aria-current="page"' : '');
  return `<header class="site-header${page.headerSolid ? ' is-solid' : ''}" data-header>
  <div class="promo-bar" data-promo-bar hidden><div class="container promo-bar__in"><span class="promo-bar__badge" data-promo-value></span><span data-promo-text></span><a href="${url('bronyuvannya/')}" class="promo-bar__link">Забронювати ${icon('arrow')}</a><button class="promo-bar__close" type="button" aria-label="Закрити оголошення" data-promo-close>${icon('close')}</button></div></div>
  <div class="container site-header__in">
    ${brand()}
    <nav class="nav" aria-label="Головне меню">
      <ul class="nav__list">
        <li class="nav__item has-mega"><a class="nav__link" href="${url('rooms-2/')}"${is('rooms')}>Номери ${icon('chevron')}</a>${navRooms()}</li>
        <li class="nav__item"><a class="nav__link" href="${url('price-2/')}"${is('price')}>Ціни</a></li>
        <li class="nav__item"><a class="nav__link" href="${url('restaurant-2/')}"${is('restaurant')}>Ресторан</a></li>
        <li class="nav__item has-mega"><a class="nav__link" href="${url('dozvillya/')}"${is('leisure')}>Відпочинок ${icon('chevron')}</a>${navLeisure()}</li>
        <li class="nav__item has-mega"><a class="nav__link" href="${url('about-2/')}"${is('about')}>Про готель ${icon('chevron')}</a>${navAbout()}</li>
        <li class="nav__item"><a class="nav__link" href="${url('contact-2/')}"${is('contacts')}>Контакти</a></li>
      </ul>
    </nav>
    <div class="site-header__actions">
      <a class="header-phone" href="tel:${phone0.tel}">${icon('phone')}<span>${phone0.display}</span></a>
      <a class="btn btn--accent btn--sm header-cta" href="${url('bronyuvannya/')}">Забронювати</a>
      <button class="burger" type="button" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mobile-menu" data-menu-open>${icon('menu')}</button>
    </div>
  </div>
</header>`;
}

function mobileMenu() {
  const group = (title, links, open = false) => `<details class="mm__group"${open ? ' open' : ''}><summary>${title}${icon('chevron')}</summary><ul>${links.map(([p, t, s]) => `<li><a href="${url(p)}">${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</a></li>`).join('')}</ul></details>`;
  return `<div class="mm" id="mobile-menu" data-menu hidden>
  <div class="mm__top">${brand('brand--light')}<button class="mm__close" type="button" aria-label="Закрити меню" data-menu-close>${icon('close')}</button></div>
  <nav class="mm__nav" aria-label="Мобільне меню">
    ${group('Номери', [['rooms-2/', 'Усі номери', `${rooms.length} категорій`], ...rooms.map((r) => [r.path, r.name, `${r.area} м² · до ${r.guests} гостей`])])}
    <a class="mm__link" href="${url('price-2/')}">Ціни та знижки</a>
    <a class="mm__link" href="${url('restaurant-2/')}">Ресторан</a>
    ${group('Відпочинок', [['dozvillya/', 'Дозвілля в Карпатах'], ...activities.map((a) => [a.path, a.short, a.price || '']), ['spa-v-bukoveli/', 'SPA партнерів'], ['osoblivi-podiyi/', 'Особливі події'], ...events.map((e) => [e.path, e.short, e.price || ''])])}
    ${group('Про готель', [['about-2/', 'Про готель'], ['fotogallery-2/', 'Фотогалерея'], ['news-2/', 'Новини та події'], ['rules-2/', 'Правила проживання']])}
    <a class="mm__link" href="${url('contact-2/')}">Контакти</a>
  </nav>
  <div class="mm__foot">
    <a class="btn btn--accent btn--block" href="${url('bronyuvannya/')}">Забронювати номер</a>
    ${site.phones.map((p) => `<a class="mm__phone" href="tel:${p.tel}">${icon('phone')}${p.display}</a>`).join('')}
  </div>
</div>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      ${brand('brand--light brand--lg')}
      <p>Затишний готель у центрі Буковелю — для відпочинку з найріднішими.</p>
      <div class="socials">
        <a href="${site.instagram.url}" target="_blank" rel="noopener" aria-label="Instagram ${site.instagram.handle}">${icon('instagram')}</a>
        <a href="${site.facebook.url}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
      </div>
    </div>
    <div>
      <p class="site-footer__title">Номери</p>
      <ul class="site-footer__links">${rooms.map((r) => `<li><a href="${url(r.path)}">${esc(r.name)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <p class="site-footer__title">Гостям</p>
      <ul class="site-footer__links">
        <li><a href="${url('bronyuvannya/')}">Бронювання</a></li>
        <li><a href="${url('price-2/')}">Ціни та знижки</a></li>
        <li><a href="${url('restaurant-2/')}">Ресторан</a></li>
        <li><a href="${url('dozvillya/')}">Дозвілля</a></li>
        <li><a href="${url('spa-v-bukoveli/')}">SPA партнерів</a></li>
        <li><a href="${url('osoblivi-podiyi/')}">Особливі події</a></li>
        <li><a href="${url('about-2/')}">Про готель</a></li>
        <li><a href="${url('fotogallery-2/')}">Фотогалерея</a></li>
        <li><a href="${url('news-2/')}">Новини</a></li>
        <li><a href="${url('rules-2/')}">Правила проживання</a></li>
      </ul>
    </div>
    <div class="site-footer__contacts">
      <p class="site-footer__title">Контакти</p>
      <ul class="contact-list">
        ${site.phones.map((p) => `<li>${icon('phone')}<a href="tel:${p.tel}">${p.display}</a><small>бронювання</small></li>`).join('')}
        <li>${icon('utensils')}<a href="tel:${site.restaurantPhone.tel}">${site.restaurantPhone.display}</a><small>ресторан</small></li>
        <li>${icon('mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icon('pin')}<a href="${site.mapsUrl}" target="_blank" rel="noopener">${esc(site.address.full)}</a></li>
        <li>${icon('clock')}<span>Рецепція ${esc(site.reception)}</span></li>
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>© ${new Date().getFullYear()} Готель «Запорізька Січ», Буковель</p>
    <p><a href="${url('rules-2/')}">Правила проживання</a><a href="${url('contact-2/')}">Як нас знайти</a></p>
  </div>
</footer>`;
}

export function leadForm({ id = 'lead', type = 'booking', context = '', compact = false, dark = false, title = '', submit = 'Отримати пропозицію', fields = 'booking' } = {}) {
  const dates = fields === 'booking';
  const table = fields === 'table';
  return `<form class="lead-form${compact ? ' lead-form--compact' : ''}${dark ? ' lead-form--dark' : ''}" data-lead-form novalidate>
  ${title ? `<p class="lead-form__title">${title}</p>` : ''}
  <input type="hidden" name="type" value="${esc(type)}">
  <input type="hidden" name="context" value="${esc(context)}">
  <div class="hp" aria-hidden="true"><label>Не заповнюйте <input name="website" tabindex="-1" autocomplete="off"></label></div>
  <div class="lead-form__grid">
    ${dates ? `<label class="field"><span class="field__label">Заїзд</span><input type="date" name="checkin" data-date-in></label>
    <label class="field"><span class="field__label">Виїзд</span><input type="date" name="checkout" data-date-out></label>
    <label class="field"><span class="field__label">Гостей</span><select name="guests">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}<option value="9+">9+</option></select></label>` : ''}
    ${table ? `<label class="field"><span class="field__label">Дата</span><input type="date" name="checkin" data-date-in></label>
    <label class="field"><span class="field__label">Час</span><input type="time" name="time" value="19:00"></label>
    <label class="field"><span class="field__label">Гостей</span><input type="number" name="guests" min="1" max="100" value="2" inputmode="numeric"></label>` : ''}
    ${fields === 'guests-only' ? `<label class="field"><span class="field__label">Кількість гостей</span><input type="number" name="guests" min="1" max="100" value="2" inputmode="numeric"></label>` : ''}
    <label class="field"><span class="field__label">Ім’я</span><input type="text" name="name" autocomplete="given-name" placeholder="Ваше ім’я" required></label>
    <label class="field"><span class="field__label">Телефон</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+38 (0__) ___-__-__" required data-phone></label>
    ${fields === 'question' ? `<label class="field field--wide"><span class="field__label">Ваше питання</span><textarea name="message" rows="3" placeholder="Напишіть, що вас цікавить"></textarea></label>` : ''}
    <button class="btn btn--primary lead-form__submit" type="submit"><span>${submit}</span>${icon('arrow')}</button>
  </div>
  <p class="lead-form__note">${icon('shield')}Адміністратор зв’яжеться з вами, щоб уточнити деталі. Дані використовуємо лише для відповіді на заявку.</p>
  <div class="lead-form__status" role="status" aria-live="polite"></div>
</form>`;
}

function dialogs() {
  return `<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title">
  <div class="modal__box">
    <button class="modal__close" type="button" aria-label="Закрити" data-modal-close>${icon('close')}</button>
    <div class="modal__head">${kozak('modal__mark')}<p class="script">Запорізька Січ</p><h2 id="lead-modal-title" data-modal-title>Заявка на бронювання</h2><p data-modal-sub>Залиште контакти — адміністратор зв’яжеться з вами, підбере номер і розповість про актуальні знижки.</p></div>
    <form class="lead-form lead-form--modal" data-lead-form novalidate>
      <input type="hidden" name="type" value="booking" data-modal-type>
      <input type="hidden" name="context" value="" data-modal-context>
      <div class="hp" aria-hidden="true"><label>Не заповнюйте <input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="lead-form__grid">
        <label class="field" data-f-dates><span class="field__label" data-label-in>Заїзд</span><input type="date" name="checkin" data-date-in></label>
        <label class="field" data-f-dates-out><span class="field__label">Виїзд</span><input type="date" name="checkout" data-date-out></label>
        <label class="field" data-f-time hidden><span class="field__label">Час</span><input type="time" name="time" value="19:00"></label>
        <label class="field" data-f-guests><span class="field__label">Гостей</span><select name="guests">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option${n === 2 ? ' selected' : ''}>${n}</option>`).join('')}<option value="9+">9+</option></select></label>
        <label class="field"><span class="field__label">Ім’я</span><input type="text" name="name" autocomplete="given-name" placeholder="Ваше ім’я" required></label>
        <label class="field"><span class="field__label">Телефон</span><input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+38 (0__) ___-__-__" required data-phone></label>
        <label class="field field--wide" data-f-email hidden><span class="field__label">Email</span><input type="email" name="email" autocomplete="email" placeholder="you@example.com"></label>
        <label class="field field--wide"><span class="field__label" data-label-msg>Коментар (необов’язково)</span><textarea name="message" rows="2" placeholder="Побажання щодо номера, діти, тварини…"></textarea></label>
        <button class="btn btn--primary btn--block lead-form__submit" type="submit"><span data-modal-submit>Надіслати заявку</span>${icon('arrow')}</button>
      </div>
      <p class="lead-form__note">${icon('shield')}Дані використовуємо лише для відповіді на вашу заявку.</p>
      <div class="lead-form__status" role="status" aria-live="polite"></div>
    </form>
    <div class="modal__alt"><span>Або зателефонуйте:</span>${site.phones.map((p) => `<a href="tel:${p.tel}">${p.display}</a>`).join('')}</div>
  </div>
</dialog>
<dialog class="modal modal--sheet" id="call-modal" aria-labelledby="call-title">
  <div class="modal__box">
    <button class="modal__close" type="button" aria-label="Закрити" data-modal-close>${icon('close')}</button>
    <h2 id="call-title" class="modal__h-sm">Зателефонувати</h2>
    <ul class="call-list">
      ${site.phones.map((p) => `<li><a href="tel:${p.tel}">${icon('phone')}<span><strong>${p.display}</strong><small>Бронювання номерів</small></span></a></li>`).join('')}
      <li><a href="tel:${site.restaurantPhone.tel}">${icon('utensils')}<span><strong>${site.restaurantPhone.display}</strong><small>Ресторан, столики, банкети</small></span></a></li>
    </ul>
    <p class="modal__muted">Рецепція працює з 07:30 до 23:00, вночі — у телефонному режимі.</p>
  </div>
</dialog>
<dialog class="lightbox" id="lightbox" aria-label="Перегляд фото">
  <button class="lightbox__close" type="button" aria-label="Закрити" data-lb-close>${icon('close')}</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Попереднє фото" data-lb-prev>${icon('arrow-left')}</button>
  <figure class="lightbox__fig"><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Наступне фото" data-lb-next>${icon('arrow')}</button>
</dialog>`;
}

function mobileBar() {
  return `<div class="mobile-bar" data-mobile-bar>
  <button class="mobile-bar__call" type="button" data-open-call>${icon('phone')}<span>Подзвонити</span></button>
  <a class="mobile-bar__book" href="${url('bronyuvannya/')}">Забронювати ${icon('arrow')}</a>
</div>`;
}

export function layout(page) {
  const title = page.title;
  const desc = page.description;
  const canonical = abs(page.path);
  const ogImage = abs('assets/' + imgSrc(page.ogImage || '20221122-092013', 1280));
  const jsonld = (page.jsonld || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#3E1F10">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="Готель «Запорізька Січ» в Буковелі">
<meta property="og:title" content="${esc(page.ogTitle || title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('brand/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${asset('brand/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${asset('brand/apple-touch-icon.png')}">
<link rel="manifest" href="${url('site.webmanifest')}">
<link rel="preload" href="${asset('fonts/gabriela-cyrillic-400-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/manrope-cyrillic-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
${page.preload || ''}
<link rel="stylesheet" href="${asset('css/main.css')}?v=${page.v}">
${jsonld}
</head>
<body class="${page.bodyClass || ''}" data-root="${url('')}">
<a class="skip-link" href="#main">Перейти до змісту</a>
${sprite}
${header(page)}
${mobileMenu()}
<main id="main">
${page.content}
</main>
${footer()}
${mobileBar()}
${dialogs()}
<script>window.ZS=${JSON.stringify({ offers: offers.map(({ image, ...o }) => o), api: url('api/lead.php'), servio: site.servio, email: site.email, phone: phone0 })};</script>
<script src="${asset('js/main.js')}?v=${page.v}" defer></script>
</body>
</html>`;
}
