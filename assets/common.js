/* =========================================================
   かしわ HP モック 共通スクリプト
   3パターン共通。見た目は各パターンの style.css で変えています。
   ========================================================= */
(function () {
  const D = window.KASHIWA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const yen = (p) => (p == null ? '' : typeof p === 'number' ? p.toLocaleString() + '<small>円</small>' : esc(p));
  const ph = (label, cls = '') => `<div class="ph ${cls}"><span>写真｜${esc(label)}</span></div>`;

  /* ---------- メニュー（お料理／お飲み物／ランチ） ---------- */
  const TABS = [['food', 'お料理', 'FOOD'], ['drink', 'お飲み物', 'DRINK'], ['lunch', 'ランチ', 'LUNCH']];
  function menuHTML(menu) {
    const tabs = TABS.map((t, i) =>
      `<button type="button" role="tab" class="menu-tab${i ? '' : ' is-active'}" data-tab="${t[0]}"><small>${t[2]}</small><span>${t[1]}</span></button>`).join('');
    const bodies = TABS.map((t, i) =>
      `<div class="menu-body${i ? '' : ' is-active'}" data-body="${t[0]}">${(menu[t[0]] || []).map((c) =>
        `<section class="menu-cat"><h4>${esc(c.cat)}</h4>${c.note ? `<p class="menu-note">${esc(c.note)}</p>` : ''}<ul>${c.items.map(([n, p]) =>
          `<li><span class="mn">${esc(n)}</span><span class="dots"></span><span class="mp">${yen(p)}</span></li>`).join('')}</ul></section>`).join('')}</div>`).join('');
    return `<div class="menu-tabs" role="tablist">${tabs}</div>${bodies}<p class="menu-foot">※価格はすべて税込です。仕入れ状況により内容・価格が変わる場合があります。</p>`;
  }
  function mountMenu(el, menu) {
    if (!el) return;
    el.classList.add('menu-box');
    el.innerHTML = `<button type="button" class="menu-open" aria-expanded="false"><span class="mo-label">メニューはこちら</span><span class="mo-icon" aria-hidden="true"></span></button><div class="menu-panel"><div class="menu-panel-inner"><div class="menu-sheet">${menuHTML(menu)}</div></div></div>`;
    const btn = $('.menu-open', el);
    btn.addEventListener('click', () => {
      const open = !el.classList.contains('is-open');
      el.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open);
      $('.mo-label', btn).textContent = open ? 'メニューを閉じる' : 'メニューはこちら';
    });
    el.addEventListener('click', (e) => {
      const t = e.target.closest('.menu-tab');
      if (!t) return;
      $$('.menu-tab', el).forEach((b) => b.classList.toggle('is-active', b === t));
      $$('.menu-body', el).forEach((b) => b.classList.toggle('is-active', b.dataset.body === t.dataset.tab));
    });
  }

  /* ---------- 店舗カード ---------- */
  function storeCard(s) {
    return `<div class="store-card reveal">
      <a class="sc-photo" href="store.html#${s.id}">${ph(s.area + '店 外観', 'ph-43')}<span class="sc-go">店舗サイトへ</span></a>
      <div class="sc-body">
        <p class="sc-en">${s.en}</p>
        <h3 class="sc-name"><a href="store.html#${s.id}">${esc(s.name)}</a></h3>
        <dl class="sc-dl">
          <div><dt>住所</dt><dd>${esc(s.address)}</dd></div>
          <div><dt>アクセス</dt><dd>${esc(s.access)}</dd></div>
          <div><dt>営業時間</dt><dd>${s.hours.map(esc).join('<br>')}</dd></div>
          <div><dt>定休日</dt><dd>${esc(s.holiday)}</dd></div>
          <div><dt>TEL</dt><dd>${esc(s.tel)}</dd></div>
        </dl>
        <div class="sc-actions">
          ${rsvBanner(s, 'rsv-banner--card')}
          <a class="sc-site" href="store.html#${s.id}">${esc(s.url.replace('https://', '').replace(/\/$/, ''))} →</a>
        </div>
      </div></div>`;
  }

  /* ---------- ネット予約バナー（店舗ごとの食べログ予約へ） ---------- */
  function rsvBanner(s, mod = '') {
    return `<a class="rsv-banner ${mod}" href="${s.reserve}" target="_blank" rel="noopener">
      <span class="rb-badge">24時間<br>受付</span>
      <span class="rb-text"><span class="rb-main">ネット予約はこちら</span><span class="rb-sub">${esc(s.name)}｜食べログの予約ページへ移動します</span></span>
      <span class="rb-arrow" aria-hidden="true">→</span></a>`;
  }
  function mountStores(el, exclude) {
    if (!el) return;
    el.innerHTML = D.storeOrder.filter((id) => id !== exclude).map((id) => storeCard(D.stores[id])).join('');
  }

  /* ---------- 会社概要 ---------- */
  function mountCompany(el) {
    if (!el) return;
    el.innerHTML = D.company.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v).replace(/（要確認）/, '<em class="tbc">要確認</em>')}</dd></div>`).join('');
  }

  /* ---------- こだわり ---------- */
  function mountKodawari(el) {
    if (!el) return;
    el.innerHTML = D.kodawari.map((k, i) => `<article class="kd kd-${k.key} reveal">
      <div class="kd-photo">${ph(k.title, 'ph-45')}</div>
      <div class="kd-text">
        <p class="kd-no"><span>${k.no}</span>${String(i + 1).padStart(2, '0')}</p>
        <p class="kd-en">${k.en}</p>
        <h3 class="kd-title">${k.title}</h3>
        <p class="kd-lead">${k.lead}</p>
        <p class="kd-body">${k.text}</p>
      </div></article>`).join('');
  }

  /* ---------- 店舗ページ ---------- */
  function mountStorePage() {
    const id = location.hash.slice(1) || new URLSearchParams(location.search).get('s') || 'takadanobaba';
    window.addEventListener('hashchange', () => { if (D.stores[location.hash.slice(1)]) location.reload(); });
    const s = D.stores[id] || D.stores.takadanobaba;
    document.title = `${s.name}｜とり天・おでん・日本酒の居酒屋 かしわ（モック）`;

    $$('[data-s]').forEach((el) => { el.textContent = s[el.dataset.s]; });
    $$('[data-tel]').forEach((el) => { el.href = 'tel:' + s.tel.replace(/-/g, ''); });
    $$('[data-reserve]').forEach((el) => { el.href = s.reserve; });
    $$('[data-insta]').forEach((el) => { if (s.instagram) el.href = s.instagram; else el.remove(); });

    const topics = $('#topics');
    if (topics) topics.innerHTML = s.topics.map(([t, d], i) => `<article class="topic reveal">${ph('トピックス' + (i + 1), 'ph-43')}<h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('');

    const courses = $('#courses');
    if (courses) courses.innerHTML = s.courses.map((c) => `<article class="course reveal">
      <p class="cs-price">${c.price.toLocaleString()}<small>円（税込）</small></p>
      <h3>${esc(c.name)}</h3><p class="cs-meta">${esc(c.meta)}</p><p class="cs-items">${esc(c.items)}</p></article>`).join('');

    mountMenu($('#store-menu'), s.menu);

    const info = $('#info');
    if (info) {
      const rows = [
        ['店名', s.name], ['住所', s.address], ['アクセス', s.access], ['営業時間', s.hours.join('\n')],
        ['定休日', s.holiday], ['電話番号', s.tel], ['席数', s.seats], ['喫煙', s.smoking], ['お支払い', s.payment],
      ];
      info.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v).replace(/\n/g, '<br>').replace(/（要確認）|要確認/, '<em class="tbc">要確認</em>')}</dd></div>`).join('');
    }

    $$('.rsv-banner-slot').forEach((el) => { el.innerHTML = rsvBanner(s); });

    const space = $('#space-text');
    if (space) space.textContent = s.space;

    mountStores($('#sisters'), s.id);
    mountKodawari($('#kodawari'));

    // パターン内の他店舗ページ切替（モック確認用）
    const sw = $('#mock-switch');
    if (sw) sw.innerHTML = D.storeOrder.map((k) => `<a href="store.html#${k}" class="${k === s.id ? 'on' : ''}">${D.stores[k].area}</a>`).join('');
  }

  /* ---------- 共通UI ---------- */
  function initUI() {
    // ハンバーガー
    $$('.nav-toggle').forEach((b) => b.addEventListener('click', () => document.body.classList.toggle('nav-open')));
    $$('.gnav a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
    // スクロールでヘッダー変化
    const onScroll = () => document.body.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    // ふわっと表示
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 }) : null;
    $$('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
  }

  window.Kashiwa = {
    initCorporate() {
      mountKodawari($('#kodawari'));
      mountMenu($('#menu-box'), D.stores.takadanobaba.menu);
      mountStores($('#stores'));
      mountCompany($('#company'));
      initUI();
    },
    initStore() { mountStorePage(); initUI(); },
  };
})();
