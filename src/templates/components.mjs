import { esc, url, img, icon, kozak, ornament, abs, guestsText, largestSrc } from './helpers.mjs';
import { leadForm } from './layout.mjs';
import { site, rooms, offers, reviews, faq, activities, events, news, roomNotes } from '../data/site.mjs';

export function crumbs(list) {
  // list: [[path, title], ...] last is current
  const items = [['', 'Головна'], ...list];
  const html = `<nav class="crumbs" aria-label="Навігаційний ланцюжок"><ol>${items.map(([p, t], i) => i === items.length - 1
    ? `<li aria-current="page">${esc(t)}</li>`
    : `<li><a href="${url(p)}">${esc(t)}</a></li>`).join('')}</ol></nav>`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map(([p, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: abs(p) })),
  };
  return { html, ld };
}

export function pageHero({ eyebrow = '', title, script = '', lead = '', image, crumbsHtml = '', actions = '', size = 'md', imageAlt = '', meta = '' }) {
  return `<section class="phero phero--${size}${image ? '' : ' phero--plain'}">
  ${image ? `<div class="phero__media">${img(image, { alt: imageAlt, eager: true, fetchpriority: 'high', sizes: '100vw' })}</div>` : '<div class="phero__pattern" aria-hidden="true"></div>'}
  <div class="container phero__in">
    ${crumbsHtml}
    ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
    <h1 class="phero__title">${title}${script ? ` <span class="script">${script}</span>` : ''}</h1>
    ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
    ${meta}
    ${actions ? `<div class="phero__actions">${actions}</div>` : ''}
  </div>
</section>`;
}

export const sectionHead = ({ eyebrow = '', title, text = '', link = '', align = '', num = '' }) => `<div class="shead${align ? ' shead--' + align : ''}">
  <div class="shead__main">${eyebrow ? `<p class="eyebrow">${num ? `<span class="eyebrow__num">${num}</span>` : ''}${eyebrow}</p>` : ''}<h2 class="shead__title">${title}</h2>${text ? `<p class="shead__text">${text}</p>` : ''}</div>
  ${link ? `<div class="shead__link">${link}</div>` : ''}
</div>`;

export const linkArrow = (href, text, cls = '') => `<a class="link-arrow ${cls}" href="${href}">${text}${icon('arrow')}</a>`;

export function roomSpecs(r, cls = '') {
  return `<ul class="specs ${cls}">
    <li>${icon('area')}<span>${r.area} м²</span></li>
    <li>${icon('users')}<span>${guestsText(r.guests)}</span></li>
    <li>${icon('door')}<span>${r.rooms === 1 ? '1 кімната' : r.slug === 'apartamenty-ua' ? '2 рівні' : r.rooms + ' кімнати'}</span></li>
  </ul>`;
}

export function roomCard(r, { sizes = '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 88vw', headingTag = 'h3' } = {}) {
  const g = r.guests <= 2 ? '2' : r.guests <= 4 ? '4' : '8';
  return `<article class="room-card reveal" data-guests="${g}">
  <a class="room-card__media" href="${url(r.path)}" tabindex="-1" aria-hidden="true">
    ${img(r.cover, { alt: `Номер «${r.name}» у готелі «Запорізька Січ»`, sizes })}
    <span class="room-card__tag">${esc(r.tag)}</span>
  </a>
  <div class="room-card__body">
    <${headingTag} class="room-card__title"><a href="${url(r.path)}">${esc(r.name)}</a></${headingTag}>
    ${roomSpecs(r)}
    <p class="room-card__beds">${icon('bed')}${esc(r.beds)}</p>
    <div class="room-card__foot">
      <a class="btn btn--ghost btn--sm" href="${url(r.path)}">Детальніше</a>
      <button class="link-arrow" type="button" data-lead-open data-type="booking" data-context="Номер: ${esc(r.name)}" data-title="Заявка: ${esc(r.name)}">Заявка ${icon('arrow')}</button>
    </div>
  </div>
</article>`;
}

export function roomsFilter() {
  return `<div class="chips" role="group" aria-label="Фільтр номерів за кількістю гостей" data-room-filter>
    <button type="button" class="chip is-active" data-filter="all" aria-pressed="true">Усі <span>${rooms.length}</span></button>
    <button type="button" class="chip" data-filter="2" aria-pressed="false">Для двох</button>
    <button type="button" class="chip" data-filter="4" aria-pressed="false">3–4 гості</button>
    <button type="button" class="chip" data-filter="8" aria-pressed="false">5–8 гостей</button>
  </div>`;
}

export function offersStrip({ variant = '' } = {}) {
  const cards = offers.map((o) => `<article class="offer" data-offer="${o.id}" data-from="${o.from.join('-')}" data-to="${o.to.join('-')}">
    <div class="offer__value">${esc(o.value)}</div>
    <div class="offer__body"><p class="offer__state" data-offer-state>Акція</p><h3 class="offer__title">${esc(o.title)}</h3><p class="offer__text">${esc(o.text)}</p></div>
  </article>`).join('');
  return `<div class="offers ${variant}" data-offers>${cards}
  <article class="offer offer--ny" data-offer="ny" data-until="2026-12-31T21:00:00+02:00">
    <div class="offer__value">${icon('sparkle')}</div>
    <div class="offer__body"><p class="offer__state">31 грудня</p><h3 class="offer__title">Новий рік 2027 у «Запорізькій Січі»</h3><p class="offer__text">Жива музика, святкове меню від шефа, програма для дітей. <a href="${url('news-2/novij-rik-2027/')}">Деталі та бронювання</a></p></div>
  </article>
</div>`;
}

export function reviewsSection({ title = 'Що кажуть наші гості', eyebrow = 'Відгуки' } = {}) {
  const cards = reviews.map((r) => `<figure class="review">
    ${icon('quote', 'review__q')}
    <blockquote><p>${esc(r.text)}</p></blockquote>
    <figcaption><strong>${esc(r.name)}</strong><span>${esc([r.from, r.date].filter(Boolean).join(' · '))}</span></figcaption>
  </figure>`).join('');
  return `<section class="section section--paper reviews" aria-labelledby="reviews-title">
  <div class="container">
    <div class="shead">
      <div class="shead__main"><p class="eyebrow">${eyebrow}</p><h2 class="shead__title" id="reviews-title">${title}</h2></div>
      <div class="shead__link carousel-ctrl"><button class="round-btn" type="button" aria-label="Попередні відгуки" data-scroll-prev="reviews-track">${icon('arrow-left')}</button><button class="round-btn" type="button" aria-label="Наступні відгуки" data-scroll-next="reviews-track">${icon('arrow')}</button></div>
    </div>
  </div>
  <div class="track" id="reviews-track" tabindex="0" aria-label="Відгуки гостей">${cards}</div>
  <div class="container reviews__foot"><button class="btn btn--ghost" type="button" data-lead-open data-type="review" data-title="Залишити відгук" data-sub="Поділіться враженнями від відпочинку — ми читаємо кожен відгук." data-submit="Надіслати відгук">Залишити відгук</button></div>
</section>`;
}

export function faqList(list = faq) {
  return `<div class="faq">${list.map(([q, a], i) => `<details class="faq__item"${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span>${icon('plus')}</summary><div class="faq__a"><p>${esc(a)}</p></div></details>`).join('')}</div>`;
}
export const faqLd = (list = faq) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export function faqSection() {
  return `<section class="section section--parchment pattern" aria-labelledby="faq-title">
  <div class="container faq-wrap">
    <div class="faq-wrap__aside">
      <p class="eyebrow">Питання та відповіді</p>
      <h2 class="shead__title" id="faq-title">Перед поїздкою варто знати</h2>
      <p class="muted">Не знайшли відповіді? Адміністратор на зв’язку 24/7.</p>
      <div class="contact-card">
        ${site.phones.map((p) => `<a href="tel:${p.tel}">${icon('phone')}${p.display}</a>`).join('')}
        <a href="mailto:${site.email}">${icon('mail')}${site.email}</a>
        <a href="${url('rules-2/')}" class="link-arrow">Усі правила проживання ${icon('arrow')}</a>
      </div>
    </div>
    ${faqList()}
  </div>
</section>`;
}

export function ctaSection({ title = 'Підберемо номер під ваші дати', text = 'Залиште заявку — адміністратор зв’яжеться з вами, розповість про вільні номери й актуальні знижки та допоможе з бронюванням.', context = 'Фінальний блок' } = {}) {
  return `<section class="cta-final" aria-labelledby="cta-title">
  <div class="cta-final__pattern" aria-hidden="true"></div>
  <div class="container cta-final__in">
    <div class="cta-final__text">
      ${kozak('cta-final__mark')}
      <p class="script">Чекаємо на вас</p>
      <h2 id="cta-title">${title}</h2>
      <p>${text}</p>
      <ul class="cta-final__contacts">
        ${site.phones.map((p) => `<li><a href="tel:${p.tel}">${icon('phone')}${p.display}</a></li>`).join('')}
        <li><a href="${url('bronyuvannya/')}">${icon('calendar')}Бронювання онлайн</a></li>
      </ul>
    </div>
    <div class="cta-final__form">${leadForm({ type: 'booking', context, dark: false, submit: 'Надіслати заявку' })}</div>
  </div>
</section>`;
}

export function servioWidget({ roomsId = null, lang = 'ua', title = 'Ціни та вільні дати онлайн', text = 'Оберіть дати — система покаже актуальні ціни з урахуванням знижок і дозволить забронювати номер.' } = {}) {
  return `<div class="servio" data-servio data-rooms="${roomsId ?? ''}" data-lang="${lang}">
  <div class="servio__head">
    <div><h2 class="servio__title">${title}</h2><p>${text}</p></div>
    <a class="link-arrow" href="${site.servio.url}" target="_blank" rel="noopener">Відкрити в новому вікні ${icon('external')}</a>
  </div>
  <div class="servio__frame">
    <section class="booking-page-container" id="bookingPageContainer" data-theme="light"></section>
    <div class="servio__loading" data-servio-loading><span class="spinner" aria-hidden="true"></span>Завантажуємо систему бронювання…</div>
    <div class="servio__fallback" data-servio-fallback hidden>
      <p><strong>Модуль бронювання не завантажився.</strong> Відкрийте його в новій вкладці або залиште заявку — ми передзвонимо.</p>
      <div class="btn-row"><a class="btn btn--primary" href="${site.servio.url}" target="_blank" rel="noopener">Бронювання онлайн ${icon('external')}</a><button class="btn btn--ghost" type="button" data-lead-open data-type="booking">Залишити заявку</button></div>
    </div>
  </div>
</div>`;
}

export function gallery(keys, { name = 'Фото', cls = '', limit = 0, alt = '' } = {}) {
  const list = limit ? keys.slice(0, limit) : keys;
  return `<div class="gallery ${cls}" data-gallery>${list.map((k, i) => `<a class="gallery__item" href="${url('assets/' + largestSrc(k))}" data-lb="${k}" data-cap="${esc(name)}${list.length > 1 ? ` — фото ${i + 1}` : ''}">${img(k, { alt: `${alt || name}, фото ${i + 1}`, sizes: '(min-width: 1000px) 33vw, 50vw' })}</a>`).join('')}</div>`;
}

export function noteBox(title, items, { cls = '' } = {}) {
  return `<aside class="note ${cls}">${icon('info')}<div><p class="note__title">${title}</p><ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div></aside>`;
}

export function activityTile(a, { big = false } = {}) {
  return `<a class="tile${big ? ' tile--big' : ''} reveal" href="${url(a.path)}">
    ${img(a.cover, { alt: a.title, sizes: big ? '(min-width: 900px) 50vw, 100vw' : '(min-width: 900px) 25vw, 50vw' })}
    <span class="tile__shade" aria-hidden="true"></span>
    <span class="tile__body">${a.price ? `<span class="tile__price">${esc(a.price)}</span>` : ''}<span class="tile__title">${esc(a.title)}</span>${big ? `<span class="tile__lead">${esc(a.lead)}</span>` : ''}</span>
  </a>`;
}

export function otherRooms(current) {
  const list = rooms.filter((r) => r.slug !== current.slug);
  return `<section class="section section--paper" aria-labelledby="other-rooms">
  <div class="container">
    <div class="shead"><div class="shead__main"><p class="eyebrow">Інші категорії</p><h2 class="shead__title" id="other-rooms">Порівняйте з іншими номерами</h2></div>
    <div class="shead__link carousel-ctrl"><button class="round-btn" type="button" aria-label="Назад" data-scroll-prev="rooms-track">${icon('arrow-left')}</button><button class="round-btn" type="button" aria-label="Далі" data-scroll-next="rooms-track">${icon('arrow')}</button></div></div>
  </div>
  <div class="track track--rooms" id="rooms-track" tabindex="0" aria-label="Інші номери">${list.map((r) => roomCard(r)).join('')}</div>
</section>`;
}

export const roomNotesBox = (r) => noteBox('Важливо знати', [...roomNotes, ...(r.attic ? ['Мансардний номер на 4-му поверсі: скошений дах, вікно у стелі, без балкона'] : [])]);

export function nyPromo() {
  const ny = news.find((n) => n.featured);
  return `<section class="ny" aria-labelledby="ny-title" data-ny data-until="${ny.event.date}">
  <div class="ny__glow" aria-hidden="true"></div>
  <div class="container ny__in">
    <div class="ny__poster">${img(ny.poster, { alt: 'Афіша: Новий рік 2027 у готелі «Запорізька Січ»', sizes: '(min-width: 900px) 420px, 80vw' })}</div>
    <div class="ny__text">
      <p class="script">31 грудня 2026</p>
      <h2 id="ny-title">Новий рік 2027 у Буковелі</h2>
      <p class="ny__lead">Зустріньте 2027-й у «Запорізькій Січі» — за святковим столом, під живу музику, у горах.</p>
      <ul class="ny__list">
        <li><strong>Андрій Рибарчук і Cover Band</strong><span>жива музика всю ніч, саксофон — Валентин Ванчуляк</span></li>
        <li><strong>Олег Горинюк — ведучий</strong><span>конкурси, розваги, сюрпризи</span></li>
        <li><strong>Святкове меню від шефа</strong><span>новорічні страви, фуршет і Candy Bar</span></li>
        <li><strong>Для маленьких гостей</strong><span>дитяче меню та анімаційна програма</span></li>
      </ul>
      <div class="ny__prices">
        <div><strong>10 000 грн</strong><span>дорослий</span></div>
        <div><strong>4 500 грн</strong><span>діти 5–12 років</span></div>
        <div><strong>Безкоштовно</strong><span>до 5 років</span></div>
      </div>
      <p class="ny__bonus">${icon('gift')}−10% для компаній від 6 осіб</p>
      <div class="ny__count" data-countdown="${ny.event.date}" aria-label="Зворотний відлік до Нового року"><div><b data-d>—</b><span>днів</span></div><div><b data-h>—</b><span>годин</span></div><div><b data-m>—</b><span>хвилин</span></div></div>
      <div class="btn-row">
        <button class="btn btn--accent" type="button" data-lead-open data-type="new-year" data-context="Новий рік 2027" data-title="Бронювання: Новий рік 2027" data-sub="Залиште контакти — підтвердимо місця за святковим столом і розповімо про проживання." data-submit="Забронювати місця" data-fields="guests">Забронювати столик</button>
        <a class="link-arrow link-arrow--light" href="${url(ny.path)}">Програма вечора ${icon('arrow')}</a>
      </div>
    </div>
  </div>
</section>`;
}
