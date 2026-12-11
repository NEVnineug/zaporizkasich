import { esc, url, img, icon, kozak, ornament, abs, asset, guestsText, imgSrc, largestSrc } from './helpers.mjs';
import { leadForm } from './layout.mjs';
import {
  crumbs, pageHero, sectionHead, linkArrow, roomSpecs, roomCard, roomsFilter, offersStrip, reviewsSection, faqSection, faqList, faqLd,
  ctaSection, servioWidget, gallery, noteBox, activityTile, otherRooms, roomNotesBox, nyPromo,
} from './components.mjs';
import {
  site, rooms, roomNotes, checkinRules, highlights, nearby, facilities, activities, spa, events, restaurant, about, news, rules, priceExtras, minibar, media, faq,
} from '../data/site.mjs';
import { newsBodies } from '../data/news.mjs';

const hotelLd = () => ({
  '@context': 'https://schema.org', '@type': 'Hotel', name: 'Готель «Запорізька Січ»', alternateName: 'Hotel Zaporizka Sich',
  url: abs(''), telephone: site.phones.map((p) => p.tel), email: site.email,
  image: [abs('assets/' + imgSrc('20221122-092013', 1600)), abs('assets/' + imgSrc('lyuks-1', 1600))],
  logo: abs('assets/brand/apple-touch-icon.png'),
  address: { '@type': 'PostalAddress', streetAddress: 'урочище Вишня, буд. 319', addressLocality: 'с. Поляниця (Буковель)', addressRegion: 'Івано-Франківська область', postalCode: '77221', addressCountry: 'UA' },
  hasMap: site.mapsUrl, checkinTime: '14:00', checkoutTime: '11:00', petsAllowed: true,
  amenityFeature: ['Сніданок включено', 'Безкоштовний Wi-Fi', 'Безкоштовний паркінг', 'Ресторан', 'Бар', 'Дитяча кімната', 'Лижна кімната', 'Зарядна станція для електромобілів', 'Тераса', 'Мангальна зона']
    .map((n) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
  sameAs: [site.instagram.url, site.facebook.url],
});

/* ---------------- HOME ---------------- */
function home() {
  const featuredRooms = rooms;
  const leisureTiles = activities;
  const content = `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__media">
    ${img('20221122-092013', { alt: 'Готель «Запорізька Січ» взимку: два корпуси на пагорбі в Буковелі', eager: true, fetchpriority: 'high', sizes: '100vw' })}
  </div>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="container hero__in">
    <div class="hero__content">
      <p class="hero__offer" data-hero-offer hidden><span data-hero-offer-value></span><span data-hero-offer-text></span></p>
      <p class="script hero__script">Готель у Буковелі</p>
      <h1 class="hero__title" id="hero-title">Ваш затишний відпочинок <em>в серці Карпат</em></h1>
      <p class="hero__lead">На пагорбі з видом на траси — 5–10 хвилин пішки до центру курорту та витягів. Сніданок включено, безкоштовний паркінг, ресторан з панорамними вікнами.</p>
      <div class="hero__actions">
        <a class="btn btn--accent btn--lg" href="${url('bronyuvannya/')}">Перевірити ціни та дати ${icon('arrow')}</a>
        <a class="btn btn--glass btn--lg" href="${url('rooms-2/')}">Обрати номер</a>
      </div>
    </div>
    <div class="seal" aria-hidden="true">
      <svg viewBox="0 0 200 200" class="seal__ring"><defs><path id="seal-c" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#seal-c" startOffset="0">ЗАПОРІЗЬКА СІЧ · БУКОВЕЛЬ · ${site.years} РОКІВ ГОСТИННОСТІ ·</textPath></text></svg>
      ${kozak('seal__mark')}
    </div>
  </div>
  <div class="container hero__dock">
    <div class="booker">
      <div class="booker__head"><p class="booker__title">Підберемо номер під ваші дати</p><p class="booker__sub">Залиште заявку — адміністратор передзвонить і розповість про ціни та знижки</p></div>
      ${leadForm({ type: 'booking', context: 'Головна — перший екран', compact: true, submit: 'Отримати пропозицію' })}
      <p class="booker__alt">Хочете самостійно? <a href="${url('bronyuvannya/')}">Забронюйте онлайн ${icon('arrow')}</a></p>
    </div>
  </div>
</section>

<section class="section section--offers" aria-label="Акції та пропозиції">
  <div class="container">${offersStrip()}</div>
</section>

<section class="section section--paper why" aria-labelledby="why-title">
  <div class="container why__grid">
    <div class="why__media reveal">
      <div class="why__img why__img--a">${img('20221122-092344', { alt: 'Корпус готелю взимку серед засніжених ялин', sizes: '(min-width: 1000px) 30vw, 60vw' })}</div>
      <div class="why__img why__img--b">${img('14-restaurant-19', { alt: 'Ресторан готелю з панорамними вікнами', sizes: '(min-width: 1000px) 26vw, 50vw' })}</div>
      <figure class="why__quote"><blockquote>«Прекрасне розташування. Було комфортно та затишно. Будемо зупинятись ще»</blockquote><figcaption>Ирина Анатольевна, гостя готелю</figcaption></figure>
    </div>
    <div class="why__text">
      ${sectionHead({ eyebrow: 'Про готель', num: '01', title: 'Маленький куточок дому <span class="script">серед Карпат</span>', text: 'Два чотириповерхові корпуси, об’єднані просторою рецепцією, ресторан, тераса, альтанки з мангалом і лаунж-зона. Місце для відпочинку з сім’єю, дітьми та друзями.' })}
      <ul class="why__list">${highlights.map((h) => `<li class="reveal">${icon(h.icon)}<div><strong>${h.title}</strong><span>${h.text}</span></div></li>`).join('')}</ul>
      ${linkArrow(url('about-2/'), 'Більше про готель')}
    </div>
  </div>
</section>

<section class="section section--parchment pattern" aria-labelledby="rooms-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Номери', num: '02', title: '11 категорій — <span class="script">від затишного стандарту до апартаментів</span>', text: 'У кожному номері — підлога з підігрівом, Wi‑Fi, телевізор, фен і сніданок у вартості.', link: `<div class="carousel-ctrl"><button class="round-btn" type="button" aria-label="Назад" data-scroll-prev="home-rooms">${icon('arrow-left')}</button><button class="round-btn" type="button" aria-label="Далі" data-scroll-next="home-rooms">${icon('arrow')}</button></div>` })}
    ${roomsFilter()}
  </div>
  <div class="track track--rooms" id="home-rooms" tabindex="0" aria-label="Номери готелю" data-filter-target>${featuredRooms.map((r) => roomCard(r)).join('')}</div>
  <div class="container center-row">
    <a class="btn btn--primary" href="${url('rooms-2/')}">Усі номери та порівняння</a>
    <a class="btn btn--ghost" href="${url('price-2/')}">Ціни та знижки</a>
  </div>
</section>

<section class="section section--dark location" aria-labelledby="loc-title">
  <div class="location__pattern" aria-hidden="true"></div>
  <div class="container location__grid">
    <div class="location__text">
      <p class="eyebrow eyebrow--light"><span class="eyebrow__num">03</span>Розташування</p>
      <h2 id="loc-title">У центрі Буковелю — <span class="script">на пагорбі з видом на траси</span></h2>
      <p class="location__lead">Усе найцікавіше курорту — у пішій доступності, а з вікон і тераси відкриваються гори.</p>
      <ol class="distances">${nearby.map((n) => `<li><span>${esc(n.name)}</span><i aria-hidden="true"></i><b>${esc(n.dist)}</b></li>`).join('')}</ol>
      <div class="btn-row"><a class="btn btn--accent" href="${site.mapsUrl}" target="_blank" rel="noopener">${icon('pin')}Прокласти маршрут</a>${linkArrow(url('contact-2/'), 'Як нас знайти', 'link-arrow--light')}</div>
    </div>
    <div class="location__media">
      <div class="video-card" data-video>
        <img src="${asset('video/hotel-tour-poster.webp')}" alt="Готель «Запорізька Січ» з висоти пташиного польоту" width="1600" height="900" loading="lazy" decoding="async">
        <button class="video-card__play" type="button" data-video-play data-src="${asset('video/hotel-tour.mp4')}" aria-label="Переглянути відеотур готелем">${icon('play')}<span>Відеотур готелем · 1 хв</span></button>
      </div>
      <div class="access-note">${icon('info')}<p><strong>Готель стоїть на пагорбі.</strong> Від дороги — 30–40 м ґрунтової ділянки, далі асфальт або сходи з досить високим підйомом. Взимку схил очищують і посипають. З візочком чи важким багажем — попередьте адміністратора.</p></div>
    </div>
  </div>
</section>

<section class="section section--paper resto" aria-labelledby="resto-title">
  <div class="container resto__grid">
    <div class="resto__text">
      ${sectionHead({ eyebrow: 'Ресторан і бар', num: '04', title: 'Українська та гуцульська кухня <span class="script">з видом на гори</span>', text: restaurant.intro })}
      <dl class="facts">
        <div><dt>Сніданок «шведська лінія»</dt><dd>07:30–10:00 · включено</dd></div>
        <div><dt>Ресторан за меню</dt><dd>щодня 13:00–22:00</dd></div>
        <div><dt>Банкетний зал</dt><dd>до ${restaurant.seats} гостей</dd></div>
        <div><dt>Доставка в номер</dt><dd>за QR-кодом</dd></div>
      </dl>
      <div class="btn-row">
        <button class="btn btn--primary" type="button" data-lead-open data-type="table" data-context="Бронювання столика" data-title="Бронювання столика" data-sub="Вкажіть дату, час і кількість гостей — ми підтвердимо бронювання." data-submit="Забронювати столик" data-fields="table">Забронювати столик</button>
        <a class="btn btn--ghost" href="${site.menuUrl}" target="_blank" rel="noopener">Меню ресторану ${icon('external')}</a>
      </div>
      ${linkArrow(url('restaurant-2/'), 'Про ресторан, бар і банкети')}
    </div>
    <div class="resto__media">
      <div class="resto__img resto__img--1 reveal">${img('14-restaurant-15-1', { alt: 'Затишні дивани біля панорамних вікон ресторану', sizes: '(min-width: 1000px) 32vw, 70vw' })}</div>
      <div class="resto__img resto__img--2 reveal">${img('photo-2022-02-21-20-32-48', { alt: 'Український борщ і закуски в ресторані готелю', sizes: '(min-width: 1000px) 20vw, 45vw' })}</div>
      <div class="resto__img resto__img--3 reveal">${img('photo-2021-12-14-23-18-16', { alt: 'Сніданок «шведська лінія»', sizes: '(min-width: 1000px) 22vw, 45vw' })}</div>
    </div>
  </div>
</section>

${nyPromo()}

<section class="section section--parchment pattern" aria-labelledby="leisure-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Дозвілля', num: '05', title: 'Чим зайнятися <span class="script">взимку і влітку</span>', text: 'Допоможемо організувати активний відпочинок — від джип-турів до кінних прогулянок. Трансфер до старту — практично від дверей готелю.', link: linkArrow(url('dozvillya/'), 'Усе дозвілля') })}
    <div class="tiles">${leisureTiles.map((a, i) => activityTile(a, { big: i === 0 })).join('')}
      <a class="tile tile--wide tile--spa reveal" href="${url('spa-v-bukoveli/')}">${img('16256-114039-f72049249-3xl', { alt: 'Басейн SPA-комплексу Radisson Blu Resort Bukovel', sizes: '(min-width: 900px) 25vw, 50vw' })}<span class="tile__shade" aria-hidden="true"></span><span class="tile__body"><span class="tile__price">SPA Day 1300 грн</span><span class="tile__title">SPA партнерів</span></span></a>
    </div>
    <div class="events-row">
      <p class="events-row__title">${icon('sparkle')}Особливі події</p>
      ${events.map((e) => `<a href="${url(e.path)}" class="events-row__item"><span>${esc(e.short)}</span>${e.price ? `<b>${esc(e.price)}</b>` : '<b>від 250 грн</b>'}</a>`).join('')}
      ${linkArrow(url('osoblivi-podiyi/'), 'Усі послуги')}
    </div>
  </div>
</section>

${reviewsSection()}

<section class="section section--paper home-gallery" aria-labelledby="gal-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Фотогалерея', num: '06', title: 'Подивіться, як у нас <span class="script">затишно</span>', link: linkArrow(url('fotogallery-2/'), 'Уся галерея') })}
    ${gallery(['20221122-094720', 'nvv05196-hdr', 'photo-2021-12-14-23-18-15', '20221122-092659', 'nvv05261', 'img-20240506-192308-875', '14-restaurant-12-1', '20221122-094905'], { name: 'Готель «Запорізька Січ»', cls: 'gallery--mosaic' })}
  </div>
</section>

${faqSection()}
${ctaSection()}
`;
  return {
    path: '', section: 'home', bodyClass: 'page-home',
    title: 'Готель «Запорізька Січ» в Буковелі — біля підйомників, сніданок включено',
    description: 'Готель «Запорізька Січ» у центрі Буковелю: 5–10 хв пішки до витягів, 11 категорій номерів, сніданок включено, безкоштовний паркінг, ресторан. Знижки за бронювання з сайту.',
    ogImage: '20221122-092013',
    jsonld: [hotelLd(), faqLd()],
    preload: `<link rel="preload" as="image" href="${asset(imgSrc('20221122-092013', 1280))}" imagesrcset="${['640', '1280', '1920', '2560'].map((w) => `${asset(`img/20221122-092013-${w}.webp`)} ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high">`,
    content,
  };
}

/* ---------------- ROOMS LIST ---------------- */
function roomsPage() {
  const c = crumbs([['rooms-2/', 'Номери']]);
  const table = `<div class="table-wrap"><table class="compare">
    <caption class="sr-only">Порівняння категорій номерів</caption>
    <thead><tr><th scope="col">Номер</th><th scope="col">Площа</th><th scope="col">Гостей</th><th scope="col">Кімнати</th><th scope="col">Ліжка</th><th scope="col">Особливості</th></tr></thead>
    <tbody>${rooms.map((r) => `<tr><th scope="row"><a href="${url(r.path)}">${esc(r.name)}</a></th><td>${r.area} м²</td><td>до ${r.guests}</td><td>${r.slug === 'apartamenty-ua' ? '2 рівні' : r.rooms}</td><td>${esc(r.beds)}</td><td>${esc(r.features.join(', '))}</td></tr>`).join('')}</tbody>
  </table></div>`;
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Номери готелю', title: 'Номери в готелі «Запорізька Січ»', lead: '11 категорій для пари, сім’ї чи великої компанії. Сніданок «шведська лінія» включено в усі номери.', image: 'nvv05196-hdr', imageAlt: 'Вітальня номера «Люкс»' })}
<section class="section section--paper">
  <div class="container">
    <div class="included">
      <p class="included__title">У кожному номері</p>
      <ul>${[['heat', 'Підлога з підігрівом'], ['wifi', 'Wi‑Fi'], ['tv', 'Телевізор'], ['shower', 'Душ, рушники, капці'], ['breakfast', 'Сніданок включено'], ['parking', 'Безкоштовний паркінг']].map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul>
    </div>
    <div class="rooms-toolbar">${roomsFilter()}<p class="muted" data-filter-count></p></div>
    <div class="rooms-grid" data-filter-target>${rooms.map((r) => roomCard(r, { headingTag: 'h2', sizes: '(min-width: 1100px) 380px, (min-width: 700px) 45vw, 92vw' })).join('')}</div>
  </div>
</section>
<section class="section section--parchment pattern" aria-labelledby="cmp-title">
  <div class="container">
    ${sectionHead({ eyebrow: 'Порівняння', title: 'Усі номери в одній таблиці', text: 'Оберіть категорію за площею, кількістю гостей і ліжками.' })}
    ${table}
    ${noteBox('Важливо знати', [...roomNotes, 'Мансардні номери — на 4-му поверсі: скошений дах і вікно у стелі, без балкона', '«Напівлюкс» розташований на першому поверсі'])}
  </div>
</section>
<section class="section section--paper"><div class="container">${servioWidget({})}</div></section>
${ctaSection({ context: 'Сторінка номерів' })}
`;
  return {
    path: 'rooms-2/', section: 'rooms', title: 'Номери в готелі «Запорізька Січ», Буковель — 11 категорій, фото та опис',
    description: 'Номери готелю «Запорізька Січ» у Буковелі: Стандарт, Мансарда, Сімейний, Напівлюкс, Люкс та дворівневі Апартаменти до 8 гостей. Сніданок включено.',
    ogImage: 'nvv05196-hdr', jsonld: [c.ld], content,
  };
}

/* ---------------- ROOM ---------------- */
function roomPage(r) {
  const c = crumbs([['rooms-2/', 'Номери'], [r.path, r.name]]);
  const g = r.gallery;
  const amenityIcon = (t) => /ліжк|диван/i.test(t) ? 'bed' : /Площа/.test(t) ? 'area' : /осіб|особи/.test(t) ? 'users' : /Wi/.test(t) ? 'wifi' : /Телевіз|телевіз/.test(t) ? 'tv' : /Душ|Косметич/.test(t) ? 'shower' : /підігрів/.test(t) ? 'heat' : /поверх/i.test(t) ? 'door' : 'check';
  const mosaic = `<div class="room-mosaic" data-gallery>
    ${g.slice(0, 5).map((k, i) => `<a class="room-mosaic__item room-mosaic__item--${i}" href="${url('assets/' + largestSrc(k))}" data-lb="${k}" data-cap="${esc(r.name)} — фото ${i + 1}">${img(k, { alt: `Номер «${r.name}», фото ${i + 1}`, eager: i === 0, fetchpriority: i === 0 ? 'high' : '', sizes: i === 0 ? '(min-width: 900px) 58vw, 100vw' : '(min-width: 900px) 20vw, 50vw' })}</a>`).join('')}
    ${g.slice(5).map((k, i) => `<a hidden href="${url('assets/' + largestSrc(k))}" data-lb="${k}" data-cap="${esc(r.name)} — фото ${i + 6}"></a>`).join('')}
    <button class="room-mosaic__all btn btn--light btn--sm" type="button" data-lb-start>${icon('grid')}Усі фото (${g.length})</button>
  </div>`;
  const content = `
<section class="room-top">
  <div class="container">
    <div class="room-top__head">
      ${c.html}
      <h1 class="room-top__title">${esc(r.name)}</h1>
      <p class="room-top__lead">${esc(r.lead)}</p>
      ${roomSpecs(r, 'specs--lg')}
    </div>
    ${mosaic}
  </div>
</section>
<section class="section section--paper room-body">
  <div class="container room-body__grid">
    <div class="room-body__main">
      <div class="prose">${r.description.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <h2 class="h3">Зручності в номері</h2>
      <ul class="amenities">${r.amenities.map((a) => `<li>${icon(amenityIcon(a))}<span>${esc(a)}</span></li>`).join('')}</ul>
      <h2 class="h3">Сервіс</h2>
      <ul class="checklist">${r.services.map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul>
      ${roomNotesBox(r)}
      <h2 class="h3">Умови заселення</h2>
      <ul class="checklist">${checkinRules.map((s) => `<li>${icon('key')}${esc(s)}</li>`).join('')}</ul>
      <p class="muted small">Детальні умови передоплати та скасування — у <a href="${url('rules-2/')}">правилах проживання</a>.</p>
    </div>
    <aside class="room-body__aside">
      <div class="book-card" data-sticky-card>
        <p class="book-card__eyebrow">${esc(r.name)} · ${r.area} м² · ${guestsText(r.guests)}</p>
        <p class="book-card__price">Ціна залежить від дат</p>
        <p class="book-card__deal" data-active-offer hidden>${icon('sparkle')}<span></span></p>
        <a class="btn btn--primary btn--block" href="#prices">Перевірити ціну онлайн</a>
        <button class="btn btn--ghost btn--block" type="button" data-lead-open data-type="booking" data-context="Номер: ${esc(r.name)}" data-title="Заявка: ${esc(r.name)}">Залишити заявку</button>
        <ul class="book-card__list"><li>${icon('breakfast')}Сніданок включено</li><li>${icon('parking')}Безкоштовний паркінг</li><li>${icon('clock')}Заселення з 14:00</li></ul>
        <div class="book-card__phones">${site.phones.map((p) => `<a href="tel:${p.tel}">${icon('phone')}${p.display}</a>`).join('')}</div>
      </div>
    </aside>
  </div>
</section>
<section class="section section--parchment pattern" id="prices"><div class="container">${servioWidget({ roomsId: r.servio, title: `Ціни на номер «${esc(r.name)}»` })}</div></section>
${otherRooms(r)}
${ctaSection({ title: `Забронюйте «${esc(r.name)}»`, context: 'Номер: ' + r.name })}
`;
  return {
    path: r.path, section: 'rooms',
    title: `${r.name} — номер ${r.area} м² ${guestsText(r.guests)} | Готель «Запорізька Січ», Буковель`,
    description: `${r.lead} ${r.area} м², ${guestsText(r.guests)}, ${r.beds.toLowerCase()}. Сніданок включено. Готель «Запорізька Січ», Буковель.`,
    ogImage: r.cover,
    jsonld: [c.ld, { '@context': 'https://schema.org', '@type': 'HotelRoom', name: r.name, description: r.description[0], floorSize: { '@type': 'QuantitativeValue', value: r.area, unitCode: 'MTK' }, occupancy: { '@type': 'QuantitativeValue', maxValue: r.guests }, bed: r.beds, image: abs('assets/' + imgSrc(r.cover, 1600)), containedInPlace: { '@type': 'Hotel', name: 'Готель «Запорізька Січ»', url: abs('') } }],
    content,
  };
}

/* ---------------- PRICES ---------------- */
function pricePage() {
  const c = crumbs([['price-2/', 'Ціни']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Ціни та знижки', title: 'Ціни на відпочинок у готелі', lead: 'Актуальні ціни на ваші дати — у системі онлайн-бронювання нижче. Ціна гнучка й залежить від сезону, номера та кількості гостей.', image: '20221122-094720', imageAlt: 'Вид на Буковель з готелю взимку', size: 'sm' })}
<section class="section section--offers"><div class="container">${offersStrip()}</div></section>
<section class="section section--paper"><div class="container">${servioWidget({ title: 'Перевірте ціну на свої дати' })}</div></section>
<section class="section section--parchment pattern">
  <div class="container split">
    <div>
      ${sectionHead({ eyebrow: 'Що входить', title: 'У вартість проживання включено' })}
      <ul class="checklist checklist--lg">${['Сніданок «шведська лінія» щодня з 07:30 до 10:00 (крім додаткових розміщень)', 'Безкоштовний швидкісний Wi‑Fi на всій території', 'Безкоштовна парковка на власному двоповерховому паркінгу', 'Лижна кімната та сушіння взуття (у зимовий сезон)', 'Лаунж-зона, тераса, дитяча кімната', 'Щоденне прибирання та заміна рушників'].map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul>
    </div>
    <div>
      ${sectionHead({ eyebrow: 'Додатково', title: 'Додаткові послуги' })}
      <dl class="price-list">${priceExtras.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container split">
    <div>${sectionHead({ eyebrow: 'Передоплата', title: 'Як підтвердити бронювання' })}
      <ol class="steps">${rules.find((x) => x.title === 'Умови передоплати').items.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
    <div>${sectionHead({ eyebrow: 'Скасування', title: 'Умови ануляції' })}
      <ul class="checklist">${rules.find((x) => x.title === 'Умови ануляції').items.map((s) => `<li>${icon('info')}${esc(s)}</li>`).join('')}</ul></div>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container">
  ${sectionHead({ eyebrow: 'Номери', title: 'Оберіть категорію', link: linkArrow(url('rooms-2/'), 'Порівняти всі номери') })}
  <div class="mini-rooms">${rooms.map((r) => `<a class="mini-room" href="${url(r.path)}">${img(r.cover, { alt: r.name, sizes: '160px' })}<span><strong>${esc(r.name)}</strong><small>${r.area} м² · до ${r.guests} гостей</small></span>${icon('arrow')}</a>`).join('')}</div>
</div></section>
${ctaSection({ title: 'Дізнайтеся точну ціну', text: 'Залиште заявку з датами — адміністратор розрахує вартість з урахуванням знижок і запропонує вільні номери.', context: 'Сторінка цін' })}
`;
  return { path: 'price-2/', section: 'price', title: 'Ціни на проживання в готелі «Запорізька Січ», Буковель — знижки за бронювання з сайту', description: 'Актуальні ціни на номери готелю «Запорізька Січ» у Буковелі онлайн. Знижки за бронювання з сайту, сніданок і паркінг включено. Умови передоплати та скасування.', ogImage: '20221122-094720', jsonld: [c.ld], content };
}

/* ---------------- BOOKING ---------------- */
function bookingPage() {
  const c = crumbs([['bronyuvannya/', 'Бронювання']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Бронювання', title: 'Бронювання онлайн', lead: 'Оберіть дати й номер у системі бронювання або залиште заявку — адміністратор зв’яжеться з вами.', image: '20221122-092659', imageAlt: 'Територія готелю взимку', size: 'sm' })}
<section class="section section--offers"><div class="container">${offersStrip()}</div></section>
<section class="section section--paper">
  <div class="container booking-grid">
    <div class="booking-grid__main">
      <ol class="how">
        <li><b>1</b><div><strong>Оберіть дати та номер</strong><span>У системі нижче — з актуальними цінами та знижками</span></div></li>
        <li><b>2</b><div><strong>Отримайте підтвердження</strong><span>Адміністратор напише вам у Viber, Telegram або WhatsApp і надішле реквізити</span></div></li>
        <li><b>3</b><div><strong>Внесіть передоплату</strong><span>Протягом 3 робочих днів — і бронювання гарантоване</span></div></li>
      </ol>
      ${servioWidget({ title: 'Система онлайн-бронювання' })}
    </div>
    <aside class="booking-grid__aside">
      <div class="side-form">
        <p class="side-form__title">Швидка заявка</p>
        <p class="muted">Не хочете заповнювати систему? Залиште телефон — підберемо номер за вас.</p>
        ${leadForm({ type: 'booking', context: 'Сторінка бронювання', submit: 'Надіслати заявку' })}
      </div>
      <div class="contact-card">
        <p class="contact-card__title">Телефони для бронювання</p>
        ${site.phones.map((p) => `<a href="tel:${p.tel}">${icon('phone')}${p.display}</a>`).join('')}
        <a href="mailto:${site.email}">${icon('mail')}${site.email}</a>
      </div>
    </aside>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container">
  ${sectionHead({ eyebrow: 'Номери', title: 'Ще обираєте номер?', link: linkArrow(url('rooms-2/'), 'Усі номери') })}
  <div class="mini-rooms">${rooms.map((r) => `<a class="mini-room" href="${url(r.path)}">${img(r.cover, { alt: r.name, sizes: '160px' })}<span><strong>${esc(r.name)}</strong><small>${r.area} м² · до ${r.guests} гостей</small></span>${icon('arrow')}</a>`).join('')}</div>
</div></section>
${faqSection()}
`;
  return { path: 'bronyuvannya/', section: 'booking', title: 'Бронювання онлайн — готель «Запорізька Січ», Буковель', description: 'Забронюйте номер у готелі «Запорізька Січ» онлайн або залиште заявку. Знижки за бронювання з сайту. Телефони: +38 (050) 450-47-57, +38 (067) 009-40-50.', ogImage: '20221122-092659', jsonld: [c.ld, faqLd()], content };
}

/* ---------------- RESTAURANT ---------------- */
function restaurantPage() {
  const c = crumbs([['restaurant-2/', 'Ресторан']]);
  const content = `
<section class="phero phero--lg phero--video">
  <div class="phero__media">
    ${img('14-restaurant-15-1', { alt: 'Ресторан готелю «Запорізька Січ» з панорамними вікнами', eager: true, fetchpriority: 'high' })}
    <video class="phero__video" data-bg-video muted loop playsinline preload="none" poster="${asset('video/restaurant-poster.webp')}" aria-hidden="true"><source data-src="${asset('video/restaurant.mp4')}" type="video/mp4"></video>
  </div>
  <div class="container phero__in">
    ${c.html}
    <p class="eyebrow eyebrow--light">Ресторан і бар</p>
    <h1 class="phero__title">Ресторан у готелі «Запорізька Січ»</h1>
    <p class="phero__lead">${esc(restaurant.intro)}</p>
    <div class="phero__actions">
      <button class="btn btn--accent btn--lg" type="button" data-lead-open data-type="table" data-context="Бронювання столика" data-title="Бронювання столика" data-sub="Вкажіть дату, час і кількість гостей — ми підтвердимо бронювання." data-submit="Забронювати столик" data-fields="table">Забронювати столик</button>
      <a class="btn btn--glass btn--lg" href="${site.menuUrl}" target="_blank" rel="noopener">Меню ресторану ${icon('external')}</a>
    </div>
  </div>
</section>
<section class="section section--paper">
  <div class="container">
    <dl class="facts facts--row">
      <div><dt>Години роботи</dt><dd>${restaurant.hours}</dd></div>
      <div><dt>Сніданок для гостей</dt><dd>07:30–10:00, включено</dd></div>
      <div><dt>Зал</dt><dd>до ${restaurant.seats} гостей</dd></div>
      <div><dt>Телефон ресторану</dt><dd><a href="tel:${site.restaurantPhone.tel}">${site.restaurantPhone.display}</a></dd></div>
    </dl>
    <div class="resto-sections">
      ${restaurant.sections.map((s, i) => `<article class="resto-sec reveal"><p class="resto-sec__num">0${i + 1}</p><h2 class="h3">${esc(s.title)}</h2>${s.text.map((t) => `<p>${esc(t)}</p>`).join('')}</article>`).join('')}
    </div>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container">
  ${sectionHead({ eyebrow: 'Кухня', title: 'Смачно — <span class="script">від сніданку до вечері</span>' })}
  ${gallery(restaurant.food, { name: 'Страви ресторану «Запорізька Січ»', cls: 'gallery--mosaic' })}
</div></section>
<section class="section section--paper"><div class="container">
  ${sectionHead({ eyebrow: 'Інтер’єр', title: 'Зал, бар і тераса' })}
  ${gallery(restaurant.gallery, { name: 'Ресторан «Запорізька Січ»' })}
</div></section>
<section class="section section--dark table-cta">
  <div class="container split split--center">
    <div><p class="script">Свято, банкет чи вечеря</p><h2>Забронюйте столик</h2><p>Проводимо дні народження, весілля та корпоративи — допоможемо з підготовкою та запропонуємо особливе меню.</p>
    <p class="table-cta__phone">${icon('phone')}<a href="tel:${site.restaurantPhone.tel}">${site.restaurantPhone.display}</a></p></div>
    ${leadForm({ type: 'table', context: 'Сторінка ресторану', fields: 'table', submit: 'Забронювати столик' })}
  </div>
</section>
`;
  return { path: 'restaurant-2/', section: 'restaurant', title: 'Ресторан у Буковелі — «Запорізька Січ»: українська та гуцульська кухня, банкети', description: 'Ресторан готелю «Запорізька Січ» у Буковелі: зал на 100 гостей з панорамними вікнами, українська, закарпатська та гуцульська кухня, бар, банкети. Щодня 13:00–22:00.', ogImage: '14-restaurant-15-1', jsonld: [c.ld, { '@context': 'https://schema.org', '@type': 'Restaurant', name: 'Ресторан «Запорізька Січ»', servesCuisine: ['Українська', 'Гуцульська', 'Європейська'], telephone: site.restaurantPhone.tel, openingHours: 'Mo-Su 13:00-22:00', menu: site.menuUrl, address: hotelLd().address }], content };
}

/* ---------------- LEISURE ---------------- */
function leisurePage() {
  const c = crumbs([['dozvillya/', 'Дозвілля']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Дозвілля', title: 'Відпочинок у Буковелі', lead: 'Кінно-піші прогулянки, гірські краєвиди, джип-тури, квадроцикли та походи — допоможемо обрати й організувати. Трансфер до старту — практично від дверей готелю.', image: 'karpaty', imageAlt: 'Карпатські полонини' })}
<section class="section section--paper">
  <div class="container split">
    <div class="prose prose--lg"><p>Ми підготували різноманітні види відпочинку та розваг. Співпрацюємо з компанією «Світ бажань», яка організовує піші походи на вершину Говерли, прогулянки до водоспадів та озер.</p><p>Приєднатися до групи дуже просто — зверніться до адміністратора, і він допоможе з будь-яким питанням.</p></div>
    <div class="season-cards">
      ${activities.filter((a) => a.season !== 'all').slice(0, 2).map((a) => `<a class="season-card" href="${url(a.path)}">${icon(a.season === 'winter' ? 'snow' : 'sun')}<strong>${esc(a.title)}</strong><span>${esc(a.lead)}</span>${icon('arrow')}</a>`).join('')}
    </div>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container">
  ${sectionHead({ eyebrow: 'Обирайте відпочинок для себе', title: 'Активності поруч з готелем' })}
  <div class="tiles tiles--page">${activities.map((a, i) => activityTile(a, { big: i === 0 })).join('')}
  <a class="tile tile--wide reveal" href="${url('spa-v-bukoveli/')}">${img('16256-114039-f72049249-3xl', { alt: 'SPA Radisson Blu Resort Bukovel', sizes: '(min-width: 900px) 25vw, 50vw' })}<span class="tile__shade" aria-hidden="true"></span><span class="tile__body"><span class="tile__price">від 200 грн</span><span class="tile__title">SPA партнерів</span></span></a></div>
</div></section>
${ctaSection({ title: 'Плануєте активний відпочинок?', text: 'Залиште заявку — підберемо номер і допоможемо організувати прогулянки та екскурсії.', context: 'Сторінка дозвілля' })}
`;
  return { path: 'dozvillya/', section: 'leisure', title: 'Відпочинок у Буковелі: джип-тури, квадроцикли, походи — готель «Запорізька Січ»', description: 'Дозвілля в Буковелі з готелем «Запорізька Січ»: відпочинок взимку і влітку, джип-тури від 3000 грн, квадроцикли від 1500 грн/год, походи в гори, кінні прогулянки, чани, SPA.', ogImage: 'karpaty', jsonld: [c.ld], content };
}

function activityPage(a) {
  const c = crumbs([['dozvillya/', 'Дозвілля'], [a.path, a.title]]);
  const others = activities.filter((x) => x.slug !== a.slug);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: a.season === 'winter' ? 'Зимовий відпочинок' : a.season === 'summer' ? 'Літній відпочинок' : 'Активний відпочинок', title: esc(a.title), lead: esc(a.lead), image: a.cover, imageAlt: a.title, meta: a.price ? `<p class="phero__price">${esc(a.price)}</p>` : '', actions: `<button class="btn btn--accent btn--lg" type="button" data-lead-open data-type="activity" data-context="${esc(a.title)}" data-title="${esc(a.title)}" data-sub="Залиште контакти — адміністратор уточнить деталі, дату та вартість." data-submit="Замовити">${a.price ? 'Замовити' : 'Дізнатися більше'}</button><a class="btn btn--glass btn--lg" href="tel:${site.phones[0].tel}">${icon('phone')}${site.phones[0].display}</a>` })}
<section class="section section--paper">
  <div class="container split split--wide">
    <div class="prose prose--lg">${a.body.map((p) => `<p>${esc(p)}</p>`).join('')}
      ${a.steps ? `<h2 class="h3">Як усе проходить</h2><ul class="checklist">${a.steps.map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul>` : ''}
    </div>
    <aside class="aside-stack">
      ${a.facts ? `<dl class="price-list price-list--card">${a.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      ${(a.lists || []).map(([t, l]) => `<div class="list-card"><p class="list-card__title">${esc(t)}</p><ul class="checklist">${l.map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul></div>`).join('')}
      <div class="contact-card"><p class="contact-card__title">Замовлення за телефоном</p>${site.phones.map((p) => `<a href="tel:${p.tel}">${icon('phone')}${p.display}</a>`).join('')}</div>
    </aside>
  </div>
</section>
${a.gallery.length ? `<section class="section section--parchment pattern"><div class="container">${gallery(a.gallery, { name: a.title })}</div></section>` : ''}
<section class="section section--paper"><div class="container">
  ${sectionHead({ eyebrow: 'Обирайте відпочинок для себе', title: 'Інші активності', link: linkArrow(url('dozvillya/'), 'Усе дозвілля') })}
  <div class="tiles tiles--row">${others.slice(0, 4).map((x) => activityTile(x)).join('')}</div>
</div></section>
${ctaSection({ title: 'Зупиніться в «Запорізькій Січі»', text: 'Затишні номери в центрі Буковелю, сніданок включено. Залиште заявку — підберемо номер під ваші дати.', context: 'Активність: ' + a.title })}
`;
  return { path: a.path, section: 'leisure', title: `${a.title} в Буковелі${a.price ? ' — ' + a.price : ''} | Готель «Запорізька Січ»`, description: `${a.lead}${a.price ? ' Вартість ' + a.price + '.' : ''} Організація від готелю «Запорізька Січ», Буковель.`, ogImage: a.cover, jsonld: [c.ld], content };
}

function spaPage() {
  const c = crumbs([['dozvillya/', 'Дозвілля'], ['spa-v-bukoveli/', 'SPA']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'SPA партнерів', title: 'SPA в Буковелі', script: 'зі знижкою для гостей', lead: esc(spa.lead), image: '16256-114039-f72049249-3xl', imageAlt: 'Басейн SPA-комплексу Radisson Blu Resort Bukovel', actions: `<button class="btn btn--accent btn--lg" type="button" data-lead-open data-type="spa" data-context="SPA Radisson" data-title="Запис у SPA" data-submit="Надіслати">Записатися</button>` })}
<section class="section section--paper">
  <div class="container split split--wide">
    <div>
      ${sectionHead({ eyebrow: 'Radisson Blu Resort Bukovel', title: 'Вартість відвідування' })}
      <dl class="price-list price-list--big">${spa.prices.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
      <ul class="small-notes">${spa.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
      <p class="muted">Час роботи: ${spa.hours}</p>
    </div>
    <div class="list-card">
      <p class="list-card__title">У ціну абонемента включено</p>
      <ul class="checklist">${spa.includes.map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul>
    </div>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container">${gallery(spa.gallery, { name: 'SPA Radisson Blu Resort Bukovel' })}</div></section>
${ctaSection({ context: 'Сторінка SPA' })}
`;
  return { path: 'spa-v-bukoveli/', section: 'leisure', title: 'SPA в Буковелі зі знижкою — Radisson Blu для гостей «Запорізької Січі»', description: 'SPA-комплекс партнерів Radisson Blu Resort Bukovel для гостей готелю «Запорізька Січ»: SPA Day 1300 грн, SPA Hour 400 грн, діти до 6 років безкоштовно. Басейни, сауни, римська парна.', ogImage: '16256-114039-f72049249-3xl', jsonld: [c.ld], content };
}

/* ---------------- EVENTS ---------------- */
function eventsPage() {
  const c = crumbs([['osoblivi-podiyi/', 'Особливі події']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Особливі події', title: 'Створюємо атмосферу ваших найважливіших подій', lead: 'Романтична подорож, день народження, освідчення чи річниця — додаткові послуги допоможуть створити неповторну атмосферу. Дозвольте нам подбати про деталі.', image: 'img-5464', imageAlt: 'Романтичне оформлення' })}
<section class="section section--paper"><div class="container">
  <div class="event-cards">${events.map((e) => `<a class="event-card reveal" href="${url(e.path)}"><div class="event-card__media">${img(e.cover, { alt: e.title, sizes: '(min-width: 900px) 33vw, 100vw' })}</div><div class="event-card__body"><p class="event-card__price">${e.price ? esc(e.price) : 'від 250 грн'}</p><h2 class="h3">${esc(e.title)}</h2><p>${esc(e.lead)}</p><span class="link-arrow">Детальніше ${icon('arrow')}</span></div></a>`).join('')}</div>
</div></section>
<section class="section section--parchment pattern"><div class="container split split--center">
  <div>${sectionHead({ eyebrow: 'Банкети', title: 'Свято в ресторані', text: 'Бар-ресторан на 100 гостей — для днів народження, весіль і корпоративів. Допоможемо з підготовкою та запропонуємо особливе меню.' })}${linkArrow(url('restaurant-2/'), 'Про ресторан')}</div>
  ${gallery(['17-restaurant-04', '14-restaurant-01'], { name: 'Ресторан для свят' })}
</div></section>
${ctaSection({ title: 'Розкажіть про вашу подію', text: 'Залиште заявку — обговоримо деталі оформлення та підберемо номер.', context: 'Особливі події' })}
`;
  return { path: 'osoblivi-podiyi/', section: 'leisure', title: 'Особливі події: освідчення, день народження, номер для молодят — «Запорізька Січ»', description: 'Романтичне оформлення освідчення (5000 грн), номера для молодят (3000 грн) та дня народження в номері в готелі «Запорізька Січ» у Буковелі.', ogImage: 'img-5464', jsonld: [c.ld], content };
}

function eventPage(e) {
  const c = crumbs([['osoblivi-podiyi/', 'Особливі події'], [e.path, e.short]]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Особливі події', title: esc(e.title), lead: esc(e.lead), image: e.cover, imageAlt: e.title, meta: e.price ? `<p class="phero__price">Вартість ${esc(e.price)}</p>` : '', actions: `<button class="btn btn--accent btn--lg" type="button" data-lead-open data-type="event" data-context="${esc(e.title)}" data-title="${esc(e.title)}" data-sub="Залиште контакти та дату — обговоримо деталі." data-submit="Замовити">Замовити</button>` })}
<section class="section section--paper"><div class="container split split--wide">
  <div>
    ${e.includes ? `<h2 class="h3">У вартість входить</h2><ul class="checklist checklist--lg">${e.includes.map((s) => `<li>${icon('check')}${esc(s)}</li>`).join('')}</ul>` : ''}
    ${e.priceList ? `<h2 class="h3">Стандартний набір оформлення</h2><dl class="price-list">${e.priceList.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : ''}
    ${e.extras ? `<h2 class="h3">Додатково можна замовити</h2><ul class="tags">${e.extras.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
    ${e.bonus ? `<p class="bonus">${icon('gift')}${esc(e.bonus)}</p>` : ''}
  </div>
  <aside class="aside-stack"><div class="contact-card"><p class="contact-card__title">Замовлення та деталі</p>${site.phones.map((p) => `<a href="tel:${p.tel}">${icon('phone')}${p.display}</a>`).join('')}<button class="btn btn--primary btn--block" type="button" data-lead-open data-type="event" data-context="${esc(e.title)}" data-title="${esc(e.title)}">Залишити заявку</button></div></aside>
</div></section>
<section class="section section--parchment pattern"><div class="container">${gallery(e.gallery, { name: e.title })}</div></section>
<section class="section section--paper"><div class="container">
  ${sectionHead({ eyebrow: 'Ще для особливих моментів', title: 'Інші послуги' })}
  <div class="event-cards event-cards--sm">${events.filter((x) => x.slug !== e.slug).map((x) => `<a class="event-card" href="${url(x.path)}"><div class="event-card__media">${img(x.cover, { alt: x.title, sizes: '(min-width: 900px) 40vw, 100vw' })}</div><div class="event-card__body"><p class="event-card__price">${x.price ? esc(x.price) : 'від 250 грн'}</p><h3 class="h3">${esc(x.title)}</h3><span class="link-arrow">Детальніше ${icon('arrow')}</span></div></a>`).join('')}</div>
</div></section>
${ctaSection({ context: 'Подія: ' + e.title })}
`;
  return { path: e.path, section: 'leisure', title: `${e.title}${e.price ? ' — ' + e.price : ''} | Готель «Запорізька Січ», Буковель`, description: `${e.lead} ${e.price ? 'Вартість ' + e.price + '.' : ''} Готель «Запорізька Січ», Буковель.`, ogImage: e.cover, jsonld: [c.ld], content };
}

/* ---------------- ABOUT ---------------- */
function aboutPage() {
  const c = crumbs([['about-2/', 'Про готель']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Про нас', title: 'Готель, створений <span class="script">з теплом у серці</span>', lead: 'Маленький куточок дому в Карпатах — для відпочинку з сім’єю, дітьми й друзями.', image: '20221122-092344', imageAlt: 'Готель «Запорізька Січ» взимку' })}
<section class="section section--paper story">
  <div class="container story__grid">
    <div class="story__text prose prose--lg">${about.story.map((p, i) => `<p${i === 0 ? ' class="dropcap"' : ''}>${esc(p)}</p>`).join('')}<p>${esc(about.building)}</p></div>
    <div class="story__media">${img('18-reception-02', { alt: 'Рецепція готелю', sizes: '(min-width: 900px) 40vw, 100vw' })}<div class="story__badge">${kozak()}<strong>${site.years}</strong><span>років гостинності</span></div></div>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container">
  ${sectionHead({ eyebrow: 'Зручності', title: 'Що є в готелі' })}
  <dl class="facility-grid">${facilities.map(([a, b]) => `<div class="reveal"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
  <div class="btn-row">${linkArrow(url('rules-2/'), 'Правила проживання')}</div>
</div></section>
<section class="section section--dark location"><div class="location__pattern" aria-hidden="true"></div><div class="container location__grid">
  <div class="location__text"><p class="eyebrow eyebrow--light">Локація</p><h2>Поруч з усім, <span class="script">але в тиші пагорба</span></h2><p class="location__lead">${esc(about.location)}</p>
  <ol class="distances">${nearby.map((n) => `<li><span>${esc(n.name)}</span><i aria-hidden="true"></i><b>${esc(n.dist)}</b></li>`).join('')}</ol></div>
  <div class="location__media"><div class="access-note access-note--big">${icon('info')}<p><strong>Особливість під’їзду.</strong> ${esc(about.access)}</p></div>
  ${img('img-0376-1', { alt: 'Під’їзд до готелю взимку', sizes: '(min-width: 900px) 40vw, 100vw', cls: 'location__img' })}</div>
</div></section>
<section class="section section--paper"><div class="container">
  ${sectionHead({ eyebrow: 'Сервіси', title: 'Для активних і для тих, хто відпочиває' })}
  <div class="about-cards">
    <a class="about-card reveal" href="${url('restaurant-2/')}">${img('17-restaurant-10', { alt: 'Ресторан', sizes: '(min-width: 900px) 33vw, 100vw' })}<div><h3 class="h3">Ресторан</h3><p>Обід і вечеря за національними рецептами та традиціями. Сніданок входить у вартість проживання (крім додаткових розміщень).</p></div></a>
    <a class="about-card reveal" href="${url('dozvillya/')}">${img('p1', { alt: 'Відпочинок взимку', sizes: '(min-width: 900px) 33vw, 100vw' })}<div><h3 class="h3">Екскурсійні програми</h3><p>Захопливі програми екскурсій — записатися можна в адміністратора. Жива природа, краєвиди та випробування.</p></div></a>
    <div class="about-card reveal">${img('3', { alt: 'Кімната зберігання лиж і сноубордів', sizes: '(min-width: 900px) 33vw, 100vw' })}<div><h3 class="h3">Зберігання лиж і сноубордів</h3><p>Кімната для зберігання спорядження та сушіння взуття відкрита з 8:00 до 20:00. Вхід — з готелю.</p></div></div>
  </div>
</div></section>
${reviewsSection()}
${ctaSection({ context: 'Сторінка «Про нас»' })}
`;
  return { path: 'about-2/', section: 'about', title: 'Про готель «Запорізька Січ» у Буковелі — історія, зручності, розташування', description: 'Готель «Запорізька Січ» — два корпуси на пагорбі в центрі Буковелю, 5–10 хв до витягів. Ресторан, паркінг, дитяча кімната, лижна кімната, трансфер. Pet friendly.', ogImage: '20221122-092344', jsonld: [c.ld, hotelLd()], content };
}

/* ---------------- GALLERY ---------------- */
function galleryPage() {
  const c = crumbs([['fotogallery-2/', 'Фотогалерея']]);
  const cats = [
    ['territory', 'Готель і територія', media.exterior.concat(['18-reception-02', '18-reception-01'])],
    ['rooms', 'Номери', rooms.flatMap((r) => r.gallery.slice(0, 4))],
    ['apartments', 'Апартаменти', rooms.find((r) => r.slug === 'apartamenty-ua').gallery],
    ['restaurant', 'Ресторан і кухня', restaurant.gallery.slice(0, 12).concat(restaurant.food)],
    ['kids', 'Дитяча кімната', media['news-2__dytyacha-kimnata'].filter((k) => !k.startsWith('foto-k'))],
  ];
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Фотогалерея', title: 'Фотогалерея готелю', lead: 'Номери, ресторан, територія взимку та влітку. Натисніть на фото, щоб переглянути його у повному розмірі.', image: '20221122-094754', imageAlt: 'Вид з території готелю на Буковель', size: 'sm' })}
<section class="section section--paper"><div class="container">
  <div class="chips chips--tabs" role="tablist" aria-label="Категорії фото">${cats.map(([id, t, l], i) => `<button class="chip${i === 0 ? ' is-active' : ''}" role="tab" type="button" aria-selected="${i === 0}" aria-controls="gal-${id}" id="tab-${id}" data-tab="gal-${id}">${t} <span>${l.length}</span></button>`).join('')}</div>
  ${cats.map(([id, t, l], i) => `<div class="tabpanel" role="tabpanel" id="gal-${id}" aria-labelledby="tab-${id}"${i ? ' hidden' : ''}>${gallery(l, { name: t, cls: 'gallery--masonry' })}</div>`).join('')}
  <p class="muted center">Більше фото кожного номера — на сторінках номерів. <a href="${url('rooms-2/')}">Переглянути номери</a></p>
</div></section>
${ctaSection({ context: 'Фотогалерея' })}
`;
  return { path: 'fotogallery-2/', section: 'about', title: 'Фотогалерея готелю «Запорізька Січ» — номери, ресторан, територія', description: 'Фото готелю «Запорізька Січ» у Буковелі: номери всіх категорій, апартаменти, ресторан, територія взимку та влітку, дитяча кімната.', ogImage: '20221122-094754', jsonld: [c.ld], content };
}

/* ---------------- CONTACTS ---------------- */
function contactPage() {
  const c = crumbs([['contact-2/', 'Контакти']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Контакти', title: 'Контакти та як нас знайти', lead: 'Рецепція працює з 07:30 до 23:00, вночі — у телефонному режимі. Адміністратор на зв’язку 24/7.', size: 'sm' })}
<section class="section section--paper">
  <div class="container contact-grid">
    <div class="contact-blocks">
      <div class="cblock"><p class="cblock__label">${icon('phone')}Бронювання</p>${site.phones.map((p) => `<a class="cblock__big" href="tel:${p.tel}">${p.display}</a>`).join('')}</div>
      <div class="cblock"><p class="cblock__label">${icon('utensils')}Ресторан</p><a class="cblock__big" href="tel:${site.restaurantPhone.tel}">${site.restaurantPhone.display}</a></div>
      <div class="cblock"><p class="cblock__label">${icon('mail')}Email</p><a class="cblock__big" href="mailto:${site.email}">${site.email}</a></div>
      <div class="cblock"><p class="cblock__label">${icon('instagram')}Instagram</p><a class="cblock__big" href="${site.instagram.url}" target="_blank" rel="noopener">${site.instagram.handle}</a></div>
      <div class="cblock cblock--wide"><p class="cblock__label">${icon('pin')}Адреса</p><p class="cblock__addr">${esc(site.address.region)}, ${esc(site.address.locality)}, ${site.address.postal}</p><a class="btn btn--primary btn--sm" href="${site.mapsUrl}" target="_blank" rel="noopener">Прокласти маршрут ${icon('external')}</a></div>
    </div>
    <div class="map" data-map>
      <button class="map__load" type="button" data-map-load data-src="${esc(site.mapEmbed)}">${icon('pin')}<span>Показати карту</span><small>Google Maps</small></button>
    </div>
  </div>
</section>
<section class="section section--parchment pattern"><div class="container split">
  <div>${sectionHead({ eyebrow: 'Дорога', title: 'Як дістатися' })}<div class="prose"><p>${esc(about.access)}</p><p>За додаткову плату організовуємо трансфер від/до залізничної станції Татарів, а також до інших локацій.</p></div></div>
  <div class="side-form"><p class="side-form__title">Задати питання</p><p class="muted">Відповімо телефоном або в месенджері.</p>${leadForm({ type: 'question', context: 'Сторінка контактів', fields: 'question', submit: 'Надіслати питання' })}</div>
</div></section>
`;
  return { path: 'contact-2/', section: 'contacts', title: 'Контакти готелю «Запорізька Січ», Буковель — телефони, адреса, карта', description: 'Телефони бронювання +38 (050) 450-47-57, +38 (067) 009-40-50, ресторан +38 (067) 209-70-89. Адреса: с. Поляниця, урочище Вишня, 319, Буковель. Карта та маршрут.', ogImage: '20221122-092013', jsonld: [c.ld, hotelLd()], content };
}

/* ---------------- RULES ---------------- */
function rulesPage() {
  const c = crumbs([['rules-2/', 'Правила проживання']]);
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Гостям', title: 'Правила проживання', lead: 'Шановні гості, ми раді вітати вас! Щоб відпочинок у «Запорізькій Січі» був максимально комфортним, просимо ознайомитися з простими правилами готелю.', size: 'sm' })}
<section class="section section--paper"><div class="container">
  <div class="quick-facts">
    <div>${icon('key')}<strong>14:00</strong><span>заселення</span></div>
    <div>${icon('door')}<strong>11:00</strong><span>виселення</span></div>
    <div>${icon('breakfast')}<strong>07:30–10:00</strong><span>сніданок</span></div>
    <div>${icon('clock')}<strong>23:00–07:30</strong><span>тиха година</span></div>
  </div>
  <div class="rules">
    <nav class="rules__toc" aria-label="Розділи правил"><p class="rules__toc-title">Розділи</p><ol>${rules.map((r, i) => `<li><a href="#rule-${i + 1}">${esc(r.title)}</a></li>`).join('')}</ol></nav>
    <div class="rules__list">${rules.map((r, i) => `<section class="rule" id="rule-${i + 1}"><h2 class="h3"><span>${String(i + 1).padStart(2, '0')}</span>${esc(r.title)}</h2><ul>${r.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>
  </div>
</div></section>
${ctaSection({ context: 'Правила проживання' })}
`;
  return { path: 'rules-2/', section: 'about', title: 'Правила проживання — готель «Запорізька Січ», Буковель', description: 'Заселення з 14:00, виселення до 11:00, сніданок 07:30–10:00. Умови передоплати та скасування, проживання з тваринами, вікові обмеження.', ogImage: '20221122-092659', jsonld: [c.ld], content };
}

/* ---------------- NEWS ---------------- */
function newsPage() {
  const c = crumbs([['news-2/', 'Новини']]);
  const [feat, ...rest] = news;
  const content = `
${pageHero({ crumbsHtml: c.html, eyebrow: 'Новини та події', title: 'Новини готелю «Запорізька Січ»', size: 'sm' })}
<section class="section section--paper"><div class="container">
  <a class="news-feat" href="${url(feat.path)}"><div class="news-feat__media">${img(feat.cover, { alt: feat.title, sizes: '(min-width: 900px) 50vw, 100vw' })}</div><div class="news-feat__body"><p class="eyebrow">${esc(feat.dateText)}</p><h2>${esc(feat.title)}</h2><p>${esc(feat.excerpt)}</p><span class="btn btn--primary">Програма та бронювання ${icon('arrow')}</span></div></a>
  <div class="news-grid">${rest.map((n) => `<a class="news-card reveal" href="${url(n.path)}"><div class="news-card__media">${img(n.cover, { alt: n.title, sizes: '(min-width: 900px) 30vw, 100vw' })}</div><div class="news-card__body">${n.dateText ? `<p class="news-card__date">${esc(n.dateText)}</p>` : ''}<h2 class="h3">${esc(n.title)}</h2><p>${esc(n.excerpt)}</p></div></a>`).join('')}</div>
</div></section>
`;
  return { path: 'news-2/', section: 'about', title: 'Новини та події — готель «Запорізька Січ», Буковель', description: 'Новини готелю «Запорізька Січ»: новорічні святкування, нові послуги для гостей, корисна інформація.', ogImage: feat.cover, jsonld: [c.ld], content };
}

function newsArticle(n) {
  const c = crumbs([['news-2/', 'Новини'], [n.path, n.title]]);
  const body = (newsBodies[n.slug] || '').replace(/\{\{gallery:([^}]+)\}\}/g, (m, l) => gallery(l.split(','), { name: n.title }));
  const upcoming = n.event && new Date(n.event.date) > new Date();
  const content = `
<article class="article">
  <header class="article__head"><div class="container container--narrow">${c.html}${n.dateText ? `<p class="eyebrow">${esc(n.dateText)}</p>` : ''}<h1>${esc(n.title)}</h1></div></header>
  <div class="container container--narrow">
    <figure class="article__cover">${img(n.cover, { alt: n.title, eager: true, sizes: '(min-width: 900px) 760px, 100vw' })}</figure>
    <div class="prose prose--lg article__body">${body}</div>
    ${n.event ? (upcoming ? `<div class="article__cta" data-ny-cta data-until="${n.event.date}"><p class="script">До Нового року залишилося</p><div class="ny__count ny__count--dark" data-countdown="${n.event.date}"><div><b data-d>—</b><span>днів</span></div><div><b data-h>—</b><span>годин</span></div><div><b data-m>—</b><span>хвилин</span></div></div><h2 class="h3">Встигніть забронювати столик!</h2>${leadForm({ type: 'new-year', context: n.title, fields: 'guests-only', submit: 'Забронювати місця' })}</div>` : '') : ''}
    ${!upcoming && /novij-rik|novyj-rik/.test(n.slug) ? `<p class="note note--plain">${icon('info')}<span>Ця подія вже відбулася. Актуальна програма — <a href="${url('news-2/novij-rik-2027/')}">Новий рік 2027</a>.</span></p>` : ''}
    <p class="article__back">${linkArrow(url('news-2/'), 'Усі новини')}</p>
  </div>
</article>
${ctaSection({ context: 'Новина: ' + n.title })}
`;
  return { path: n.path, section: 'about', title: `${n.title} — готель «Запорізька Січ», Буковель`, description: n.excerpt, ogImage: n.cover, jsonld: [c.ld, { '@context': 'https://schema.org', '@type': n.event ? 'Event' : 'NewsArticle', ...(n.event ? { name: n.title, startDate: n.event.date, eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled', location: { '@type': 'Place', name: 'Готель «Запорізька Січ»', address: hotelLd().address }, image: abs('assets/' + imgSrc(n.cover, 1280)), offers: [{ '@type': 'Offer', price: 10000, priceCurrency: 'UAH', name: 'Дорослий' }, { '@type': 'Offer', price: 4500, priceCurrency: 'UAH', name: 'Діти 5–12 років' }] } : { headline: n.title, image: abs('assets/' + imgSrc(n.cover, 1280)), datePublished: n.date, publisher: { '@type': 'Organization', name: 'Готель «Запорізька Січ»' } }) }], content };
}

/* ---------------- MINI-BAR, 404, legacy ---------------- */
function minibarPage() {
  const content = `
${pageHero({ eyebrow: 'Для гостей у номері', title: 'Міні-бар', lead: 'Ціни на напої та снеки в міні-барі номера. Оплата — при виїзді на рецепції.', size: 'sm' })}
<section class="section section--paper"><div class="container container--narrow">
  <dl class="price-list price-list--big">${minibar.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${b} грн</dd></div>`).join('')}</dl>
  <p class="muted center">Питання? Зателефонуйте на рецепцію: <a href="tel:${site.phones[0].tel}">${site.phones[0].display}</a></p>
</div></section>`;
  return { path: 'mini-bar/', section: '', title: 'Міні-бар — готель «Запорізька Січ»', description: 'Ціни міні-бару в номерах готелю «Запорізька Січ».', noindex: true, content };
}

function notFound() {
  const content = `
<section class="phero phero--plain phero--md nf"><div class="phero__pattern" aria-hidden="true"></div><div class="container phero__in">
  ${kozak('nf__mark')}<p class="eyebrow eyebrow--light">Помилка 404</p><h1 class="phero__title">Схоже, цей схил закритий</h1><p class="phero__lead">Сторінку не знайдено або її перенесено. Поверніться на головну чи оберіть розділ нижче.</p>
  <div class="phero__actions"><a class="btn btn--accent btn--lg" href="/">На головну</a><a class="btn btn--glass btn--lg" href="/rooms-2/">Номери</a><a class="btn btn--glass btn--lg" href="/bronyuvannya/">Бронювання</a></div>
</div></section>`;
  return { path: '404.html', section: '', title: 'Сторінку не знайдено — готель «Запорізька Січ»', description: 'Сторінку не знайдено.', noindex: true, content, absoluteRoot: true };
}

// Each entry is a thunk: the builder sets ctx.path before calling it, so relative URLs resolve per page
export function buildPages() {
  return [
    home, roomsPage, ...rooms.map((r) => () => roomPage(r)), pricePage, bookingPage, restaurantPage,
    leisurePage, ...activities.map((a) => () => activityPage(a)), spaPage, eventsPage, ...events.map((e) => () => eventPage(e)),
    aboutPage, galleryPage, contactPage, rulesPage, newsPage, ...news.map((n) => () => newsArticle(n)), minibarPage, notFound,
  ];
}

// Old URLs that should keep working
export const redirects = [
  ['2-2/', ''],
  ['2/', ''],
  ['relaxation-2/vidpochinok-u-bukoveli-vlitku/', 'dozvillya/vidpochinok-u-bukoveli-vlitku/'],
  ['relaxation-2/vidpochinok-u-bukoveli-vzimku/', 'dozvillya/vidpochinok-u-bukoveli-vzimku/'],
  ['relaxation-2/dzhip-turi-v-bukoveli/', 'dozvillya/dzhip-turi-v-bukoveli/'],
  ['relaxation-2/chani-v-bukoveli/', 'dozvillya/chani-v-bukoveli/'],
  ['relaxation-2/kvadroczikli-v-bukoveli/', 'dozvillya/kvadroczikli-v-bukoveli/'],
  ['contact/', 'contact-2/'],
  ['uk/', ''],
];
