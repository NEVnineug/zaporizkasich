/* Готель «Запорізька Січ» — site scripts (no dependencies) */
(function () {
  'use strict';
  var ZS = window.ZS || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var isoDate = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var lockScroll = function (on) { document.body.classList.toggle('modal-open', !!on); };

  /* ---------------- Header & mobile bar on scroll ---------------- */
  var header = $('[data-header]');
  var mobileBar = $('[data-mobile-bar]');
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
      // hide header when scrolling down far on small screens, show on scroll up
      var hide = y > 600 && y > lastY + 4 && window.innerWidth < 1081 && !document.body.classList.contains('modal-open');
      if (y < lastY - 4 || y < 600) header.classList.remove('is-hidden');
      else if (hide) header.classList.add('is-hidden');
    }
    if (mobileBar) mobileBar.classList.toggle('is-visible', y > 320);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Offers (date driven) ---------------- */
  var now = new Date();
  var seasonYear = now.getMonth() >= 5 ? now.getFullYear() : now.getFullYear() - 1; // season starts in summer/autumn
  function offerRange(o) {
    var fy = o.from[0] >= 6 ? seasonYear : seasonYear + 1;
    var ty = o.to[0] >= 6 ? seasonYear : seasonYear + 1;
    return { from: new Date(fy, o.from[0] - 1, o.from[1], 0, 0, 0), to: new Date(ty, o.to[0] - 1, o.to[1], 23, 59, 59) };
  }
  function fmt(d) { return pad(d.getDate()) + '.' + pad(d.getMonth() + 1); }
  var offers = (ZS.offers || []).map(function (o) {
    var r = offerRange(o);
    var state = now < r.from ? 'soon' : now > r.to ? 'past' : 'active';
    return { o: o, r: r, state: state };
  });
  var active = offers.filter(function (x) { return x.state === 'active'; });

  // offer cards
  $$('[data-offer]').forEach(function (card) {
    var id = card.getAttribute('data-offer');
    var until = card.getAttribute('data-until');
    if (until) { if (new Date(until) < now) card.classList.add('is-past'); return; }
    var x = offers.filter(function (y) { return y.o.id === id; })[0];
    if (!x) return;
    var label = $('[data-offer-state]', card);
    if (x.state === 'active') { card.classList.add('is-active'); if (label) label.textContent = 'Діє зараз · до ' + fmt(x.r.to); }
    else if (x.state === 'soon') { card.classList.add('is-soon'); if (label) label.textContent = 'Скоро · з ' + fmt(x.r.from); }
    else card.classList.add('is-past');
  });

  // promo bar, hero pill, room card deal
  if (active.length) {
    var main = active[0].o;
    var promo = $('[data-promo-bar]');
    var promoKey = 'zs-promo-' + main.id;
    var hasPill = !!$('[data-hero-offer]'); // home shows the offer in the hero instead
    try { if (promo && !hasPill && !sessionStorage.getItem(promoKey)) promo.hidden = false; } catch (e) { if (promo && !hasPill) promo.hidden = false; }
    if (promo) {
      $('[data-promo-value]', promo).textContent = main.value;
      $('[data-promo-text]', promo).textContent = main.title + ' — до ' + fmt(active[0].r.to);
      $('[data-promo-close]', promo).addEventListener('click', function () {
        promo.hidden = true;
        try { sessionStorage.setItem(promoKey, '1'); } catch (e) { /* ignore */ }
      });
    }
    var pill = $('[data-hero-offer]');
    if (pill) {
      $('[data-hero-offer-value]', pill).textContent = main.value;
      $('[data-hero-offer-text]', pill).textContent = main.title + ' · до ' + fmt(active[0].r.to);
      pill.hidden = false;
    }
    $$('[data-active-offer]').forEach(function (el) {
      $('span', el).textContent = active.map(function (x) { return x.o.value + ' — ' + x.o.title.toLowerCase(); }).join('; ') + ' (до ' + fmt(active[0].r.to) + ')';
      el.hidden = false;
    });
  }

  // time-limited blocks (New Year etc.)
  $$('[data-ny], [data-ny-cta]').forEach(function (el) {
    var u = el.getAttribute('data-until');
    if (u && new Date(u) < now) el.hidden = true;
  });

  /* ---------------- Countdown ---------------- */
  var counters = $$('[data-countdown]');
  function tick() {
    var t = Date.now();
    counters.forEach(function (c) {
      var diff = Math.max(0, new Date(c.getAttribute('data-countdown')).getTime() - t);
      var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60;
      $('[data-d]', c).textContent = d; $('[data-h]', c).textContent = pad(h); $('[data-m]', c).textContent = pad(m);
    });
  }
  if (counters.length) { tick(); setInterval(tick, 30000); }

  /* ---------------- Mobile menu ---------------- */
  var menu = $('[data-menu]');
  var burger = $('[data-menu-open]');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    if (burger) burger.setAttribute('aria-expanded', String(open));
    lockScroll(open);
    if (open) { var c = $('[data-menu-close]', menu); if (c) c.focus(); }
    else if (burger) burger.focus({ preventScroll: true });
  }
  if (burger) burger.addEventListener('click', function () { setMenu(true); });
  if (menu) {
    $('[data-menu-close]', menu).addEventListener('click', function () { setMenu(false); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }

  /* ---------------- Desktop mega menu: Esc closes ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (menu && !menu.hidden) { setMenu(false); return; }
    var a = document.activeElement;
    if (a && a.closest && a.closest('.has-mega')) { var l = a.closest('.has-mega').querySelector('.nav__link'); l.focus(); l.blur(); }
  });

  /* ---------------- Dates & phone helpers ---------------- */
  var today = isoDate(new Date());
  function addDays(iso, n) { var d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return isoDate(d); }
  function wireDates(form) {
    var din = $('[data-date-in]', form), dout = $('[data-date-out]', form);
    if (din) din.min = today;
    if (dout) dout.min = addDays(today, 1);
    if (din && dout) {
      din.addEventListener('change', function () {
        if (!din.value) return;
        dout.min = addDays(din.value, 1);
        if (!dout.value || dout.value <= din.value) dout.value = addDays(din.value, 2);
      });
    }
  }
  function formatPhone(v) {
    var d = v.replace(/\D/g, '');
    if (!d) return '';
    if (d.length === 13 && d.indexOf('3800') === 0) d = '38' + d.slice(3); // "+38 0" prefix + full 0XX number
    if (d.length === 10 && d[0] === '0') d = '38' + d;
    if (d.length === 9 && d[0] !== '0') d = '380' + d;
    if (d.length === 11 && d.indexOf('80') === 0) d = '3' + d;
    if (d.length === 12 && d.indexOf('380') === 0) {
      return '+38 (' + d.slice(2, 5) + ') ' + d.slice(5, 8) + '-' + d.slice(8, 10) + '-' + d.slice(10, 12);
    }
    return (v.trim()[0] === '+' ? '+' : '') + d;
  }

  /* ---------------- Lead forms ---------------- */
  function fieldWrap(input) { return input.closest('.field'); }
  function setError(input, msg) {
    var f = fieldWrap(input);
    if (!f) return;
    f.classList.toggle('is-invalid', !!msg);
    var e = $('.field__error', f);
    if (msg) {
      if (!e) { e = document.createElement('span'); e.className = 'field__error'; f.appendChild(e); }
      e.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
    } else {
      if (e) e.remove();
      input.removeAttribute('aria-invalid');
    }
  }
  function validate(form) {
    var ok = true, first = null;
    var name = form.elements.name, phone = form.elements.phone;
    if (name && name.closest('[hidden]') === null) {
      if (name.value.trim().length < 2) { setError(name, 'Вкажіть, будь ласка, ім’я'); ok = false; first = first || name; } else setError(name);
    }
    if (phone) {
      var digits = phone.value.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15) { setError(phone, 'Вкажіть номер телефону, щоб ми могли передзвонити'); ok = false; first = first || phone; } else setError(phone);
    }
    var din = form.elements.checkin, dout = form.elements.checkout;
    if (din && dout && din.value && dout.value && !fieldWrap(dout).hidden) {
      if (dout.value <= din.value) { setError(dout, 'Дата виїзду має бути пізніше заїзду'); ok = false; first = first || dout; } else setError(dout);
    }
    var msg = form.elements.message;
    if (msg && msg.required && msg.value.trim().length < 3) { setError(msg, 'Напишіть кілька слів'); ok = false; first = first || msg; } else if (msg) setError(msg);
    if (first) first.focus();
    return ok;
  }
  var typeNames = { booking: 'Бронювання номера', table: 'Бронювання столика', 'new-year': 'Новий рік', activity: 'Дозвілля', event: 'Особлива подія', spa: 'SPA', review: 'Відгук', question: 'Питання' };
  function summary(fd) {
    var labels = { type: 'Тип заявки', context: 'Звідки', name: 'Ім’я', phone: 'Телефон', email: 'Email', checkin: 'Дата / заїзд', checkout: 'Виїзд', time: 'Час', guests: 'Гостей', message: 'Повідомлення' };
    var out = [];
    fd.forEach(function (v, k) {
      if (!v || !labels[k]) return;
      if (k === 'type') v = typeNames[v] || v;
      out.push(labels[k] + ': ' + v);
    });
    return out.join('\n');
  }
  function showSuccess(form, fd) {
    var name = (fd.get('name') || '').toString().split(' ')[0];
    var isReview = fd.get('type') === 'review';
    form.classList.add('is-sent');
    $('.lead-form__status', form).innerHTML = '<div class="form-success"><svg class="i" aria-hidden="true"><use href="#i-check"/></svg><div><strong>' +
      (isReview ? 'Дякуємо за відгук' : 'Дякуємо' + (name ? ', ' + escapeHtml(name) : '') + '!') + '</strong><p>' +
      (isReview ? 'Нам дуже приємно. Ваш відгук допоможе іншим гостям зробити вибір.' : 'Заявку отримано. Адміністратор зв’яжеться з вами найближчим часом. Якщо питання термінове — телефонуйте: <a href="tel:' + ZS.phone.tel + '">' + ZS.phone.display + '</a>.') +
      '</p></div></div>';
    if (window.dataLayer) window.dataLayer.push({ event: 'generate_lead', lead_type: fd.get('type') });
    if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
  }
  function showFallback(form, fd) {
    var subject = 'Заявка з сайту: ' + (typeNames[fd.get('type')] || 'запит');
    var mail = 'mailto:' + ZS.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(summary(fd));
    $('.lead-form__status', form).innerHTML = '<div class="form-error"><p><strong>Не вдалося надіслати заявку автоматично.</strong> Будь ласка, зателефонуйте <a href="tel:' + ZS.phone.tel + '">' + ZS.phone.display + '</a> або <a href="' + mail + '">надішліть її поштою</a> — дані вже підставлено в лист.</p></div>';
  }
  function escapeHtml(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function wireForm(form) {
    wireDates(form);
    $$('[data-phone]', form).forEach(function (p) {
      p.addEventListener('blur', function () { p.value = formatPhone(p.value); });
      p.addEventListener('focus', function () { if (!p.value) p.value = '+38 0'; });
      p.addEventListener('input', function () { if (fieldWrap(p).classList.contains('is-invalid')) setError(p); });
    });
    $$('input[name="name"]', form).forEach(function (n) { n.addEventListener('input', function () { if (n.value.trim().length > 1) setError(n); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ph = form.elements.phone;
      if (ph && ph.value.replace(/\D/g, '') === '380') ph.value = '';
      if (!validate(form)) return;
      var fd = new FormData(form);
      $$('[hidden] input, [hidden] select, [hidden] textarea', form).forEach(function (el) { fd.delete(el.name); });
      fd.append('page', location.href);
      fd.append('page_title', document.title);
      $('.lead-form__status', form).innerHTML = '';
      if (fd.get('website')) { showSuccess(form, fd); return; } // honeypot
      form.classList.add('is-sending');
      var btn = $('.lead-form__submit', form);
      if (btn) btn.setAttribute('aria-busy', 'true');
      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
      fetch(ZS.api, { method: 'POST', body: fd, headers: { Accept: 'application/json' }, signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)); })
        .then(function (j) { if (!j || !j.ok) throw new Error('bad response'); showSuccess(form, fd); })
        .catch(function () { showFallback(form, fd); })
        .then(function () { clearTimeout(timer); form.classList.remove('is-sending'); if (btn) btn.removeAttribute('aria-busy'); });
    });
  }
  $$('[data-lead-form]').forEach(wireForm);

  /* ---------------- Dialog helpers ---------------- */
  var opener = null;
  function openDialog(d) {
    if (!d) return;
    opener = document.activeElement;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    lockScroll(true);
  }
  function closeDialog(d) {
    if (!d) return;
    if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
  }
  $$('dialog').forEach(function (d) {
    d.addEventListener('close', function () {
      lockScroll(false);
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    });
    d.addEventListener('click', function (e) { if (e.target === d && !d.classList.contains('lightbox')) closeDialog(d); });
    $$('[data-modal-close]', d).forEach(function (b) { b.addEventListener('click', function () { closeDialog(d); }); });
  });

  /* ---------------- Lead modal ---------------- */
  var modal = $('#lead-modal');
  var defaults = {
    title: 'Заявка на бронювання',
    sub: 'Залиште контакти — адміністратор зв’яжеться з вами, підбере номер і розповість про актуальні знижки.',
    submit: 'Надіслати заявку',
  };
  var fieldsByType = { booking: 'booking', table: 'table', 'new-year': 'guests', activity: 'date', event: 'date', spa: 'date', review: 'review', question: 'review' };
  function configureModal(btn) {
    var form = $('form', modal);
    form.reset();
    form.classList.remove('is-sent', 'is-sending');
    $('.lead-form__status', form).innerHTML = '';
    $$('.is-invalid', form).forEach(function (f) { f.classList.remove('is-invalid'); var e = $('.field__error', f); if (e) e.remove(); });
    var type = btn.getAttribute('data-type') || 'booking';
    var fields = btn.getAttribute('data-fields') || fieldsByType[type] || 'booking';
    $('[data-modal-type]', modal).value = type;
    $('[data-modal-context]', modal).value = btn.getAttribute('data-context') || document.title;
    $('[data-modal-title]', modal).textContent = btn.getAttribute('data-title') || defaults.title;
    $('[data-modal-sub]', modal).textContent = btn.getAttribute('data-sub') || defaults.sub;
    $('[data-modal-submit]', modal).textContent = btn.getAttribute('data-submit') || defaults.submit;
    var show = {
      dates: fields === 'booking' || fields === 'table' || fields === 'date',
      out: fields === 'booking',
      guests: fields !== 'review',
      time: fields === 'table',
      email: fields === 'review',
    };
    $('[data-f-dates]', modal).hidden = !show.dates;
    $('[data-f-dates-out]', modal).hidden = !show.out;
    $('[data-f-guests]', modal).hidden = !show.guests;
    $('[data-f-time]', modal).hidden = !show.time;
    $('[data-f-email]', modal).hidden = !show.email;
    $('[data-label-in]', modal).textContent = fields === 'booking' ? 'Заїзд' : fields === 'table' ? 'Дата' : 'Бажана дата';
    var msg = form.elements.message;
    var isReview = type === 'review';
    $('[data-label-msg]', modal).textContent = isReview ? 'Ваш відгук' : type === 'question' ? 'Ваше питання' : 'Коментар (необов’язково)';
    msg.placeholder = isReview ? 'Що сподобалося, що варто покращити?' : fields === 'table' ? 'Привід, побажання щодо столика…' : 'Побажання, діти, тварини…';
    msg.required = isReview;
    msg.rows = isReview ? 4 : 2;
  }
  if (modal) {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-lead-open]');
      if (!btn) return;
      e.preventDefault();
      configureModal(btn);
      openDialog(modal);
      setTimeout(function () {
        var f = $('form', modal);
        var first = $$('.field:not([hidden]) input:not([type=hidden]), .field:not([hidden]) select', f)[0];
        if (first && window.innerWidth > 760) first.focus();
      }, 50);
    });
  }

  /* ---------------- Call sheet ---------------- */
  var callModal = $('#call-modal');
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-open-call]')) { e.preventDefault(); openDialog(callModal); }
  });

  /* ---------------- Room filter ---------------- */
  $$('[data-room-filter]').forEach(function (group) {
    var scope = group.closest('section');
    var target = $('[data-filter-target]', scope);
    var count = $('[data-filter-count]', scope);
    var cards = target ? $$('.room-card', target) : [];
    function apply(val) {
      var n = 0;
      cards.forEach(function (c) {
        var show = val === 'all' || c.getAttribute('data-guests') === val;
        c.classList.toggle('is-filtered', !show);
        if (show) { n++; c.classList.add('is-in'); }
      });
      if (count) count.textContent = 'Показано ' + n + ' з ' + cards.length;
      if (target && target.classList.contains('track')) target.scrollTo({ left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      $$('[data-scroll-prev], [data-scroll-next]').forEach(updateTrackBtn);
    }
    $$('[data-filter]', group).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-filter]', group).forEach(function (x) { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        apply(b.getAttribute('data-filter'));
      });
    });
    if (count) count.textContent = 'Показано ' + cards.length + ' з ' + cards.length;
  });

  /* ---------------- Horizontal tracks ---------------- */
  function updateTrackBtn(btn) {
    var t = document.getElementById(btn.getAttribute('data-scroll-prev') || btn.getAttribute('data-scroll-next'));
    if (!t) return;
    var max = t.scrollWidth - t.clientWidth - 4;
    if (btn.hasAttribute('data-scroll-prev')) btn.disabled = t.scrollLeft <= 4;
    else btn.disabled = t.scrollLeft >= max;
  }
  $$('[data-scroll-prev], [data-scroll-next]').forEach(function (btn) {
    var id = btn.getAttribute('data-scroll-prev') || btn.getAttribute('data-scroll-next');
    var t = document.getElementById(id);
    if (!t) return;
    btn.addEventListener('click', function () {
      var dir = btn.hasAttribute('data-scroll-prev') ? -1 : 1;
      var card = t.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + 20 : t.clientWidth * 0.8;
      var n = Math.max(1, Math.floor(t.clientWidth / step) - 0);
      t.scrollBy({ left: dir * step * Math.min(n, 2), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    t.addEventListener('scroll', function () { updateTrackBtn(btn); }, { passive: true });
    window.addEventListener('resize', function () { updateTrackBtn(btn); });
    updateTrackBtn(btn);
  });

  /* ---------------- Lightbox ---------------- */
  var lb = $('#lightbox');
  if (lb) {
    var lbImg = $('[data-lb-img]', lb), lbCap = $('[data-lb-cap]', lb);
    var items = [], idx = 0;
    var show = function (i) {
      idx = (i + items.length) % items.length;
      var a = items[idx];
      lbImg.src = a.getAttribute('href');
      var im = $('img', a);
      lbImg.alt = im ? im.alt : (a.getAttribute('data-cap') || '');
      lbCap.textContent = (a.getAttribute('data-cap') || '') + '  ·  ' + (idx + 1) + ' / ' + items.length;
      // preload next
      var nx = items[(idx + 1) % items.length];
      if (nx) { var p = new Image(); p.src = nx.getAttribute('href'); }
    };
    var openLb = function (gal, start) {
      items = $$('[data-lb]', gal).filter(function (a) { return !a.closest('.is-filtered'); });
      if (!items.length) return;
      show(start);
      openDialog(lb);
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-lb]');
      var st = e.target.closest('[data-lb-start]');
      if (a) {
        var gal = a.closest('[data-gallery]') || a.parentNode;
        e.preventDefault();
        openLb(gal, $$('[data-lb]', gal).indexOf(a));
      } else if (st) {
        e.preventDefault();
        openLb(st.closest('[data-gallery]'), 0);
      }
    });
    $('[data-lb-prev]', lb).addEventListener('click', function () { show(idx - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { show(idx + 1); });
    $('[data-lb-close]', lb).addEventListener('click', function () { closeDialog(lb); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lightbox__fig')) closeDialog(lb); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    var sx = null;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

  /* ---------------- Tabs (gallery) ---------------- */
  $$('[role="tablist"]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    function select(t) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = t.classList.contains('is-active') ? 0 : -1;
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return;
        e.preventDefault();
        var n = tabs[(j + tabs.length) % tabs.length];
        n.focus(); select(n);
      });
    });
  });

  /* ---------------- Servio booking widget (lazy) ---------------- */
  var servio = $('[data-servio]');
  if (servio && ZS.servio) {
    var loading = $('[data-servio-loading]', servio);
    var fallback = $('[data-servio-fallback]', servio);
    var container = $('#bookingPageContainer', servio);
    var failed = function () {
      if (servio.classList.contains('is-loaded')) return;
      if (loading) loading.hidden = true;
      if (fallback) fallback.hidden = false;
    };
    var loadServio = function () {
      var s = document.createElement('script');
      s.id = 'servioQRBookingScript';
      s.src = ZS.servio.script;
      s.setAttribute('companyKey', ZS.servio.key);
      s.setAttribute('isExport', 'true');
      var rooms = servio.getAttribute('data-rooms');
      if (rooms) s.setAttribute('rooms', rooms);
      s.async = true;
      s.onerror = failed;
      var mo = new MutationObserver(function () {
        if (container.children.length) { servio.classList.add('is-loaded'); if (loading) loading.hidden = true; mo.disconnect(); }
      });
      mo.observe(container, { childList: true, subtree: true });
      setTimeout(function () { if (!container.children.length) failed(); }, 15000);
      container.parentNode.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); loadServio(); }
      }, { rootMargin: '600px 0px' });
      io.observe(servio);
    } else loadServio();
  }

  /* ---------------- Video ---------------- */
  $$('[data-video-play]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('[data-video]');
      var v = document.createElement('video');
      v.src = btn.getAttribute('data-src');
      v.controls = true; v.autoplay = true; v.playsInline = true;
      v.setAttribute('playsinline', '');
      var poster = $('img', wrap);
      if (poster) v.poster = poster.currentSrc || poster.src;
      wrap.innerHTML = '';
      wrap.appendChild(v);
      v.play().catch(function () { /* user can press play */ });
      v.focus();
    });
  });
  var bgv = $('[data-bg-video]');
  if (bgv) {
    var conn = navigator.connection || {};
    var allow = window.matchMedia('(min-width: 900px)').matches && !reduceMotion && !conn.saveData;
    if (allow) {
      var src = $('source', bgv);
      src.src = src.getAttribute('data-src');
      bgv.load();
      bgv.addEventListener('playing', function () { bgv.classList.add('is-playing'); });
      var p = bgv.play();
      if (p && p.catch) p.catch(function () { /* autoplay blocked — keep the photo */ });
    }
  }

  /* ---------------- Map (click to load) ---------------- */
  $$('[data-map-load]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = b.getAttribute('data-src');
      f.title = 'Карта: як дістатися до готелю «Запорізька Січ»';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      b.replaceWith(f);
    });
  });

  /* ---------------- Rules TOC active section ---------------- */
  var toc = $$('.rules__toc a');
  if (toc.length && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        toc.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + x.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.rule').forEach(function (s) { tio.observe(s); });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    reveals.forEach(function (el) {
      var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
      el.style.transitionDelay = (Math.min(sib, 5) % 4) * 70 + 'ms';
    });
    var rio = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { x.target.classList.add('is-in'); rio.unobserve(x.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { rio.observe(el); });
  }
})();
