(() => {
  'use strict';

  const STORAGE_KEY = 'nfc-card-site-v1';
  const MAX_LINKS = 5;

  const FIREBASE = (window.NFC_CONFIG && window.NFC_CONFIG.databaseURL && window.NFC_CONFIG.siteId
    && !window.NFC_CONFIG.databaseURL.includes('ВСТАВЬ'))
    ? {
        base: String(window.NFC_CONFIG.databaseURL).replace(/\/+$/, ''),
        site: encodeURIComponent(String(window.NFC_CONFIG.siteId)),
      }
    : null;

  const SOCIALS = {
    instagram: { name: 'Instagram', handle: 'https://instagram.com/', placeholder: 'https://instagram.com/... или @ник' },
    telegram: { name: 'Telegram', handle: 'https://t.me/', placeholder: 'https://t.me/... или @ник' },
    vk: { name: 'ВКонтакте', handle: 'https://vk.com/', placeholder: 'https://vk.com/... или @ник' },
    max: { name: 'MAX', handle: 'https://max.ru/', placeholder: 'https://max.ru/...' },
  };

  const ICONS = {
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6l2.55 5.17 5.7.83-4.12 4.02.97 5.68L12 16.62l-5.1 2.68.97-5.68L3.75 9.6l5.7-.83L12 3.6z"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.6 9.4a15 15 0 0 1 18.8 0"/><path d="M5.7 12.9a10.4 10.4 0 0 1 12.6 0"/><path d="M8.8 16.3a5.8 5.8 0 0 1 6.4 0"/><circle cx="12" cy="19.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h8"/><path d="M17 7h3"/><circle cx="14.5" cy="7" r="2.2"/><path d="M4 17h3"/><path d="M12 17h8"/><circle cx="9.5" cy="17" r="2.2"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.6"/><path d="M15.5 8.5V6.6A2.6 2.6 0 0 0 12.9 4H6.6A2.6 2.6 0 0 0 4 6.6v6.3a2.6 2.6 0 0 0 2.6 2.6h1.9"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11"/><path d="M17.5 6.5l-11 11"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3.2"/><circle cx="9" cy="10" r="1.6"/><path d="m5 18 4.8-4.8 3.4 3.4L16 13.8l3.2 3.2"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.4 13.6a4.2 4.2 0 0 0 5.9 0l2.6-2.6a4.2 4.2 0 0 0-5.9-5.9l-1.1 1.1"/><path d="M13.6 10.4a4.2 4.2 0 0 0-5.9 0l-2.6 2.6a4.2 4.2 0 0 0 5.9 5.9l1.1-1.1"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.2 3.4 11.1c-.8.3-.8 1.4.1 1.7l4.6 1.5 1.7 4.9c.3.8 1.3.9 1.8.2l2.2-3 4.2 3.1c.7.5 1.7.1 1.9-.8l3-12.4c.2-.9-.7-1.7-1.6-1.4z"/><path d="m8.1 14.3 9.4-7"/></svg>',
  };

  const BRAND_LOGOS = {
    '2gis': '<img class="brand-logo" src="assets/2gis.png" alt="2ГИС">',
    yandex: '<svg class="brand-logo" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'
      + '<rect width="64" height="64" rx="15" fill="#ffffff"/>'
      + '<path d="M32 9.5c-10.2 0-18.4 8.2-18.4 18.4 0 7.3 4.2 13.6 10.4 16.6L32 56l8-11.5c6.2-3 10.4-9.3 10.4-16.6C50.4 17.7 42.2 9.5 32 9.5z" fill="#FF4D1F"/>'
      + '<circle cx="32" cy="27.9" r="6.8" fill="#ffffff"/>'
      + '</svg>',
    max: '<img class="brand-logo" src="assets/max.png" alt="MAX">',
    telegram: '<img class="brand-logo" src="assets/telegram.png" alt="Telegram">',
  };

  const appEl = document.getElementById('app');
  const overlay = document.getElementById('overlay');
  const toastEl = document.getElementById('toast');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  let state = loadState();
  let overlayState = 'closed';
  let editor = null;
  let editorScrollTop = 0;
  let toastTimer = 0;

  /* ============================================================
     Утилиты
     ============================================================ */

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]));
  }

  function normalizeUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    if (/^(javascript|data|vbscript):/i.test(s)) return '';
    if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return s;
    return 'https://' + s.replace(/^\/+/, '');
  }

  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (err) {
      return '';
    }
  }

  function socialUrl(social) {
    const meta = SOCIALS[social.network];
    if (!meta) return '';
    let raw = String(social.url || '').trim();
    if (!raw) return '';
    if (raw.startsWith('@')) raw = meta.handle + raw.slice(1);
    return normalizeUrl(raw);
  }

  function socialGlyph(network) {
    if (BRAND_LOGOS[network]) return BRAND_LOGOS[network];
    if (ICONS[network]) return ICONS[network];
    if (network === 'vk') return '<span class="monogram">VK</span>';
    return '';
  }

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2300);
  }

  /* ============================================================
     Хранение (localStorage + Firebase)
     ============================================================ */

  function defaultState() {
    return {
      version: 1,
      configured: false,
      password: { salt: '', hash: '' },
      theme: 'system',
      style: 'minimal',
      content: {
        logo: '',
        text: '',
        subtitle: '',
        reviews: { enabled: true, twogis: '', yandex: '' },
        wifi: { enabled: true, ssid: '', password: '' },
        socials: [],
        links: [],
      },
    };
  }

  function parseStateObject(parsed) {
    const base = defaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    const content = parsed.content && typeof parsed.content === 'object' ? parsed.content : {};
    return {
      version: 1,
      configured: !!parsed.configured,
      password: {
        salt: String(parsed.password && parsed.password.salt || ''),
        hash: String(parsed.password && parsed.password.hash || ''),
      },
      theme: ['light', 'dark', 'system'].includes(parsed.theme) ? parsed.theme : 'system',
      style: ['minimal', 'glass', 'neon'].includes(parsed.style) ? parsed.style : 'minimal',
      content: {
        logo: typeof content.logo === 'string' ? content.logo : '',
        text: typeof content.text === 'string' ? content.text : '',
        subtitle: typeof content.subtitle === 'string' ? content.subtitle : '',
        reviews: {
          enabled: !(content.reviews && content.reviews.enabled === false),
          twogis: typeof (content.reviews && content.reviews.twogis) === 'string' ? content.reviews.twogis : '',
          yandex: typeof (content.reviews && content.reviews.yandex) === 'string' ? content.reviews.yandex : '',
        },
        wifi: {
          enabled: !(content.wifi && content.wifi.enabled === false),
          ssid: typeof (content.wifi && content.wifi.ssid) === 'string' ? content.wifi.ssid : '',
          password: typeof (content.wifi && content.wifi.password) === 'string' ? content.wifi.password : '',
        },
        socials: Array.isArray(content.socials)
          ? content.socials
              .filter((s) => s && SOCIALS[s.network])
              .map((s) => ({
                id: String(s.id || uid()),
                network: s.network,
                url: typeof s.url === 'string' ? s.url : '',
                image: typeof s.image === 'string' ? s.image : '',
              }))
          : [],
        links: Array.isArray(content.links)
          ? content.links.slice(0, MAX_LINKS).map((l) => ({
              id: String(l && l.id || uid()),
              title: typeof (l && l.title) === 'string' ? l.title : '',
              url: typeof (l && l.url) === 'string' ? l.url : '',
              image: typeof (l && l.image) === 'string' ? l.image : '',
            }))
          : [],
      },
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return parseStateObject(JSON.parse(raw));
    } catch (err) {
      return defaultState();
    }
  }

  function saveLocalCache() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) { /* кэш не критичен */ }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      toast('Не удалось сохранить: возможно, изображения слишком большие');
      return false;
    }
  }

  async function fetchRemoteState() {
    if (!FIREBASE) return null;
    try {
      const url = FIREBASE.base + '/sites/' + FIREBASE.site + '.json';
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data || typeof data !== 'object') return null;
      return parseStateObject(data);
    } catch (err) {
      console.warn('Firebase: не удалось загрузить данные:', err);
      return null;
    }
  }

  async function pushRemoteState(next) {
    if (!FIREBASE) return false;
    try {
      const url = FIREBASE.base + '/sites/' + FIREBASE.site + '.json';
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return true;
    } catch (err) {
      console.error('Firebase: не удалось сохранить:', err);
      return false;
    }
  }

  function normalizeContent(draft) {
    return {
      logo: draft.logo || '',
      text: String(draft.text || '').trim(),
      subtitle: String(draft.subtitle || '').trim(),
      reviews: {
        enabled: !!draft.reviews.enabled,
        twogis: String(draft.reviews.twogis || '').trim(),
        yandex: String(draft.reviews.yandex || '').trim(),
      },
      wifi: {
        enabled: !!draft.wifi.enabled,
        ssid: String(draft.wifi.ssid || '').trim(),
        password: String(draft.wifi.password || ''),
      },
      socials: (draft.socials || [])
        .filter((s) => SOCIALS[s.network])
        .map((s) => ({
          id: s.id || uid(),
          network: s.network,
          url: String(s.url || '').trim(),
          image: s.image || '',
        })),
      links: (draft.links || []).slice(0, MAX_LINKS).map((l) => ({
        id: l.id || uid(),
        title: String(l.title || '').trim(),
        url: String(l.url || '').trim(),
        image: l.image || '',
      })),
    };
  }

  /* ============================================================
     Пароль
     ============================================================ */

  function cyrb53(str, seed) {
    let h1 = 0xdeadbeef ^ seed;
    let h2 = 0x41c6ce57 ^ seed;
    for (let i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  async function hashPassword(password, salt) {
    const input = salt + ':' + password;
    if (globalThis.crypto && crypto.subtle) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
        return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
      } catch (err) { /* fallback ниже */ }
    }
    return cyrb53(input, 0x9e3779b9) + cyrb53(input.split('').reverse().join(''), 0x85ebca6b);
  }

  function randomSalt() {
    const bytes = new Uint8Array(16);
    if (globalThis.crypto && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  async function verifyPassword(password) {
    const { salt, hash } = state.password;
    if (!hash) return false;
    const candidate = await hashPassword(password, salt);
    return candidate === hash;
  }

  /* ============================================================
     Внешний вид
     ============================================================ */

  function applyAppearance() {
    const dark = state.theme === 'dark' || (state.theme === 'system' && systemDark.matches);
    const root = document.documentElement;
    root.dataset.color = dark ? 'dark' : 'light';
    root.dataset.style = state.style;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
      if (bg) meta.setAttribute('content', bg);
    }
  }

  function onSystemThemeChange() {
    if (state.theme === 'system') applyAppearance();
  }

  if (typeof systemDark.addEventListener === 'function') {
    systemDark.addEventListener('change', onSystemThemeChange);
  } else if (typeof systemDark.addListener === 'function') {
    systemDark.addListener(onSystemThemeChange);
  }

  /* ============================================================
     Страницы
     ============================================================ */

  function getRoute() {
    const hash = location.hash.replace(/^#\/?/, '').trim();
    return hash === 'reviews' || hash === 'wifi' ? hash : 'home';
  }

  function resetRoute() {
    try {
      history.replaceState(null, '', '#/');
    } catch (err) {
      location.hash = '#/';
    }
  }

  function reviewPlatforms() {
    const r = state.content.reviews;
    const list = [];
    const twogis = normalizeUrl(r.twogis);
    const yandex = normalizeUrl(r.yandex);
    if (twogis) list.push({ key: '2gis', name: '2ГИС', url: twogis });
    if (yandex) list.push({ key: 'yandex', name: 'Яндекс Карты', url: yandex });
    return list;
  }

  function settingsDot() {
    return `<footer class="page-foot">
      <button type="button" class="settings-dot" data-action="open-settings" aria-label="Настройки" title="Настройки">${ICONS.sliders}</button>
    </footer>`;
  }

  function rewriteDot() {
    if (!state.configured) return '';
    return `<footer class="page-foot page-foot-corner">
      <button type="button" class="settings-dot" data-action="request-edit" aria-label="Перезаписать сайт" title="Перезаписать сайт">${ICONS.sliders}</button>
    </footer>`;
  }

  function titleForHome() {
    const first = String(state.content.text || '').trim().split('\n')[0].trim()
      || String(state.content.subtitle || '').trim();
    return first ? first.slice(0, 60) : 'NFC-карта';
  }

  function viewEmpty() {
    return `<main class="page empty-page">
      <div class="empty-hero">
        <div class="empty-logo" aria-hidden="true">${ICONS.plus}</div>
        <h1 class="empty-title">Сайт пока не заполнен</h1>
        <p class="empty-text">Добавьте логотип, текст, ссылки и кнопки — это займёт пару минут.</p>
        <button type="button" class="btn btn-primary btn-lg" data-action="start-setup">Заполнить сайт</button>
      </div>
      ${settingsDot()}
    </main>`;
  }

  function viewHome() {
    const c = state.content;
    const parts = [];

    const platforms = c.reviews.enabled ? reviewPlatforms() : [];
    if (platforms.length === 2) {
      parts.push(`<button type="button" class="action-row primary" data-action="go-reviews">
        <span class="row-tile row-tile-plain">${ICONS.star}</span>
        <span class="row-label">Оставить отзыв</span>
        <span class="row-arrow">${ICONS.arrowRight}</span>
      </button>`);
    } else if (platforms.length === 1) {
      parts.push(`<a class="action-row primary" href="${esc(platforms[0].url)}" target="_blank" rel="noopener">
        <span class="row-tile row-tile-plain">${ICONS.star}</span>
        <span class="row-label">Оставить отзыв</span>
        <span class="row-arrow">${ICONS.arrowRight}</span>
      </a>`);
    }

    if (c.wifi.enabled && c.wifi.ssid.trim()) {
      parts.push(`<button type="button" class="action-row surface" data-action="go-wifi">
        <span class="row-tile">${ICONS.wifi}</span>
        <span class="row-label">Wi-Fi</span>
        <span class="row-arrow">${ICONS.arrowRight}</span>
      </button>`);
    }

    c.socials.forEach((s) => {
      const url = socialUrl(s);
      const meta = SOCIALS[s.network];
      if (!url || !meta) return;
      const tile = s.image ? `<img src="${esc(s.image)}" alt="">` : socialGlyph(s.network);
      parts.push(`<a class="action-row surface" href="${esc(url)}" target="_blank" rel="noopener">
        <span class="row-tile tile-${esc(s.network)}">${tile}</span>
        <span class="row-label">${esc(meta.name)}</span>
        <span class="row-arrow">${ICONS.arrowRight}</span>
      </a>`);
    });

    c.links.forEach((l) => {
      const url = normalizeUrl(l.url);
      if (!url) return;
      const host = hostOf(url);
      const title = String(l.title || '').trim() || host || 'Ссылка';
      const thumb = l.image
        ? `<span class="link-thumb"><img src="${esc(l.image)}" alt=""></span>`
        : '';
      parts.push(`<a class="link-card surface${l.image ? '' : ' no-thumb'}" href="${esc(url)}" target="_blank" rel="noopener">
        ${thumb}
        <span class="link-info">
          <span class="link-title">${esc(title)}</span>
          ${host ? `<span class="link-host">${esc(host)}</span>` : ''}
        </span>
        <span class="link-go">Перейти</span>
      </a>`);
    });

    const titleText = String(c.text || '').trim();
    const subtitleText = String(c.subtitle || '').trim();
    const hasHero = !!(c.logo || titleText || subtitleText);
    const hero = hasHero
      ? `<header class="hero${c.logo ? '' : ' no-logo'}">
          ${c.logo ? `<img class="logo" src="${esc(c.logo)}" alt="Логотип">` : ''}
          ${titleText ? `<h1 class="brand-text">${esc(titleText)}</h1>` : ''}
          ${subtitleText ? `<p class="brand-subtitle">${esc(subtitleText)}</p>` : ''}
        </header>`
      : '';

    const body = parts.length
      ? `<div class="actions">${parts.join('')}</div>`
      : `<p class="hint center">Здесь пока ничего нет. Настройки — внизу страницы.</p>`;

    return `<main class="page home-page">${hero}${body}${rewriteDot()}${settingsDot()}</main>`;
  }

  function viewReviews(platforms) {
    const rows = platforms.map((p) => `<a class="action-row surface" href="${esc(p.url)}" target="_blank" rel="noopener">
      <span class="row-tile tile-${p.key}">${BRAND_LOGOS[p.key] || ''}</span>
      <span class="row-label">${esc(p.name)}</span>
      <span class="row-arrow">${ICONS.arrowRight}</span>
    </a>`).join('');

    return `<main class="page sub-page">
      <header class="sub-head">
        <button type="button" class="icon-btn surface" data-action="go-home" aria-label="Назад">${ICONS.arrowLeft}</button>
        <h1>Оставить отзыв</h1>
      </header>
      <p class="sub-lead">Выберите удобную площадку</p>
      <div class="actions">${rows}</div>
      ${settingsDot()}
    </main>`;
  }

  function viewWifi() {
    const w = state.content.wifi;
    const pass = String(w.password || '');
    const payload = wifiPayload();

    return `<main class="page sub-page">
      <header class="sub-head">
        <button type="button" class="icon-btn surface" data-action="go-home" aria-label="Назад">${ICONS.arrowLeft}</button>
        <h1>Wi-Fi</h1>
      </header>
      <div class="wifi-card surface">
        <div class="wifi-row">
          <span class="wifi-label">Сеть</span>
          <div class="wifi-value-row">
            <span class="wifi-value">${esc(w.ssid)}</span>
            <button type="button" class="copy-btn" data-action="copy" data-copy="${esc(w.ssid)}" aria-label="Скопировать название сети">${ICONS.copy}</button>
          </div>
        </div>
        <div class="wifi-row">
          <span class="wifi-label">Пароль</span>
          <div class="wifi-value-row">
            <span class="wifi-value">${pass ? esc(pass) : 'Без пароля'}</span>
            ${pass ? `<button type="button" class="copy-btn" data-action="copy" data-copy="${esc(pass)}" aria-label="Скопировать пароль">${ICONS.copy}</button>` : ''}
          </div>
        </div>
        <div class="wifi-row">
          <span class="wifi-label">Строка подключения</span>
          <div class="wifi-value-row">
            <span class="wifi-value wifi-link">${esc(payload)}</span>
            <button type="button" class="copy-btn" data-action="copy" data-copy="${esc(payload)}" aria-label="Скопировать строку подключения">${ICONS.copy}</button>
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-lg btn-block wifi-connect" data-action="wifi-connect">Подключиться к Wi-Fi</button>
      <p class="hint center">Нажмём кнопку — попробуем передать данные сети устройству. Если оно не умеет подключаться по ссылке, покажем название сети и пароль для входа вручную.</p>
      ${settingsDot()}
    </main>`;
  }

  /* ---------- Строка подключения к Wi-Fi ---------- */

  function escapeWifiField(value) {
    return String(value).replace(/([\\;,:"])/g, '\\$1');
  }

  function wifiPayload() {
    const w = state.content.wifi;
    const ssid = String(w.ssid || '').trim();
    const pass = String(w.password || '');
    const type = pass ? 'WPA' : 'nopass';
    let payload = 'WIFI:T:' + type + ';S:' + escapeWifiField(ssid) + ';';
    if (pass) payload += 'P:' + escapeWifiField(pass) + ';';
    payload += ';';
    return payload;
  }

  async function openWifiConnect() {
    const w = state.content.wifi;
    const pass = String(w.password || '');
    const payload = wifiPayload();

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Wi-Fi: ' + w.ssid, text: payload });
      } catch (err) { /* отменили или недоступно */ }
    }

    const passRow = pass
      ? `<div class="wifi-row">
          <span class="wifi-label">Пароль</span>
          <div class="wifi-value-row">
            <span class="wifi-value">${esc(pass)}</span>
            <button type="button" class="copy-btn" data-action="copy" data-copy="${esc(pass)}" aria-label="Скопировать пароль">${ICONS.copy}</button>
          </div>
        </div>`
      : `<div class="wifi-row">
          <span class="wifi-label">Пароль</span>
          <div class="wifi-value-row"><span class="wifi-value">Без пароля</span></div>
        </div>`;

    overlayState = 'wifi';
    overlay.hidden = false;
    overlay.className = 'overlay overlay-center';
    overlay.dataset.dismissible = 'true';
    overlay.innerHTML = `<div class="modal-card wifi-modal" role="dialog" aria-modal="true" aria-labelledby="wifi-connect-title">
      <h3 id="wifi-connect-title">Подключение к Wi-Fi</h3>
      <p class="modal-text">Автоматически подключиться из браузера нельзя: операционные системы не принимают данные Wi-Fi как ссылку. Подключитесь вручную — откройте настройки Wi-Fi, выберите сеть и введите пароль.</p>
      <div class="wifi-card surface">
        <div class="wifi-row">
          <span class="wifi-label">Сеть</span>
          <div class="wifi-value-row">
            <span class="wifi-value">${esc(w.ssid)}</span>
            <button type="button" class="copy-btn" data-action="copy" data-copy="${esc(w.ssid)}" aria-label="Скопировать название сети">${ICONS.copy}</button>
          </div>
        </div>
        ${passRow}
      </div>
      <p class="wifi-payload-label">Строка подключения</p>
      <div class="wifi-value-row">
        <span class="wifi-value wifi-link">${esc(payload)}</span>
        <button type="button" class="copy-btn" data-action="copy" data-copy="${esc(payload)}" aria-label="Скопировать строку подключения">${ICONS.copy}</button>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" data-action="dismiss-overlay">Готово</button>
      </div>
    </div>`;
    document.body.classList.add('modal-open');
  }

  function render() {
    applyAppearance();
    const route = getRoute();

    if (!state.configured) {
      document.title = 'NFC-карта — настройка';
      appEl.innerHTML = viewEmpty();
      return;
    }

    if (route === 'reviews') {
      const platforms = state.content.reviews.enabled ? reviewPlatforms() : [];
      if (platforms.length) {
        document.title = 'Оставить отзыв';
        appEl.innerHTML = viewReviews(platforms);
        return;
      }
      resetRoute();
    } else if (route === 'wifi') {
      const w = state.content.wifi;
      if (w.enabled && w.ssid.trim()) {
        document.title = 'Wi-Fi';
        appEl.innerHTML = viewWifi();
        return;
      }
      resetRoute();
    }

    document.title = titleForHome();
    appEl.innerHTML = viewHome();
  }

  /* ============================================================
     Оверлеи
     ============================================================ */

  function showOverlay(kind, html, dismissible) {
    overlayState = kind;
    overlay.hidden = false;
    overlay.className = kind === 'editor' ? 'overlay' : 'overlay overlay-center';
    overlay.dataset.dismissible = dismissible ? 'true' : 'false';
    overlay.innerHTML = html;
    document.body.classList.add('modal-open');
  }

  function closeOverlay() {
    overlayState = 'closed';
    editor = null;
    editorScrollTop = 0;
    overlay.hidden = true;
    overlay.innerHTML = '';
    overlay.dataset.dismissible = 'false';
    overlay.className = 'overlay';
    document.body.classList.remove('modal-open');
  }

  function dismissOverlay() {
    if (overlayState === 'add') {
      renderEditor({ keepScroll: true });
    } else {
      closeOverlay();
    }
  }

  /* ---------- Настройки ---------- */

  function openSettings() {
    if (state.configured) openPasswordPrompt();
    else openEditor(true);
  }

  /* ---------- Запрос пароля ---------- */

  function openPasswordPrompt() {
    if (!state.configured) return;

    overlayState = 'password';
    overlay.hidden = false;
    overlay.className = 'overlay overlay-center';
    overlay.dataset.dismissible = 'true';
    overlay.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="pw-title">
      <h3 id="pw-title">Перезапись сайта</h3>
      <p class="modal-text">Введите пароль, чтобы изменить содержимое сайта.</p>
      <form id="pw-form" novalidate>
        <label class="field"><span>Пароль</span>
          <input class="input" type="password" id="pw-input" autocomplete="current-password">
        </label>
        <p class="form-error" id="pw-error" hidden>Неверный пароль</p>
        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" data-action="dismiss-overlay">Отмена</button>
          <button type="submit" class="btn btn-primary">Продолжить</button>
        </div>
      </form>
    </div>`;
    document.body.classList.add('modal-open');

    const form = overlay.querySelector('#pw-form');
    const input = overlay.querySelector('#pw-input');
    const error = overlay.querySelector('#pw-error');
    input.focus();

    input.addEventListener('input', () => { error.hidden = true; });

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const value = input.value;
      if (!value) { input.focus(); return; }
      error.hidden = true;
      const ok = await verifyPassword(value);
      if (!ok) {
        error.hidden = false;
        input.select();
        return;
      }
      openEditor(false);
    });
  }

  /* ============================================================
     Конструктор
     ============================================================ */

  function openEditor(firstSetup) {
    editor = {
      firstSetup: !!firstSetup,
      draft: JSON.parse(JSON.stringify(state.content)),
      style: state.style,
      theme: state.theme,
      pw1: '',
      pw2: '',
    };
    editorScrollTop = 0;
    renderEditor();
  }

  function renderEditor(opts = {}) {
    if (!editor) return;
    const prevBody = overlay.querySelector('.sheet-body');
    if (prevBody) editorScrollTop = prevBody.scrollTop;
    const restore = opts.keepScroll ? editorScrollTop : 0;
    const e = editor;
    const title = e.firstSetup ? 'Настройка сайта' : 'Перезапись сайта';

    showOverlay('editor', `<div class="sheet" role="dialog" aria-modal="true" aria-label="${title}">
      <header class="sheet-head">
        <button type="button" class="icon-btn" data-action="close-editor" aria-label="Закрыть">${ICONS.arrowLeft}</button>
        <h2>${title}</h2>
        <span class="head-spacer" aria-hidden="true"></span>
      </header>
      <div class="sheet-body">
        ${editorLogoSection(e)}
        ${editorTextSection(e)}
        ${editorReviewsSection(e)}
        ${editorWifiSection(e)}
        ${editorLinksSection(e)}
        ${editorStyleSection(e)}
        ${editorThemeSection(e)}
        ${editorPasswordSection(e)}
      </div>
      <footer class="sheet-foot">
        <button type="button" class="btn btn-secondary" data-action="close-editor">Отмена</button>
        <button type="button" class="btn btn-primary" data-action="save-editor">Сохранить</button>
      </footer>
    </div>`, false);

    const body = overlay.querySelector('.sheet-body');
    if (body) body.scrollTop = restore;
  }

  function editorLogoSection(e) {
    const logo = e.draft.logo;
    return `<section class="f-section">
      <h3>Логотип</h3>
      <p class="f-hint">Фото в самом верху сайта. Лучше квадратное.</p>
      <div class="upload-row">
        <div class="upload-thumb upload-thumb-lg">${logo ? `<img src="${esc(logo)}" alt="">` : ICONS.image}</div>
        <div class="upload-controls">
          <label class="btn btn-secondary btn-sm">${logo ? 'Заменить' : 'Загрузить фото'}<input type="file" accept="image/*" data-file="logo" hidden></label>
          ${logo ? '<button type="button" class="btn btn-ghost btn-sm" data-action="remove-logo">Удалить</button>' : ''}
        </div>
      </div>
    </section>`;
  }

  function editorTextSection(e) {
    return `<section class="f-section">
      <h3>Заголовок и описание</h3>
      <p class="f-hint">Заголовок — название заведения, показывается под логотипом. Описание — короткая подпись сразу под заголовком.</p>
      <label class="field"><span>Заголовок (название)</span>
        <textarea class="input" rows="3" maxlength="300" data-bind="content.text" placeholder="Например: Кофейня «Утро»&#10;Нажмите, чтобы оставить отзыв">${esc(e.draft.text)}</textarea>
      </label>
      <label class="field"><span>Краткое описание</span>
        <input class="input" type="text" maxlength="160" autocomplete="off" data-bind="content.subtitle" value="${esc(e.draft.subtitle)}" placeholder="Например: Кофейня у метро · работаем с 8:00">
      </label>
    </section>`;
  }

  function editorReviewsSection(e) {
    const r = e.draft.reviews;
    return `<section class="f-section">
      <div class="sec-head">
        <h3>Отзывы</h3>
        <label class="switch" title="Показывать кнопку «Оставить отзыв»">
          <input type="checkbox" data-bind="content.reviews.enabled" ${r.enabled ? 'checked' : ''} aria-label="Показывать отзывы">
          <span></span>
        </label>
      </div>
      <p class="f-hint">Кнопка «Оставить отзыв» появится, если заполнена хотя бы одна ссылка. Если заполнены обе — откроется страница выбора площадки.</p>
      <label class="field"><span>Ссылка на отзывы в 2ГИС</span>
        <input class="input" type="url" inputmode="url" autocomplete="off" data-bind="content.reviews.twogis" value="${esc(r.twogis)}" placeholder="https://2gis.ru/...">
      </label>
      <label class="field"><span>Ссылка на отзывы в Яндекс Картах</span>
        <input class="input" type="url" inputmode="url" autocomplete="off" data-bind="content.reviews.yandex" value="${esc(r.yandex)}" placeholder="https://yandex.ru/maps/...">
      </label>
    </section>`;
  }

  function editorWifiSection(e) {
    const w = e.draft.wifi;
    return `<section class="f-section">
      <div class="sec-head">
        <h3>Wi-Fi</h3>
        <label class="switch" title="Показывать кнопку Wi-Fi">
          <input type="checkbox" data-bind="content.wifi.enabled" ${w.enabled ? 'checked' : ''} aria-label="Показывать Wi-Fi">
          <span></span>
        </label>
      </div>
      <p class="f-hint">Кнопка Wi-Fi появится, если указано название сети. Из этих двух полей автоматически собирается строка подключения — её можно скопировать или показать гостю.</p>
      <label class="field"><span>Название сети (SSID)</span>
        <input class="input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-bind="content.wifi.ssid" value="${esc(w.ssid)}" placeholder="Например: Coffee_Guest">
      </label>
      <label class="field"><span>Пароль Wi-Fi</span>
        <input class="input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-bind="content.wifi.password" value="${esc(w.password)}" placeholder="Пароль от Wi-Fi">
      </label>
    </section>`;
  }

  function editorLinksSection(e) {
    const socials = e.draft.socials.map(socialEditorCard).join('');
    const links = e.draft.links.map((l, i) => linkEditorCard(l, i)).join('');
    const hasAny = !!(socials || links);
    const linksFull = e.draft.links.length >= MAX_LINKS;
    const socialsFull = Object.keys(SOCIALS).every((key) => e.draft.socials.some((s) => s.network === key));
    const addDisabled = linksFull && socialsFull;

    return `<section class="f-section">
      <div class="sec-head"><h3>Кнопки и ссылки</h3></div>
      <p class="f-hint">Соцсети и произвольные ссылки. Всё лишнее можно удалить, а нужное — добавить.</p>
      ${socials}${links}
      ${!hasAny ? '<p class="f-empty">Пока ничего не добавлено.</p>' : ''}
      <button type="button" class="btn btn-dashed" data-action="open-add" ${addDisabled ? 'disabled' : ''}>${ICONS.plus} Добавить</button>
      ${addDisabled ? '<p class="f-hint">Добавлены все соцсети и 5 ссылок — это максимум.</p>' : ''}
    </section>`;
  }

  function socialEditorCard(s) {
    const meta = SOCIALS[s.network];
    if (!meta) return '';
    return `<div class="item-card">
      <div class="item-head">
        <span class="item-tile tile-${esc(s.network)}">${socialGlyph(s.network)}</span>
        <strong>${esc(meta.name)}</strong>
        <button type="button" class="icon-btn icon-btn-sm" data-action="remove-social" data-id="${esc(s.id)}" aria-label="Удалить ${esc(meta.name)}">${ICONS.x}</button>
      </div>
      <label class="field"><span>Ссылка или @ник</span>
        <input class="input" type="text" inputmode="url" autocomplete="off" spellcheck="false" data-bind="social.url" data-id="${esc(s.id)}" value="${esc(s.url)}" placeholder="${esc(meta.placeholder)}">
      </label>
      <div class="upload-row">
        <div class="upload-thumb upload-thumb-sm">${s.image ? `<img src="${esc(s.image)}" alt="">` : ICONS.image}</div>
        <div class="upload-controls">
          <label class="btn btn-secondary btn-sm">${s.image ? 'Заменить картинку' : 'Картинка'}<input type="file" accept="image/*" data-file="social" data-id="${esc(s.id)}" hidden></label>
          ${s.image ? `<button type="button" class="btn btn-ghost btn-sm" data-action="remove-image" data-kind="social" data-id="${esc(s.id)}">Убрать</button>` : ''}
        </div>
      </div>
    </div>`;
  }

  function linkEditorCard(l, index) {
    return `<div class="item-card">
      <div class="item-head">
        <span class="item-tile item-tile-plain">${ICONS.link}</span>
        <strong>Ссылка ${index + 1}</strong>
        <button type="button" class="icon-btn icon-btn-sm" data-action="remove-link" data-id="${esc(l.id)}" aria-label="Удалить ссылку ${index + 1}">${ICONS.x}</button>
      </div>
      <label class="field"><span>Название</span>
        <input class="input" type="text" maxlength="80" autocomplete="off" data-bind="link.title" data-id="${esc(l.id)}" value="${esc(l.title)}" placeholder="Например: Меню">
      </label>
      <label class="field"><span>Ссылка</span>
        <input class="input" type="text" inputmode="url" autocomplete="off" spellcheck="false" data-bind="link.url" data-id="${esc(l.id)}" value="${esc(l.url)}" placeholder="https://...">
      </label>
      <div class="upload-row">
        <div class="upload-thumb upload-thumb-sm">${l.image ? `<img src="${esc(l.image)}" alt="">` : ICONS.image}</div>
        <div class="upload-controls">
          <label class="btn btn-secondary btn-sm">${l.image ? 'Заменить картинку' : 'Картинка'}<input type="file" accept="image/*" data-file="link" data-id="${esc(l.id)}" hidden></label>
          ${l.image ? `<button type="button" class="btn btn-ghost btn-sm" data-action="remove-image" data-kind="link" data-id="${esc(l.id)}">Убрать</button>` : ''}
        </div>
      </div>
    </div>`;
  }

  function editorStyleSection(e) {
    const styles = [['minimal', 'Минимал'], ['glass', 'Жидкое стекло'], ['neon', 'Неон']];
    return `<section class="f-section">
      <h3>Дизайн</h3>
      <p class="f-hint">Оформление сайта. Посетитель не может его изменить — только вы при перезаписи.</p>
      <div class="design-grid" role="group" aria-label="Дизайн">
        ${styles.map(([value, label]) => `<button type="button" class="design-option ${e.style === value ? 'active' : ''}" data-action="set-style" data-value="${value}" aria-pressed="${e.style === value}">
          <span class="design-preview preview-${value}" aria-hidden="true"></span>
          <span class="design-name">${label}</span>
        </button>`).join('')}
      </div>
    </section>`;
  }

  function editorThemeSection(e) {
    const themes = [['light', 'Светлая'], ['dark', 'Тёмная'], ['system', 'Системная']];
    return `<section class="f-section">
      <h3>Тема</h3>
      <p class="f-hint">Светлая, тёмная или как на телефоне гостя. Тоже только для настройщика.</p>
      <div class="segmented" role="group" aria-label="Тема">
        ${themes.map(([value, label]) => `<button type="button" class="${e.theme === value ? 'active' : ''}" data-action="set-theme" data-value="${value}" aria-pressed="${e.theme === value}">${label}</button>`).join('')}
      </div>
    </section>`;
  }

  function editorPasswordSection(e) {
    if (e.firstSetup) {
      return `<section class="f-section">
        <h3>Пароль для перезаписи</h3>
        <p class="f-hint">Он понадобится, чтобы изменить сайт позже. Запомните его — восстановить пароль нельзя.</p>
        <label class="field"><span>Пароль</span>
          <input class="input" type="password" data-pw="pw1" value="${esc(e.pw1)}" autocomplete="new-password" placeholder="Минимум 4 символа">
        </label>
        <label class="field"><span>Повторите пароль</span>
          <input class="input" type="password" data-pw="pw2" value="${esc(e.pw2)}" autocomplete="new-password">
        </label>
      </section>`;
    }
    return `<section class="f-section">
      <h3>Новый пароль</h3>
      <p class="f-hint">Необязательно. Оставьте поля пустыми, чтобы сохранить текущий пароль.</p>
      <label class="field"><span>Новый пароль</span>
        <input class="input" type="password" data-pw="pw1" value="${esc(e.pw1)}" autocomplete="new-password">
      </label>
      <label class="field"><span>Повторите новый пароль</span>
        <input class="input" type="password" data-pw="pw2" value="${esc(e.pw2)}" autocomplete="new-password">
      </label>
    </section>`;
  }

  function focusPw(name) {
    const el = overlay.querySelector(`[data-pw="${name}"]`);
    if (el) {
      el.focus();
      if (typeof el.select === 'function') el.select();
    }
  }

  async function saveEditor() {
    if (!editor) return;
    const e = editor;
    const pw1 = e.pw1.trim();
    const pw2 = e.pw2.trim();

    if (e.firstSetup) {
      if (pw1.length < 4) { toast('Пароль должен быть не короче 4 символов'); focusPw('pw1'); return; }
      if (pw1 !== pw2) { toast('Пароли не совпадают'); focusPw('pw2'); return; }
    } else if (pw1 || pw2) {
      if (pw1.length < 4) { toast('Новый пароль должен быть не короче 4 символов'); focusPw('pw1'); return; }
      if (pw1 !== pw2) { toast('Пароли не совпадают'); focusPw('pw2'); return; }
    }

    const snapshot = JSON.stringify(state);
    state.content = normalizeContent(e.draft);
    state.configured = true;
    state.style = e.style;
    state.theme = e.theme;
    if (pw1) {
      const salt = randomSalt();
      state.password = { salt, hash: await hashPassword(pw1, salt) };
    }

    if (FIREBASE) {
      const ok = await pushRemoteState(state);
      if (!ok) {
        state = JSON.parse(snapshot);
        toast('Не удалось сохранить на сервер. Проверьте интернет и адрес Firebase');
        return;
      }
      saveLocalCache();
    } else if (!saveState()) {
      state = JSON.parse(snapshot);
      return;
    }

    closeOverlay();
    resetRoute();
    render();
    toast('Сайт сохранён');
  }

  /* ---------- Меню «Добавить» ---------- */

  function openAddMenu() {
    if (!editor) return;
    const e = editor;
    const body = overlay.querySelector('.sheet-body');
    if (body) editorScrollTop = body.scrollTop;

    const socialOptions = Object.entries(SOCIALS).map(([key, meta]) => {
      const exists = e.draft.socials.some((s) => s.network === key);
      return `<button type="button" class="add-option" data-action="add-social" data-network="${key}" ${exists ? 'disabled' : ''}>
        <span class="row-tile tile-${key}">${socialGlyph(key)}</span>
        <span class="add-option-label">${meta.name}</span>
        <span class="add-option-note">${exists ? 'Уже добавлено' : ''}</span>
      </button>`;
    }).join('');

    const linksFull = e.draft.links.length >= MAX_LINKS;

    showOverlay('add', `<div class="modal-card" role="dialog" aria-modal="true" aria-label="Добавить">
      <h3>Что добавить?</h3>
      <div class="add-list">
        ${socialOptions}
        <button type="button" class="add-option" data-action="add-link" ${linksFull ? 'disabled' : ''}>
          <span class="row-tile">${ICONS.link}</span>
          <span class="add-option-label">Ссылка</span>
          <span class="add-option-note">${linksFull ? 'Максимум 5' : `${e.draft.links.length}/5`}</span>
        </button>
      </div>
      <button type="button" class="btn btn-ghost btn-block" data-action="dismiss-overlay">Отмена</button>
    </div>`, true);
  }

  function addSocial(network) {
    if (!editor || !SOCIALS[network]) return;
    if (editor.draft.socials.some((s) => s.network === network)) return;
    editor.draft.socials.push({ id: uid(), network, url: '', image: '' });
    renderEditor({ keepScroll: true });
  }

  function addLink() {
    if (!editor || editor.draft.links.length >= MAX_LINKS) return;
    editor.draft.links.push({ id: uid(), title: '', url: '', image: '' });
    renderEditor({ keepScroll: true });
  }

  function removeSocial(id) {
    if (!editor) return;
    editor.draft.socials = editor.draft.socials.filter((s) => s.id !== id);
    renderEditor({ keepScroll: true });
  }

  function removeLink(id) {
    if (!editor) return;
    editor.draft.links = editor.draft.links.filter((l) => l.id !== id);
    renderEditor({ keepScroll: true });
  }

  function removeImage(kind, id) {
    if (!editor) return;
    if (kind === 'social') {
      const item = editor.draft.socials.find((s) => s.id === id);
      if (item) item.image = '';
    } else if (kind === 'link') {
      const item = editor.draft.links.find((l) => l.id === id);
      if (item) item.image = '';
    }
    renderEditor({ keepScroll: true });
  }

  /* ---------- Изображения ---------- */

  function fileToDataUrl(file, maxSide) {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        try {
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          let out = '';
          try { out = canvas.toDataURL('image/webp', 0.86); } catch (err) { out = ''; }
          if (!out || !out.startsWith('data:image/webp')) out = canvas.toDataURL('image/jpeg', 0.86);
          resolve(out);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('bad image'));
      };
      img.src = objectUrl;
    });
  }

  /* ============================================================
     Копирование
     ============================================================ */

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) throw new Error('copy failed');
  }

  async function copyText(text, btn) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
      toast('Скопировано');
      if (btn) {
        btn.classList.add('copied');
        btn.innerHTML = ICONS.check;
        window.setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = ICONS.copy;
        }, 1500);
      }
    } catch (err) {
      toast('Не удалось скопировать');
    }
  }

  /* ============================================================
     События
     ============================================================ */

  function navigate(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    switch (action) {
      case 'start-setup': openEditor(true); break;
      case 'open-settings': openSettings(); break;
      case 'dismiss-overlay': dismissOverlay(); break;
      case 'close-editor': closeOverlay(); break;

      case 'set-theme':
        if (editor) {
          editor.theme = el.dataset.value;
          renderEditor({ keepScroll: true });
        }
        break;

      case 'set-style':
        if (editor) {
          editor.style = el.dataset.value;
          renderEditor({ keepScroll: true });
        }
        break;

      case 'request-edit': openPasswordPrompt(); break;
      case 'open-add': openAddMenu(); break;
      case 'add-social': addSocial(el.dataset.network); break;
      case 'add-link': addLink(); break;
      case 'remove-social': removeSocial(el.dataset.id); break;
      case 'remove-link': removeLink(el.dataset.id); break;
      case 'remove-image': removeImage(el.dataset.kind, el.dataset.id); break;

      case 'remove-logo':
        if (editor) {
          editor.draft.logo = '';
          renderEditor({ keepScroll: true });
        }
        break;

      case 'save-editor': saveEditor(); break;
      case 'go-home': navigate('#/'); break;
      case 'go-reviews': navigate('#/reviews'); break;
      case 'go-wifi': navigate('#/wifi'); break;
      case 'copy': copyText(el.dataset.copy || '', el); break;
      case 'wifi-connect': openWifiConnect(); break;
      default: break;
    }
  });

  document.addEventListener('input', (ev) => {
    const el = ev.target;
    if (!(el instanceof HTMLElement)) return;

    if (el.dataset.pw) {
      if (editor) editor[el.dataset.pw] = el.value;
      return;
    }

    const bind = el.dataset.bind;
    if (!bind || !editor) return;
    const value = el instanceof HTMLInputElement && el.type === 'checkbox' ? el.checked : el.value;

    switch (bind) {
      case 'content.text': editor.draft.text = value; break;
      case 'content.subtitle': editor.draft.subtitle = value; break;
      case 'content.reviews.enabled': editor.draft.reviews.enabled = value; break;
      case 'content.reviews.twogis': editor.draft.reviews.twogis = value; break;
      case 'content.reviews.yandex': editor.draft.reviews.yandex = value; break;
      case 'content.wifi.enabled': editor.draft.wifi.enabled = value; break;
      case 'content.wifi.ssid': editor.draft.wifi.ssid = value; break;
      case 'content.wifi.password': editor.draft.wifi.password = value; break;
      case 'social.url': {
        const item = editor.draft.socials.find((s) => s.id === el.dataset.id);
        if (item) item.url = value;
        break;
      }
      case 'link.title': {
        const item = editor.draft.links.find((l) => l.id === el.dataset.id);
        if (item) item.title = value;
        break;
      }
      case 'link.url': {
        const item = editor.draft.links.find((l) => l.id === el.dataset.id);
        if (item) item.url = value;
        break;
      }
      default: break;
    }
  });

  document.addEventListener('change', async (ev) => {
    const el = ev.target;
    if (!(el instanceof HTMLInputElement) || el.type !== 'file' || !el.dataset.file) return;
    const file = el.files && el.files[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
      toast('Выберите изображение');
      return;
    }
    const kind = el.dataset.file;
    const id = el.dataset.id;
    try {
      const dataUrl = await fileToDataUrl(file, kind === 'logo' ? 512 : 320);
      if (!editor) return;
      if (kind === 'logo') {
        editor.draft.logo = dataUrl;
      } else if (kind === 'social') {
        const item = editor.draft.socials.find((s) => s.id === id);
        if (item) item.image = dataUrl;
      } else if (kind === 'link') {
        const item = editor.draft.links.find((l) => l.id === id);
        if (item) item.image = dataUrl;
      }
      renderEditor({ keepScroll: true });
      toast('Фото добавлено');
    } catch (err) {
      toast('Не удалось обработать фото');
    }
  });

  overlay.addEventListener('click', (ev) => {
    if (ev.target === overlay && overlay.dataset.dismissible === 'true') dismissOverlay();
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !overlay.hidden && overlay.dataset.dismissible === 'true') {
      dismissOverlay();
    }
  });

  window.addEventListener('hashchange', render);

  /* ============================================================
     Старт
     ============================================================ */

  applyAppearance();
  render();

  if (FIREBASE) {
    fetchRemoteState().then((remote) => {
      if (!remote) return;
      state = remote;
      saveLocalCache();
      render();
    });
  }
})();