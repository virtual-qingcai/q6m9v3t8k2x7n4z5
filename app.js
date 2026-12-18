/* ==========================================================================
   龙门石窟数字保护实验室 · 数据底座综合平台
   Interactive SPA Engine — Covers All 5 Modules, Research Workflow & 32+ Views
   ========================================================================== */

(function () {
  const DATA = window.LONGMEN_DATA;

  /* ---------- Crisp Architectural SVG Icon Set (1.5px stroke) ---------- */
  const ICONS = {
    mapPin: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    map: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
    spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.2L20.5 11l-6.3 1.8L12 19l-2.2-6.2L3.5 11l6.3-1.8L12 3z"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>',
    database: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    folder: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    flask: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v6.5L4.5 19A2 2 0 0 0 6.2 22h11.6a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.5 14h7"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    camera: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    microscope: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    grid: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    image: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    cube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    cpu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    activity: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    server: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
    glasses: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="10" rx="3"/><path d="M9.5 17l2.5-3 2.5 3"/><circle cx="7.5" cy="12" r="1.5"/><circle cx="16.5" cy="12" r="1.5"/></svg>',
    arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    chevronRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    chevronLeft: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    compare: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="3" y1="12" x2="21" y2="12"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    fileText: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    userCheck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><polyline points="17 11 19 13 23 9"/></svg>',
    download: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    checkCircle: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    archive: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>',
    gitBranch: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
  };

  const themeLogos = {
    portal: './assets/logo-neutral.png',
    neutral: './assets/logo-neutral.png',
    morandi: './assets/logo-morandi.png',
    song: './assets/logo-song.png',
    stone: './assets/logo-primary.png',
    classical: './assets/logo-classical.png',
    tech: './assets/logo-tech.png'
  };
  const theme = Object.hasOwn(themeLogos, window.INITIAL_THEME) ? window.INITIAL_THEME : 'portal';
  document.documentElement.dataset.theme = theme;

  const palettes = { sand: '浅暖砂', original: '原版浅灰', jade: '青瓷灰绿' };
  const paletteKey = 'longmen.screen.palette';
  if (theme === 'portal') {
    let palette = 'sand';
    try {
      const saved = localStorage.getItem(paletteKey);
      if (Object.hasOwn(palettes, saved)) palette = saved;
    } catch { /* Storage may be disabled on a kiosk. */ }
    document.documentElement.dataset.palette = palette;
  }

  /* ---------- Application State ---------- */
  const state = {
    view: 'home',                // home | lab-overview | workflow | repository | outcomes | security
    homeActiveMod: 0,
    activeLab: '2d',
    wfStage: 'collect',          // collect | database | research | application
    wfCollectActive: 0,
    wfOpenMethods: [0, 1, 2, 3],
    bodhiGrown: false,
    bodhiVideoUrl: '',           // Optional custom local MP4 objectURL
    bodhiVideoPlaying: false,
    bodhiPhaseText: '点击底部「文物数字保护」启动光粒子生长',
    bodhiActiveCat: 'protection',
    bodhiActiveLeaf: null,
    repoCategory: null,          // null = 4-pillar landing | grotto | dispersed | collection | literature
    repoQuery: '',
    outcomeTopic: 'dispersed',   // dispersed | damaged | microtrace
    outcomeSub: 'overview',      // overview | highlights | archives | database
    dispersedPage: 0,            // 0..3 offset for 7 cases
    patternQuery: '',
    patternNav: '首页',
    secTab: 'usage',             // usage | trace | backup
    usageStep: 1,                // 1..7
    usageAssetIdx: 1,
    usagePurpose: '展览展示',
    usageOrg: '龙门石窟数字展览馆',
    usageProject: '龙门石窟数字展览（馆内专题展）',
    usageNote: '用于“龙门石窟艺术与文化”专题展览的展板、展览屏及宣传材料制作，以展示龙门石窟造像艺术与历史价值。',
    usageStart: '2025-03-01',
    usageEnd: '2025-12-31',
    usageVersionMode: 'watermark', // basic | watermark
    usageSpec: '高清（1920×1080）',
    usageWatermarkText: '龙门石窟 · 讲解用',
    usageWatermarkPos: 'wm-br',
    usageApproved: false,
    usageDownloaded: false,
    usageResult: '已完成馆内讲解展示，达到预期应用效果。',
    usageDisposal: '销毁',
    usageQuery: '',
    traceQuery: '',
    backupQuery: '',
    traceIdx: 0,
    backupIdx: 0,
    modalData: null,
    aiOpen: false,
    aiMessages: [{ role: 'bot', text: DATA.aiAssistant.greeting }]
  };

  /* ---------- Navigation Helpers ---------- */
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function workbenchUrl(path) {
    const configured = window.LONGMEN_DEPLOYMENT?.workbenchOrigin;
    if (configured) {
      try {
        const workbench = new URL(configured);
        if (['http:', 'https:'].includes(workbench.protocol) && !workbench.username && !workbench.password) {
          return new URL(path, workbench.origin).href;
        }
      } catch {
        // Use the standard deployment layout if the configured origin is invalid.
      }
    }

    const screen = new URL(window.location.href);
    if (screen.protocol === 'file:') return new URL(path, 'http://localhost:5174').href;
    if (['5175', '5176', '5185'].includes(screen.port)) screen.port = '5174';
    return new URL(path, screen).href;
  }

  function resourceWorkbenchUrl(category, resourceCode) {
    const query = new URLSearchParams({ category });
    if (resourceCode) query.set('resourceCode', resourceCode);
    return workbenchUrl(`/resources?${query}`);
  }

  function navigate(next) {
    const view = typeof next === 'string' ? next : next.view;
    if (view === 'projects') {
      // Leave the preview iframe so that the workbench opens at full size.
      window.top.location.href = workbenchUrl('/projects');
      return;
    }
    if (typeof next === 'string') {
      state.view = next;
    } else {
      Object.assign(state, next);
    }
    if (state.view === 'repository' && !next.keepCategory) {
      state.repoCategory = null;
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Reusable Interactive Before/After Slider ---------- */
  function sliderHTML(id, beforeImg, afterImg, beforeLabel, afterLabel, caption, initialSplit = 50) {
    return `
      <div class="compare-slider" data-compare-slider="${id}" style="--split: ${initialSplit}%">
        <div class="compare-layer compare-before">
          <img src="${beforeImg}" alt="${beforeLabel}" draggable="false" />
        </div>
        <div class="compare-layer compare-after">
          <img src="${afterImg}" alt="${afterLabel}" draggable="false" />
        </div>
        ${beforeLabel ? `<span class="compare-tag left">${beforeLabel}</span>` : ''}
        ${afterLabel ? `<span class="compare-tag right">${afterLabel}</span>` : ''}
        ${caption ? `<div class="compare-caption">${caption}</div>` : ''}
        <div class="compare-divider"></div>
        <div class="compare-handle">${ICONS.compare}</div>
      </div>
    `;
  }

  const boundCompareSliders = new WeakSet();

  function bindCompareSliders(root) {
    root.querySelectorAll('[data-compare-slider]').forEach((el) => {
      if (boundCompareSliders.has(el)) return;
      boundCompareSliders.add(el);
      let dragging = false;
      const update = (clientX) => {
        const rect = el.getBoundingClientRect();
        const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
        el.style.setProperty('--split', pct.toFixed(1) + '%');
      };
      el.addEventListener('pointerdown', (e) => {
        dragging = true;
        el.setPointerCapture(e.pointerId);
        update(e.clientX);
      });
      el.addEventListener('pointermove', (e) => {
        if (dragging) update(e.clientX);
      });
      el.addEventListener('pointerup', () => { dragging = false; });
      el.addEventListener('pointercancel', () => { dragging = false; });
    });
  }

  /* ---------- Render Header & Module Nav ---------- */
  function renderHeader() {
    const isHome = state.view === 'home';
    const gallery = state.view === 'gallery' || state.view === 'showcase';
    const showModuleNav = !gallery && !isHome && state.view !== 'workflow';
    return `
      <header class="top-header${isHome ? ' top-header--home' : ''}">
        <div class="brand-lockup" data-action="go-home" title="返回平台首页">
          <img class="brand-logo" src="${themeLogos[theme]}" alt="龙门石窟研究院 Longmen Grottoes Academy" />
          <div class="brand-divider"></div>
          <div class="brand-titles">
            ${gallery ? '<small>龙门石窟数字化保护实验室</small><strong>龙门石窟数据底座综合展示平台</strong>' : `
              <small>龙门石窟数字保护实验室</small>
              <strong>龙门石窟数据底座综合平台</strong>
            `}
          </div>
        </div>
        <div class="header-actions">
          ${isHome ? `
            <nav class="home-header-nav" aria-label="首页导航">
              <button type="button" aria-current="page" data-action="go-home">首页</button>
            </nav>
            <div class="header-action-sep"></div>
          ` : `
            <button type="button" class="icon-btn" data-action="go-home" title="平台首页" aria-label="平台首页">
              ${ICONS.home}
            </button>
          `}
          ${theme === 'portal' ? `
            <label class="palette-switch icon-btn" title="切换全局配色">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 0 20c2 0 2.7-1.6 1.8-3.2-1-1.9-.1-3.5 2-3.5H18c3 0 4-2.1 4-4.3C22 6 17.6 2 12 2Z"/>
                <g fill="currentColor" stroke="none"><circle cx="6.5" cy="12" r="1.4"/><circle cx="9" cy="7.5" r="1.4"/><circle cx="14" cy="7" r="1.4"/><circle cx="18" cy="10.5" r="1.4"/></g>
              </svg>
              <select aria-label="全局配色">
                ${Object.entries(palettes).map(([id, name]) => `<option value="${id}" ${document.documentElement.dataset.palette === id ? 'selected' : ''}>${name}</option>`).join('')}
              </select>
            </label>` : ''}
          <button class="ai-pill-btn" data-action="toggle-ai">
            ${isHome ? '' : '<span class="ai-pulse-dot"></span>'}
            ${ICONS.spark}
            <span>AI 助手</span>
          </button>
        </div>
      </header>
      ${
        showModuleNav
          ? `
        <nav class="module-nav-bar" aria-label="主版块导航">
          ${DATA.homeModules
            .filter((module) => module.id !== 'projects')
            .map(
              (m, idx) => `
              ${idx > 0 ? '<span class="module-nav-sep"></span>' : ''}
              <button class="module-nav-item ${state.view === m.id ? 'active' : ''}" data-nav="${m.id}">
                <span>${m.title}</span>
              </button>
            `
            )
            .join('')}
        </nav>`
          : ''
      }
      ${state.view === 'showcase' ? `
        <nav class="module-nav-bar showcase-top-nav" aria-label="特色专栏导航">
          ${DATA.showcase.nav
            .map(
              (item, idx) => `
              ${idx > 0 ? '<span class="module-nav-sep"></span>' : ''}
              <button class="module-nav-item ${state.showcaseTopic === item.id ? 'active' : ''}" data-showcase-topic="${item.id}">
                <span>${item.title}</span>
              </button>
            `
            )
            .join('')}
        </nav>`
          : ''
      }
    `;
  }

  /* ---------- VIEW 0: HOME PORTAL ---------- */
  function homeHeroCopy(module) {
    if (module.id === 'lab-overview') {
      return {
        title: '龙门石窟数字化保护实验室',
        subtitle: '数据底座综合平台',
        description: '面向文物保护、研究与应用的数字化工作平台'
      };
    }
    return { title: module.title, subtitle: module.en, description: module.desc };
  }

  function renderHome() {
    const activeMod = DATA.homeModules[state.homeActiveMod] || DATA.homeModules[0];
    const copy = homeHeroCopy(activeMod);
    return `
      <section class="view-stage home-stage">
        <div class="home-grid-top">
          <div class="home-hero-card" data-nav="${activeMod.id}">
            ${DATA.homeModules.map((module, index) => `
              <img class="home-hero-bg${index === state.homeActiveMod ? ' active' : ''}" ${index === state.homeActiveMod ? `src="${module.heroImg}" fetchpriority="high"` : `data-src="${module.heroImg}"`} alt="" />
            `).join('')}
            <div class="home-hero-scrim"></div>
            <div class="home-hero-content">
              <div class="hero-main-copy">
                <h2>${copy.title}</h2>
                <div class="hero-en-subtitle">${copy.subtitle}</div>
                <p class="hero-desc">${copy.description}</p>
              </div>
            </div>
          </div>

          <div class="home-module-stack">
            ${DATA.homeModules
              .map(
                (m, idx) => `
              <button type="button" class="home-module-card ${idx === state.homeActiveMod ? 'active' : ''}" data-home-mod="${idx}" data-nav-click="${m.id}">
                <span class="home-mod-icon">${ICONS[m.icon]}</span>
                <span class="home-mod-text">
                  <span class="home-mod-title">${m.title}</span>
                  <span class="home-mod-en">${m.en}</span>
                </span>
                <span class="home-mod-arrow">${ICONS.chevronRight}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Middle Research Workflow Ribbon -->
        <div class="home-workflow-ribbon">
          <div class="ribbon-label">
            <div class="ribbon-label-text">
              <h4>科研流程</h4>
              <span>Research Workflow</span>
            </div>
          </div>
          <div class="ribbon-steps">
            ${[
              { id: 'collect', zh: '采集', en: 'Collection', icon: 'camera' },
              { id: 'database', zh: '建库', en: 'Database', icon: 'database' },
              { id: 'research', zh: '研究', en: 'Research', icon: 'microscope' },
              { id: 'application', zh: '应用', en: 'Application', icon: 'grid' }
            ]
              .map(
                (step, i) => `
              ${i > 0 ? '<div class="ribbon-connector"></div>' : ''}
              <button class="ribbon-step-btn" data-go-wf="${step.id}">
                <span class="ribbon-step-icon">${ICONS[step.icon]}</span>
                <span class="ribbon-step-name">
                  <strong>${step.zh}</strong>
                  <small>${step.en}</small>
                </span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Bottom 4 Featured Showcase Cards -->
        <div class="home-featured-grid">
          ${DATA.showcaseCards
            .map(
              (f, i) => `
            <button type="button" class="featured-card" data-showcase-card="${i}">
              <div class="featured-thumb">
                <img src="${f.img}" alt="${f.title}" loading="lazy" decoding="async" />
              </div>
              <div class="featured-body">
                <div class="featured-body-left">
                  <span class="featured-bar" aria-hidden="true"></span>
                  <div class="featured-copy">
                    <div class="featured-title">${f.title}</div>
                    <div class="featured-description">${f.description}</div>
                  </div>
                </div>
                <span class="circle-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
              </div>
            </button>
          `
            )
            .join('')}
        </div>
      </section>
    `;
  }

  // The cover comes from the homepage. Remaining photographs are preview selections.
  const exhibitions = [
    ['伊河两岸', '沿伊河俯瞰龙门，东西两山与河道勾勒出石窟群的空间轮廓。从空中到洞窟近处，镜头逐步转向石壁上的细节。',
      ['石窟联测 · 局部一', 'collection-dec/survey-west.webp'], ['石窟联测 · 局部二', 'collection-dec/survey-east.webp'], ['近景摄影', 'wf-collect-1'], ['高光谱采集', 'wf-collect-4']],
    ['走进数字展厅', '从展厅走向造像细部，观察残损石刻如何在数字空间中重聚。造像的轮廓、色彩与藻井纹样在这里依次展开。',
      ['数字成果展 · 展厅一', 'collection-dec/exhibit-east.webp'], ['数字成果展 · 展厅二', 'collection-dec/exhibit-hall.webp'], ['观音造像色彩复原', 'dmg-guanyin-color'], ['藻井色彩复原', 'dmg-zaojing-color']],
    ['石壁上的微痕', '当光线从不同方向掠过石壁，细微的起伏便显露出来。这组影像记录了从现场采集到纹饰识别、分类与检索的过程。',
      ['微痕采集', 'micro-step-1'], ['光度立体建模', 'micro-step-2'], ['纹饰识别', 'micro-step-3'], ['分类与检索', 'micro-step-4']],
    ['数字保护荣誉', '从荣誉纪念到研究成果，回看龙门石窟数字保护工作的不同侧面。后续影像展示造像建模、实体比对与数字复原。',
      ['荣誉留影', 'home-featured-honors'], ['造像三维建模', 'dmg-guanyin-3d'], ['实体比对', 'dmg-extra-3dprint'], ['藻井数字复原', 'dmg-extra-anim']]
  ];

  const galleryPreview = new URLSearchParams(location.search).get('gallery');
  if (['minimal', 'classic'].includes(galleryPreview)) {
    Object.assign(state, { view: 'gallery', exhibit: 0, photo: 0, minimal: galleryPreview === 'minimal' });
  }

  const plateNotes = [
    ['伊河从两岸石窟之间穿过。俯瞰河谷，可以看清山体、河道和沿岸道路的相对位置。', '沿伊河观察崖壁、洞窟与岸线的空间关系。', '从联测局部影像观察洞窟在崖壁上的分布。', '镜头靠近石壁，记录石材的颜色、纹理和刻痕。', '在不同波段下观察石材表面，寻找肉眼难以分辨的变化。'],
    ['从展厅出发，沿着造像与藻井的细节，了解残损与流散文物的数字复原。', '展厅中的图文与影像记录了数字复原的过程。', '沿展线观察石窟造像与浮雕的展示细节。', '借助数字设色，观察色彩如何区分造像的衣饰与轮廓。', '沿藻井中心向外看，色彩与纹样逐层展开。'],
    ['光线掠过石壁，细微的凹凸投下阴影，让浅浮雕的线条逐渐显现。', '固定拍摄位置，改变光照方向，记录同一处刻痕的明暗变化。', '对照不同光照下的影像，推算石刻表面的朝向与起伏。', '从复杂的石面纹理中辨认纹饰的边缘与重复单元。', '将识别出的纹样分类整理，便于查找和比对相似纹饰。'],
    ['从荣誉纪念到研究现场，回看龙门石窟数字保护工作的几个片段。', '这张影像记录了龙门石窟数字保护工作中的荣誉纪念。', '在三维模型上观察造像的体量、衣褶与细部转折。', '借助打印模型，从多个角度比较造像的形态与比例。', '数字复原让观众可以近距离观察高处的藻井纹样。']
  ];

  /* ---------- VIEW 7: 底部四大专栏二级页面（石窟联测 / 3D打印巡展 / 腾讯探元计划 / 成果汇鉴） ---------- */
  function renderShowcase() {
    const sc = DATA.showcase;
    const topic = state.showcaseTopic || 'survey';

    /* 01 · 石窟联测（单页呈现：概况 + 联测工作流程） */
    if (topic === 'survey') {
      const d = sc.survey;
      return `
        <section class="view-stage showcase-stage">
          <div class="wf-hero-split showcase-hero-split survey-hero">
            <div class="wf-hero-media">
              <img src="${d.heroImg}" alt="${d.title}" />
              <span class="survey-model-caption">龙门石窟整体模型</span>
            </div>
            <div class="wf-hero-copy">
              <span class="section-eyebrow">${d.eyebrow}</span>
              <h2>${d.title}</h2>
              <p>${d.desc}</p>
              <div class="wf-quote-footer">${d.motto}</div>
            </div>
          </div>

          <div class="section-title-bar showcase-bar-between">
            <div style="display:flex;align-items:center;gap:12px">
              <span class="accent-bar"></span>
              <h3>联测工作流程</h3>
              <span class="en-tag">SURVEY WORKFLOW</span>
            </div>
            <span class="showcase-hint">点击卡片查看详情</span>
          </div>

          <div class="collect-grid showcase-5-grid">
            ${d.workflow
              .map(
                (w) => `
              <article class="collect-card hover-parent showcase-click-card" data-open-modal="sc-survey-step" data-item-id="${w.id}">
                <div class="collect-thumb">
                  <img src="${w.img}" alt="${w.title}" />
                  <div class="collect-overlay-info">${w.desc}</div>
                </div>
                <div class="collect-foot">
                  <div style="display:flex;align-items:center;gap:9px;min-width:0">
                    <span class="featured-bar"></span>
                    <div style="min-width:0">
                      <h4>${w.title}</h4>
                      <span>${w.sub}</span>
                    </div>
                  </div>
                  <span class="circle-arrow">${ICONS.arrowRight}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }

    /* 02 · 3D打印巡展（左右结构：左侧精简专题介绍 + 右侧交互式巡展地图 / 时间轴双视图） */
    if (topic === 'tour') {
      const d = sc.tour;
      const exList = d.exhibitions;
      const activeIdx = Math.max(0, Math.min(state.tourActiveIdx ?? exList.findIndex(ex => ex.id === d.defaultExhibition), exList.length - 1));
      const activeEx = exList[activeIdx] || exList[0];
      const mode = state.tourView === 'timeline' ? 'timeline' : 'map';

      // Origin anchor: 洛阳·龙门石窟
      const origin = { x: 249, y: 222 };
      const buildArc = (ex) => {
        const dx = ex.coord.x - origin.x;
        const dy = ex.coord.y - origin.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 50) return '';
        const mx = (origin.x + ex.coord.x) / 2;
        const my = (origin.y + ex.coord.y) / 2;
        // Arch gently southward for long eastern routes so routes stay completely clear of top-right spotlight card
        const curve = dy > 300 && dx < 100 ? 0 : dy > 300 ? 175 : dist > 200 ? 48 : -22;
        return `M ${origin.x},${origin.y} Q ${mx.toFixed(1)},${(my + curve).toFixed(1)} ${ex.coord.x},${ex.coord.y}`;
      };

      const mapHTML = `
        <div class="tour-map-canvas">
          <svg class="tour-map-svg" viewBox="-75 78 1230 585" preserveAspectRatio="xMidYMid meet" aria-label="数字成果展巡展路线及高雄展览示意图">
            <defs>
              <linearGradient id="tourSeaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" class="map-sea-stop-1" />
                <stop offset="100%" class="map-sea-stop-2" />
              </linearGradient>
              <linearGradient id="tourLandGrad" x1="0%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" class="map-land-stop-1" />
                <stop offset="100%" class="map-land-stop-2" />
              </linearGradient>
              <radialGradient id="originHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="var(--brand-gold)" stop-opacity="0.34" />
                <stop offset="100%" stop-color="var(--brand-gold)" stop-opacity="0" />
              </radialGradient>
            </defs>

            <!-- Ocean canvas -->
            <rect x="-1200" y="-600" width="3600" height="2000" fill="url(#tourSeaGrad)" />

            <!-- Architectural Lat/Lon Graticule -->
            <g class="map-graticule">
              <line x1="0" y1="100" x2="920" y2="100" />
              <line x1="0" y1="200" x2="920" y2="200" />
              <line x1="0" y1="300" x2="920" y2="300" />
              <line x1="0" y1="400" x2="920" y2="400" />
              <line x1="150" y1="0" x2="150" y2="500" />
              <line x1="300" y1="0" x2="300" y2="500" />
              <line x1="450" y1="0" x2="450" y2="500" />
              <line x1="600" y1="0" x2="600" y2="500" />
              <line x1="750" y1="0" x2="750" y2="500" />
            </g>

            <!-- Central & Eastern China Landmass -->
            <path class="map-land" fill="url(#tourLandGrad)"
              d="M -1200,-600 L 550.9,-600 L 550.9,-26 L 579.3,10.4 L 619.0,36.5 L 636.0,67.7 L 687.2,62.5 L 761.0,54.7 L 834.8,62.5 L 823.5,88.5 L 755.3,104.2 L 698.5,132.8 L 653.1,166.7 L 636.0,208.3 L 692.8,229.2 L 721.2,270.8 L 749.6,317.7 L 789.4,359.4 L 763.8,375.0 L 792.2,401.0 L 755.3,411.5 L 715.6,432.3 L 772.3,447.9 L 800.7,468.7 L 777,476 L 746,482 L 751,499 L 721,504 L 689,527 L 670,556 L 641,578 L 594,598 L 570,622 L 512,638 L 469,661 L 427,669 L 381,689 L 348,729 L 190,768 L -1200,820 Z" />

            <!-- Highlighted Touring Regions: 中原核心(河南) & 长三角(苏沪) -->
            <path class="map-region-focus"
              d="M 136.3,208.3 L 181.7,195.3 L 232.8,177.1 L 295.3,156.2 L 335.1,119.8 L 391.9,127.6 L 448.6,140.6 L 420.2,177.1 L 477.0,213.5 L 482.7,244.8 L 420.2,270.8 L 443.0,312.5 L 443.0,354.2 L 386.2,375.0 L 329.4,354.2 L 295.3,322.9 L 244.2,322.9 L 181.7,302.1 L 159.0,250.0 Z" />
            <path class="map-region-focus"
              d="M 477.0,213.5 L 545.2,192.7 L 630.4,182.3 L 636.0,208.3 L 692.8,229.2 L 721.2,270.8 L 749.6,317.7 L 789.4,359.4 L 763.8,375.0 L 789.4,401.0 L 738.3,403.6 L 664.4,390.6 L 619.0,375.0 L 596.3,338.5 L 619.0,296.9 L 579.3,270.8 L 556.5,239.6 Z" />

            <!-- Coastline accent -->
            <path class="map-coastline"
              d="M 550.9,-26 L 579.3,10.4 L 619.0,36.5 L 636.0,67.7 L 687.2,62.5 L 761.0,54.7 L 834.8,62.5 L 823.5,88.5 L 755.3,104.2 L 698.5,132.8 L 653.1,166.7 L 636.0,208.3 L 692.8,229.2 L 721.2,270.8 L 749.6,317.7 L 789.4,359.4 L 763.8,375.0 L 792.2,401.0 L 755.3,411.5 L 715.6,432.3 L 772.3,447.9 L 800.7,468.7 L 777,476 L 746,482 L 751,499 L 721,504 L 689,527 L 670,556 L 641,578 L 594,598 L 570,622 L 512,638 L 469,661 L 427,669 L 381,689 L 348,729 L 190,768" />

            <!-- Taiwan and the Penghu islands -->
            <path class="map-land" fill="url(#tourLandGrad)" stroke-linejoin="round"
              d="M 744,510 L 752,513 L 759,520 L 755,525 L 754,537
                 Q 749,546 748,561 L 741,582 L 735,594 L 725,605
                 L 720,617 L 719,632 L 714,628 L 711,617 L 701,609
                 L 694,601 L 691,587 L 694,577 L 698,564 L 705,555
                 L 714,540 L 720,528 L 731,521 Z" />
            <g fill="var(--bg-surface)" stroke="var(--border-medium)">
              <circle cx="670" cy="576" r="2.8" />
              <circle cx="664" cy="572" r="1.6" />
              <circle cx="667" cy="583" r="1.3" />
            </g>
            <text x="761" y="565" fill="var(--brand-primary)" font-size="15" letter-spacing="2">中国台湾</text>

            <!-- Yellow River (黄河) & Yangtze River (长江) & Taihu Lake -->
            <path class="map-river"
              d="M 136.3,0 L 142.0,57.3 L 136.3,125.0 L 130.6,182.3 L 130.6,208.3 L 181.7,197.9 L 249.9,192.7 L 318.0,190.1 L 374.8,192.7 L 420.2,156.2 L 471.4,125.0 L 516.8,93.8 L 573.6,62.5 L 630.4,44.3" />
            <path class="map-river"
              d="M 0,406.2 L 113.6,401.0 L 187.4,416.7 L 249.9,442.7 L 312.3,453.1 L 357.8,416.7 L 408.9,432.3 L 454.3,460.9 L 511.1,421.9 L 584.9,377.6 L 613.3,338.5 L 653.1,330.7 L 709.9,343.8 L 766.7,369.8 L 800.7,380.2" />
            <ellipse cx="690" cy="382" rx="11" ry="8" class="map-lake" />

            <!-- Subtle Geographic Labels -->
            <text x="278" y="294" class="map-region-label">中 原 · 河 南</text>
            <text x="646" y="292" class="map-region-label">江 淮 · 长 三 角</text>
            <text x="448" y="128" class="map-water-label">黄 河</text>
            <text x="478" y="458" class="map-water-label">长 江</text>
            <text x="760" y="268" class="map-water-label">黄 海</text>

            <!-- Origin Halo at Luoyang / Longmen -->
            <circle cx="${origin.x}" cy="${origin.y}" r="42" fill="url(#originHalo)" />

            <!-- Touring Routes from Luoyang Origin -->
            ${exList
              .map((ex, i) => {
                const pathD = buildArc(ex);
                if (!pathD) return '';
                const isAct = i === activeIdx;
                return `
                  <path d="${pathD}" class="map-route-base ${isAct ? 'active' : ''}" />
                  ${isAct ? `<path d="${pathD}" class="map-route-flow" />` : ''}
                `;
              })
              .join('')}

            ${exList
              .map((ex, i) => {
                const isAct = i === activeIdx;
                return `
                  <g class="map-pin-group ${isAct ? 'active' : ''}" data-tour-select="${i}" transform="translate(${ex.coord.x}, ${ex.coord.y}) scale(1.22)">
                    ${isAct ? '<circle r="19" class="map-pin-pulse" />' : ''}
                    <circle r="${isAct ? 12 : 9}" class="map-pin-circle" />
                    <text y="3.8" text-anchor="middle" class="map-pin-num">${ex.num}</text>
                    <text x="${ex.labelDx}" y="${ex.labelDy}" text-anchor="${ex.labelAnchor}" class="map-pin-label">${ex.shortCity}</text>
                  </g>
                `;
              })
              .join('')}

            <!-- Subtle Compass & Scale Bar (Bottom-Left) -->
            <g transform="translate(26, 580)" class="map-legend-meta">
              <line x1="0" y1="20" x2="72" y2="20" stroke="currentColor" stroke-width="1.2" />
              <line x1="0" y1="16" x2="0" y2="24" stroke="currentColor" stroke-width="1.2" />
              <line x1="72" y1="16" x2="72" y2="24" stroke="currentColor" stroke-width="1.2" />
              <text x="36" y="11" text-anchor="middle" font-size="9.5" letter-spacing="0.1em">≈ 150 km</text>
              <text x="0" y="36" font-size="9.5" letter-spacing="0.14em" opacity="0.78">龙门原点 · 巡展路线示意</text>
            </g>
          </svg>

          <!-- Floating Glass Spotlight Card (Anchored top-right over open Yellow Sea, zero pin overlap!) -->
          <article class="tour-spotlight-card" data-open-modal="sc-tour-ex" data-item-id="${activeEx.id}">
            <div class="tour-spot-thumb">
              <span class="tour-spot-badge">第 ${activeEx.num} 站 · ${activeEx.dateTag}</span>
              ${activeEx.honor ? `<span class="tour-spot-honor">${activeEx.honor}</span>` : ''}
            </div>
            <img class="tour-spot-image" src="${activeEx.img}" alt="${activeEx.title}" />
            <div class="tour-spot-body">
              <div class="tour-spot-head">
                <span class="featured-bar"></span>
                <h4>${activeEx.title}</h4>
              </div>
              <div class="tour-spot-sub">${activeEx.sub}</div>
              <div class="tour-spot-meta">
                <span>${ICONS.mapPin} ${activeEx.city} · ${activeEx.venue}</span>
                <span>${ICONS.clock} ${activeEx.period}</span>
              </div>
              <div class="tour-spot-foot">
                <span class="tour-spot-link">点击查看展讯详情</span>
                <span class="circle-arrow">${ICONS.arrowRight}</span>
              </div>
            </div>
          </article>
        </div>

        <!-- Bottom Synchronized Chronological Milestone Strip -->
        <div class="tour-mini-timeline" style="--stop-count:${exList.length}" role="group" aria-label="巡展时间刻度">
          <div class="tour-mini-track"></div>
          ${exList
            .map(
              (ex, i) => `
            <button class="tour-mini-stop ${i === activeIdx ? 'active' : ''}" data-tour-select="${i}" aria-pressed="${i === activeIdx}" title="${ex.dateTag} ${ex.city} · ${ex.title}">
              <span class="tour-mini-date">${ex.dateTag}</span>
              <span class="tour-mini-dot"></span>
              <span class="tour-mini-city">${ex.shortCity}</span>
              <span class="tour-mini-name">${ex.title.replace(/[「」]/g, '')}</span>
            </button>
          `
            )
            .join('')}
        </div>
      `;

      const timelineHTML = `
        <div class="tour-timeline-view">
          <div class="tour-tl-list">
            ${exList
              .map(
                (ex, i) => `
              <article class="tour-tl-card ${i === activeIdx ? 'active' : ''}" data-tour-select="${i}" data-open-modal="sc-tour-ex" data-item-id="${ex.id}">
                <div class="tour-tl-axis">
                  <span class="tour-tl-year">${ex.dateTag}</span>
                  <span class="tour-tl-node">${ex.num}</span>
                  ${i < exList.length - 1 ? '<span class="tour-tl-line"></span>' : ''}
                </div>
                <div class="tour-tl-thumb">
                  <img src="${ex.img}" alt="${ex.title}" />
                </div>
                <div class="tour-tl-content">
                  <div class="tour-tl-top">
                    <h4>${ex.title}</h4>
                    <span class="tour-tl-sub-inline">${ex.sub}</span>
                    ${ex.honor ? `<span class="meta-pill-tag">${ex.honor}</span>` : ''}
                  </div>
                  <p>${ex.desc}</p>
                  <div class="tour-tl-meta">
                    <span>${ICONS.mapPin} ${ex.city} · ${ex.venue}</span>
                    <span>${ICONS.clock} ${ex.period}</span>
                  </div>
                </div>
                <span class="circle-arrow">${ICONS.arrowRight}</span>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      return `
        <section class="view-stage showcase-stage">
          <div class="tour-split-layout">
            <!-- Left Column: Compact Hero + Editorial Overview + KPIs -->
            <aside class="tour-left-panel">
              <div class="tour-hero-compact">
                <img src="${d.heroImg}" alt="${d.title}" />
                <div class="tour-hero-compact-scrim"></div>
                <span class="tour-hero-compact-tag">${d.eyebrow}</span>
              </div>
              <div class="tour-left-copy">
                <h2>${d.title}</h2>
                <p>${d.desc}</p>
                <div class="tour-left-stats">
                  ${d.stats.map((s) => `<div class="tour-stat-item"><strong>${s.val}</strong><span>${s.label}</span></div>`).join('')}
                </div>
                <div class="wf-quote-footer" style="margin-top:auto">${d.motto}</div>
              </div>
            </aside>

            <!-- Right Column: Interactive Map / Chronological Timeline Dual Stage -->
            <div class="tour-right-stage">
              <div class="tour-stage-header">
                <div class="section-title-bar" style="margin-bottom:0">
                  <span class="accent-bar"></span>
                  <h3>巡展足迹</h3>
                  <span class="en-tag">EXHIBITION FOOTPRINT · ${exList[0].year}–${exList[exList.length - 1].year}</span>
                </div>
                <div class="tour-view-switch" role="tablist">
                  <button class="tour-switch-btn ${mode === 'map' ? 'active' : ''}" data-tour-view="map">
                    ${ICONS.map}
                    <span>巡展地图</span>
                  </button>
                  <button class="tour-switch-btn ${mode === 'timeline' ? 'active' : ''}" data-tour-view="timeline">
                    ${ICONS.clock}
                    <span>巡展时间轴</span>
                  </button>
                </div>
              </div>

              ${mode === 'map' ? mapHTML : timelineHTML}
            </div>
          </div>
        </section>
      `;
    }

    /* 03 · 腾讯探元计划 */
    if (topic === 'tanyuan') {
      const d = sc.tanyuan;
      return `
        <section class="view-stage showcase-stage">
          <div class="wf-hero-split showcase-hero-split">
            <div class="wf-hero-media tanyuan-hero-media">
              <img src="${d.heroImg}" alt="${d.title}" />
            </div>
            <div class="wf-hero-copy">
              <span class="section-eyebrow">${d.eyebrow}</span>
              <h2>${d.title}</h2>
              <p>${d.desc}</p>
              <div class="wf-quote-footer">${d.motto}</div>
            </div>
          </div>

          <div class="section-title-bar showcase-bar-between">
            <div style="display:flex;align-items:center;gap:12px">
              <span class="accent-bar"></span>
              <h3>技术亮点</h3>
              <span class="en-tag">HIGHLIGHTS</span>
            </div>
            <span class="showcase-hint">点击卡片查看详情</span>
          </div>

          <div class="collect-grid showcase-5-grid">
            ${d.highlights
              .map(
                (h) => `
              <article class="collect-card hover-parent showcase-click-card tanyuan-hl-card" data-open-modal="sc-ty-hl" data-item-id="${h.id}">
                <div class="collect-thumb tanyuan-hl-thumb ${h.contain ? 'is-contain' : ''}">
                  <img src="${h.img}" alt="${h.title}" />
                  <div class="collect-overlay-info">${h.desc}</div>
                </div>
                <div class="collect-foot">
                  <div style="display:flex;align-items:center;gap:9px;min-width:0">
                    <span class="featured-bar"></span>
                    <div style="min-width:0">
                      <h4>${h.title}</h4>
                      <span>${h.sub}</span>
                    </div>
                  </div>
                  <span class="circle-arrow">${ICONS.arrowRight}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }

    /* 04 · 成果汇鉴 */
    const d = sc.honors;
    const total = d.items.length;
    const maxOffset = Math.max(0, total - 4);
    const start = Math.max(0, Math.min(state.honorPage || 0, maxOffset));
    const visible = d.items.slice(start, start + 4);

    return `
      <section class="view-stage showcase-stage honors-stage">
        <div class="honors-masthead">
          <div class="honors-masthead-left">
            <h1>${d.title}</h1>
            <p>${d.desc}</p>
          </div>
          <div class="honors-masthead-right">
            <span class="honors-en-rule"></span>
            <div class="honors-en-stack">
              <span>${d.enLine1}</span>
              <span>${d.enLine2}</span>
            </div>
          </div>
        </div>

        <div class="honors-divider"></div>

        <div class="section-title-bar showcase-bar-between" style="margin-bottom:18px">
          <div style="display:flex;align-items:center;gap:12px">
            <span class="accent-bar"></span>
            <h3>荣誉集锦</h3>
            <span class="en-tag">HONOR GALLERY</span>
          </div>
          <span class="showcase-hint">共 ${total} 项荣誉 · 左右滑动查看 · 点击证书放大</span>
        </div>

        <div class="carousel-shell honors-carousel-shell">
          <button class="icon-btn" data-action="honor-prev" ${start <= 0 ? 'disabled style="opacity:0.38;cursor:not-allowed"' : ''} title="上一项">${ICONS.chevronLeft}</button>
          <div class="honors-grid-4">
            ${visible
              .map(
                (item) => `
              <article class="honor-card" data-open-modal="sc-honor" data-item-id="${item.id}">
                <div class="honor-thumb">
                  <img src="${item.img}" alt="${item.title}" />
                  <span class="honor-level-pill">${item.level}</span>
                </div>
                <div class="honor-body">
                  <h4>${item.title}</h4>
                  <p>${item.org}</p>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
          <button class="icon-btn" data-action="honor-next" ${start >= maxOffset ? 'disabled style="opacity:0.38;cursor:not-allowed"' : ''} title="下一项">${ICONS.chevronRight}</button>
        </div>

        <div class="carousel-pagination showcase-dots-row" style="margin-top:18px">
          <div class="dot-list">
            ${Array.from({ length: maxOffset + 1 }, (_, i) => `<button class="page-dot ${start === i ? 'active' : ''}" data-honor-page="${i}"></button>`).join('')}
          </div>
          <span style="font-family:var(--font-tech);font-size:12.5px;color:var(--ink-muted)">当前展示 0${start + 1}–0${start + visible.length} / 0${total} 项荣誉</span>
        </div>
      </section>
    `;
  }


  function renderGallery() {
    const { exhibit, photo } = state;
    const feature = DATA.homeFeatured[exhibit];
    const [cover, intro, ...rest] = exhibitions[exhibit];
    const images = [[cover, feature.img], ...rest.map(([title, file]) => [title, './assets/' + (file.endsWith('.webp') ? file : file + '.jpg')])];
    const [title, src] = images[photo];
    return `
      <section class="view-stage exhibition${state.minimal ? ' ex-minimal' : ''}">
        ${galleryPreview ? `<button class="ex-switch">切换至${state.minimal ? '装裱' : '极简'}版</button>` : ''}
        <nav aria-label="图片展专题">${DATA.homeFeatured.map((item, i) =>
          `<button data-exhibit="${i}" aria-pressed="${i === exhibit}">${item.title}</button>`).join('')}</nav>
        <div class="ex-wall">
          <button class="ex-photo" aria-label="放大查看图片">
            <span class="ex-mount"><img src="${src}" alt="${title}"></span>
            <span class="ex-caption" aria-live="polite"><small>图　0${photo+1}</small>${title}</span>
          </button>
          <aside>
            <div class="ex-kicker">影像展览　 /　 PHOTO EXHIBITION　0${exhibit + 1}</div>
            <h1 aria-live="polite">${state.minimal ? title : feature.title}</h1>
            <p>${state.minimal ? plateNotes[exhibit][photo] : intro}</p>
            <div class="ex-controls" aria-live="polite">
              <b>0${photo+1}</b> / 0${images.length}
              <button data-step="-1" aria-label="上一张">${ICONS.arrowRight}</button>
              <button data-step="1" aria-label="下一张">${ICONS.arrowRight}</button>
            </div>
            <div class="ex-strip">${images.map(([name, url], i) =>
              `<button data-photo="${i}" aria-pressed="${photo === i}"><img src="${url}" alt="${name}"></button>`).join('')}</div>
          </aside>
        </div>
        <dialog aria-label="图片大图"><button aria-label="关闭大图"><img src="${src}" alt="${title}"><span>×</span></button></dialog>
      </section>`;
  }

  /* ---------- VIEW 1: 实验室总览 ---------- */
  function renderLabEquipment(lab) {
    return lab.equipment.map((eq) => `<span class="spec-tag">${eq}</span>`).join('');
  }

  function renderLabOverview() {
    const lab = DATA.labs.find((l) => l.id === state.activeLab) || DATA.labs[0];
    return `
      <section class="view-stage lab-overview-stage">
        <div class="lab-overview-header">
          <div>
            <div class="lab-main-heading">
              <span class="pillar"></span>
              <div>
                <h1>龙门石窟数字保护实验室</h1>
                <div class="en">LONGMEN GROTTOES DIGITAL CONSERVATION LABORATORY</div>
              </div>
            </div>
            <p class="lab-intro-copy">${DATA.labIntro}</p>
          </div>
          <div class="lab-kpi-strip">
            <div class="lab-kpi"><strong>1,067 m²</strong><span>实验室建设面积</span></div>
            <div class="lab-kpi"><strong>6 大空间</strong><span>全流程科研单元</span></div>
          </div>
        </div>

        <div class="lab-showcase-grid">
          <div class="lab-sidebar-tabs">
            ${DATA.labs
              .map(
                (item) => `
              <button class="lab-tab-btn ${item.id === lab.id ? 'active' : ''}" data-lab-id="${item.id}" aria-pressed="${item.id === lab.id}">
                <span class="lab-tab-icon">${ICONS[item.icon]}</span>
                <span>
                  <span class="lab-tab-name">${item.name}</span>
                  <span class="lab-tab-sub">${item.num} · ${item.shortEn}</span>
                </span>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="lab-stage-frame">
            ${DATA.labs.map((item) => `
              <img class="lab-stage-image${item.id === lab.id ? ' active' : ''}" data-lab-image="${item.id}"
                src="${item.img}" alt="${item.name}" aria-hidden="${item.id !== lab.id}" />
            `).join('')}
          </div>

          <div class="lab-detail-panel">
            <div>
              <span class="lab-detail-index">${lab.num}</span>
              <span class="section-eyebrow">FUNCTIONAL UNIT</span>
              <h2>${lab.name}</h2>
              <div class="lab-detail-en">${lab.en}</div>
              <p class="lab-detail-desc">${lab.desc}</p>
              <div class="lab-equip-box">
                <div class="lab-equip-label">核心实验装备与能力</div>
                <div class="tag-cloud">
                  ${renderLabEquipment(lab)}
                </div>
              </div>
            </div>
            <!-- Precision archaeological survey scale motif -->
            <svg class="survey-ruler-svg" viewBox="0 0 280 42" width="100%" height="42" fill="none">
              <line x1="0" y1="34" x2="220" y2="34" stroke="#1E3A36" stroke-width="1"/>
              ${Array.from({ length: 23 }, (_, i) => {
                const x = i * 10;
                const h = i % 5 === 0 ? 10 : 5;
                return `<line x1="${x}" y1="34" x2="${x}" y2="${34 - h}" stroke="#1E3A36" stroke-width="1"/>`;
              }).join('')}
              <polygon points="228,18 258,10 278,18 248,26" fill="rgba(168,127,73,0.18)" stroke="#A87F49" stroke-width="1"/>
              <polygon points="228,25 258,17 278,25 248,33" fill="rgba(30,58,54,0.12)" stroke="#1E3A36" stroke-width="1"/>
            </svg>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- VIEW 2: 科研流程 (采集 / 建库 / 研究 / 应用) ---------- */
  function renderWorkflow() {
    const stages = [
      { id: 'collect', zh: '采集', icon: 'camera' },
      { id: 'database', zh: '建库', icon: 'database' },
      { id: 'research', zh: '研究', icon: 'microscope' },
      { id: 'application', zh: '应用', icon: 'grid' }
    ];

    let bodyHTML = '';

    if (state.wfStage === 'collect') {
      const d = DATA.workflow.collect;
      bodyHTML = `
        <div class="wf-hero-split">
          <div class="wf-hero-media">
            <img src="${d.heroImg}" alt="${d.title}" />
          </div>
          <div class="wf-hero-copy">
            <span class="section-eyebrow">STAGE 01 · COLLECTION</span>
            <h2>${d.title}</h2>
            <p>${d.desc}</p>
            <div class="wf-quote-footer">多源协同 · 毫米级精雕存档</div>
          </div>
        </div>
        <div class="section-title-bar">
          <span class="accent-bar"></span>
          <h3>五类核心采集作业</h3>
          <span class="en-tag">点击卡片查看详情</span>
        </div>
        <div class="collect-grid">
          ${d.types
            .map(
              (t, index) => `
            <article class="collect-card hover-parent">
              <div class="collect-thumb">
                <img src="${t.img}" alt="" />
                <div class="collect-overlay-info">${t.desc}</div>
              </div>
              <div class="collect-foot">
                <div style="display:flex;align-items:center;gap:9px">
                  <span class="featured-bar"></span>
                  <div>
                    <h4 id="collect-title-${index}">${t.title}</h4>
                    <span>${t.sub}</span>
                  </div>
                </div>
                <span class="circle-arrow">${ICONS.arrowRight}</span>
              </div>
              <button type="button" class="collect-card-opener" data-open-modal="collect" data-item-id="${index}"
                aria-haspopup="dialog" aria-labelledby="collect-title-${index}"></button>
            </article>
          `
            )
            .join('')}
        </div>
      `;
    } else if (state.wfStage === 'database') {
      const d = DATA.workflow.database;
      const platformCategories = {
        '文物数字资源库': 'grotto',
        '云上龙门': 'cloud',
                '浅浮雕纹饰图案数据库': 'pattern'
      };
      bodyHTML = `
        <div class="wf-hero-split">
          <div class="wf-hero-media">
            <img src="${d.heroImg}" alt="${d.title}" />
          </div>
          <div class="wf-hero-copy">
            <span class="section-eyebrow">STAGE 02 · DATABASE</span>
            <h2>${d.title}</h2>
            <p>${d.desc}</p>
            <div class="wf-quote-footer">标准编目 · 文物知识图谱互联</div>
          </div>
        </div>
        <div class="section-title-bar">
          <span class="accent-bar"></span>
          <h3>资源平台与专题库</h3>
          <span class="en-tag">INTEGRATED HERITAGE PORTALS</span>
        </div>
        <div class="home-featured-grid">
          ${d.platforms
            .map(
              (p) => `
            <a class="featured-card workbench-card-link" href="${escapeHtml(p.title === '拓片资源库'
              ? workbenchUrl('/resources?scope=all&type=rubbing')
              : resourceWorkbenchUrl(platformCategories[p.title] || 'grotto'))}" target="_blank" rel="noopener">
              <div class="featured-thumb"><img src="${p.img}" alt="${p.title}" /></div>
              <div class="featured-body">
                <div class="featured-body-left">
                  <span class="featured-bar"></span>
                  <div>
                    <div class="featured-title">${p.title}</div>
                    <div class="featured-en">${p.sub}</div>
                  </div>
                </div>
                <span class="circle-arrow">${ICONS.arrowRight}</span>
              </div>
            </a>
          `
            )
            .join('')}
        </div>
      `;
    } else if (state.wfStage === 'research') {
      const d = DATA.workflow.research;
      bodyHTML = `
        <div class="wf-hero-split">
          <div class="wf-hero-media">
            <img src="${d.heroImg}" alt="${d.title}" />
          </div>
          <div class="wf-hero-copy">
            <span class="section-eyebrow">STAGE 03 · RESEARCH</span>
            <h2>${d.title}</h2>
            <p>${d.desc}</p>
            <div class="wf-quote-footer">科学循证 · 赋能考古与修复</div>
          </div>
        </div>
        <div class="section-title-bar">
          <span class="accent-bar"></span>
          <h3>数字技术与研究应用</h3>
          <span class="en-tag">点击卡片查看详情</span>
        </div>
        <div class="research-methods-grid">
          ${d.methods
            .map(
              (m, index) => `
              <article class="collect-card hover-parent">
                <div class="collect-thumb" style="aspect-ratio:16/10">
                  <img src="${m.img}" alt="${m.title}" />
                  <div class="collect-overlay-info">${m.desc}</div>
                </div>
                <div class="collect-foot">
                  <div style="display:flex;align-items:center;gap:9px;min-width:0">
                    <span class="featured-bar"></span>
                    <div style="min-width:0">
                      <h4 id="research-title-${index}">${m.title}</h4>
                      <span>${m.sub}</span>
                    </div>
                  </div>
                  <span class="circle-arrow">${ICONS.arrowRight}</span>
                </div>
                <button type="button" class="collect-card-opener" data-open-modal="research" data-item-id="${index}"
                  aria-haspopup="dialog" aria-labelledby="research-title-${index}"></button>
              </article>
            `
            )
            .join('')}
        </div>
      `;
    } else {
      const d = DATA.workflow.application;
      const activeCat = d.categories.find((c) => c.id === state.bodhiActiveCat) || d.categories[0];
      const allLeaves = d.categories.flatMap((c) => c.leaves.map((l) => ({ ...l, catId: c.id, catLabel: c.label })));
      const activeLeaf = state.bodhiActiveLeaf ? allLeaves.find((l) => l.id === state.bodhiActiveLeaf) : null;

      /* 5 Main Clickable Domain Medallions + 23 Organic Leaf Badges covering the ENTIRE lush canopy */
      const domainPos = {
        protection:  { left: '12%', top: '43%', delay: '1.55s' },
        research:    { left: '19%', top: '18%', delay: '2.05s' },
        showcase:    { left: '50%', top: '9%',  delay: '2.35s' },
        management:  { left: '79%', top: '17%', delay: '2.05s' },
        archaeology: { left: '88%', top: '43%', delay: '1.55s' }
      };

      const leafCoords = {
        // 保护 (4)
        'l-p1': { left: '17%', top: '54%' },
        'l-p2': { left: '25%', top: '46%' },
        'l-p3': { left: '30%', top: '56%' },
        'l-p4': { left: '36%', top: '44%' },
        // 综合研究 (4)
        'l-r1': { left: '28%', top: '24%' },
        'l-r2': { left: '18%', top: '31%' },
        'l-r3': { left: '34%', top: '34%' },
        'l-r4': { left: '34%', top: '15%' },
        // 展示·传承·活化 (7)
        'l-s1': { left: '41%', top: '19%' },
        'l-s2': { left: '43%', top: '29%' },
        'l-s3': { left: '52%', top: '29%' },
        'l-s4': { left: '50%', top: '19%' },
        'l-s5': { left: '59%', top: '19%' },
        'l-s6': { left: '61%', top: '28%' },
        'l-s7': { left: '50%', top: '38%' },
        // 管理 (4)
        'l-m1': { left: '69%', top: '22%' },
        'l-m2': { left: '67%', top: '34%' },
        'l-m3': { left: '80%', top: '27%' },
        'l-m4': { left: '77%', top: '36%' },
        // 考古 (4)
        'l-a1': { left: '65%', top: '45%' },
        'l-a2': { left: '75%', top: '47%' },
        'l-a3': { left: '71%', top: '56%' },
        'l-a4': { left: '83%', top: '55%' }
      };

      const videoSrc = state.bodhiVideoUrl || (window.LONGMEN_MEDIA?.bodhi ? './assets/bodhi-tree-growth.mp4' : '');

      bodyHTML = `
        <div class="bodhi-stage-grid">
          <div class="bodhi-video-stage ${state.bodhiGrown ? 'is-grown' : ''} ${state.bodhiVideoPlaying ? 'has-video-playing' : ''}" id="bodhiStage">
            <!-- Resting dark moonlit stone Bodhi frame -->
            <img class="bodhi-layer" src="./assets/bodhi-cg-dormant-natural-trunk.jpg" alt="龙门石窟数字化菩提树（待唤醒）" />
            <img class="bodhi-layer bodhi-layer--lit" src="./assets/bodhi-cg-bloomed-natural-trunk.jpg" alt="" />
            <canvas id="bodhiFxCanvas" class="bodhi-fx-canvas" aria-hidden="true"></canvas>
            <!-- Optional Native MP4 Video Layer (auto-plays if user imports local MP4) -->
            <video id="bodhiNativeVideo" class="bodhi-native-video" ${videoSrc ? `src="${videoSrc}"` : ''} playsinline preload="none"></video>
            <div class="bodhi-vignette"></div>

            <!-- Top Overlay Bar: Live Stage Status & Optional Local MP4 Loader -->
            <div class="bodhi-stage-topbar">
              <div class="bodhi-status-pill">
                <span class="bodhi-status-dot"></span>
                <span id="bodhiStatusText">${escapeHtml(state.bodhiPhaseText)}</span>
              </div>
              <label class="bodhi-upload-btn" title="如已有成片 MP4，可直接导入在舞台中实时预览">
                ${ICONS.play}
                <span>${state.bodhiVideoUrl ? '已载入本地视频 · 更换' : '导入视频预览 (.mp4)'}</span>
                <input id="bodhiVideoInput" type="file" accept="video/mp4,video/webm,video/quicktime" style="display:none" />
              </label>
            </div>

            <!-- 5 Main Clickable Domains + 23 Full-Canopy Leaf Badges (Bloom after particles reach leaves!) -->
            <div class="bodhi-hotspots-layer">
              ${d.categories
                .map((cat) => {
                  const dp = domainPos[cat.id];
                  const isCatActive = activeCat.id === cat.id;
                  const leavesHTML = cat.leaves
                    .map((lf, li) => {
                      const lp = leafCoords[lf.id];
                      const yNum = parseFloat(lp.top);
                      // Leaves bloom AFTER golden particles travel up the branches (2.2s -> 3.3s)
                      const delay = (0.15 + Math.max(0, (60 - yNum) / 52) * 0.95 + li * 0.04).toFixed(2);
                      const isLeafSel = activeLeaf && activeLeaf.id === lf.id;
                      return `<button class="bodhi-leaf-pill ${isCatActive ? 'in-active-cat' : ''} ${isLeafSel ? 'active' : ''}"
                        style="left:${lp.left};top:${lp.top};--hd:${delay}s"
                        data-bodhi-leaf="${lf.id}" data-bodhi-cat="${cat.id}">${lf.lines.join('')}</button>`;
                    })
                    .join('');
                  return `
                    ${leavesHTML}
                    <button class="bodhi-domain-node ${isCatActive ? 'active' : ''}"
                      style="left:${dp.left};top:${dp.top};--hd:${(parseFloat(dp.delay) - 1.1).toFixed(2)}s"
                      data-bodhi-cat-btn="${cat.id}">
                      <span class="pulse-ring"></span>
                      <span>${cat.label}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <!-- Bottom Center Root Trigger Button ("文物数字保护") -->
            <button class="bodhi-trigger-btn" data-action="trigger-bodhi">
              <span class="zh">${ICONS.spark} 文物数字保护</span>
              <span class="en">Digital Preservation of Cultural Relics · ${state.bodhiGrown ? '点击重播光粒子生长' : '点击唤醒光粒子生长'}</span>
            </button>
          </div>

          <div class="wf-hero-copy" style="justify-content:space-between;padding:24px 24px">
            <div>
              <span class="section-eyebrow">STAGE 04 · APPLICATION</span>
              <h2 style="font-size:24px;margin:8px 0 10px">${d.title}</h2>
              <p style="font-size:13px;line-height:1.8">${d.desc}</p>

              <div class="bodhi-cat-chips">
                ${d.categories
                  .map(
                    (c) => `<button class="bodhi-cat-chip ${activeCat.id === c.id ? 'active' : ''}" data-bodhi-cat-btn="${c.id}">${c.label}</button>`
                  )
                  .join('')}
              </div>

              <div class="bodhi-node-card">
                <div style="font-size:11px;letter-spacing:0.12em;color:var(--brand-gold);margin-bottom:4px">
                  ${activeLeaf ? `${activeLeaf.catLabel} · 应用叶片详情` : `五大应用枝干 · ${activeCat.en}`}
                </div>
                <h4>${activeLeaf ? activeLeaf.lines.join('') : activeCat.label}</h4>
                ${activeLeaf ? `<div style="font-family:var(--font-tech);font-size:10.5px;color:var(--ink-muted);margin-bottom:6px">${activeLeaf.en}</div>` : ''}
                <p>${activeLeaf ? activeLeaf.desc : activeCat.detail}</p>
                ${
                  !activeLeaf
                    ? `<div class="tag-cloud" style="margin-top:10px">${activeCat.leaves
                        .map((lf) => `<span class="spec-tag" style="cursor:pointer" data-bodhi-leaf="${lf.id}" data-bodhi-cat="${activeCat.id}">${lf.lines.join('')}</span>`)
                        .join('')}</div>`
                    : ''
                }
              </div>
            </div>
            <div>
              <div style="font-size:11.5px;color:var(--ink-muted);text-align:center;margin-bottom:6px">支持直接替换 <code>assets/bodhi-tree-growth.mp4</code> 播放 4K CG 成片</div>
              <div class="wf-quote-footer" style="margin-top:0">—— ${d.motto} ——</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <section class="view-stage">
        <div class="wf-stepper-bar" style="margin-top:16px">
          <div class="ribbon-label">
            <div class="ribbon-label-text">
              <h4>科研流程</h4>
              <span>Research Workflow</span>
            </div>
          </div>
          <div class="wf-stepper-items">
            ${stages
              .map(
                (s, i) => `
              ${i > 0 ? '<div class="ribbon-connector"></div>' : ''}
              <button class="wf-stage-pill ${state.wfStage === s.id ? 'active' : ''}" data-wf-stage="${s.id}">
                ${ICONS[s.icon]}
                <span>${s.zh}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
        ${bodyHTML}
      </section>
    `;
  }

  /* ---------- VIEW 3: 文物数字资源库 ---------- */
  function renderRepository() {
    const q = state.repoQuery.trim().toLowerCase();
    const showList = state.repoCategory !== null || q.length > 0;
    const filtered = DATA.repository.sampleItems.filter((item) => {
      const catOk = !state.repoCategory || item.cat === state.repoCategory;
      const qOk = !q || item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.era.toLowerCase().includes(q);
      return catOk && qOk;
    });
    const activeCatObj = DATA.repository.categories.find((c) => c.id === state.repoCategory);

    return `
      <section class="view-stage repo-stage-wrap">
        <div class="repo-ambient-backdrop" aria-hidden="true">
          <div class="repo-bg-mountains"></div>
          <div class="repo-bg-buddha"></div>
          <svg class="repo-bg-waves" viewBox="0 0 1600 220" preserveAspectRatio="none">
            <path d="M0,160 C220,70 420,190 720,130 C1020,70 1280,175 1600,110 L1600,220 L0,220 Z" fill="rgba(30,58,54,0.045)"/>
            <path d="M0,185 C290,120 560,210 910,155 C1210,108 1420,170 1600,145 L1600,220 L0,220 Z" fill="rgba(168,127,73,0.05)"/>
          </svg>
        </div>

        <div class="museum-page-header" style="position:relative;z-index:2">
          <h1>文物数字资源库</h1>
          <div class="en-sub">DIGITAL HERITAGE REPOSITORY · LONGMEN GROTTOES</div>
          <div class="ornament-rule"><span class="line"></span><span class="diamond"></span><span class="line"></span></div>
        </div>

        <div class="repo-search-bar" style="position:relative;z-index:2">
          <input id="repoSearchInput" type="text" value="${escapeHtml(state.repoQuery)}" placeholder="搜索文物资源（如：古阳洞、万佛洞、流散造像、LMGK）" />
          <button data-action="repo-search" title="检索">${ICONS.search}</button>
        </div>

        ${
          !showList
            ? `
          <div class="repo-pillars-grid" style="position:relative;z-index:2">
            ${DATA.repository.categories
              .map(
                (c) => `
              <article class="repo-pillar ${c.heightClass}" data-repo-cat="${c.id}">
                ${c.img ? `<img class="repo-pillar-bg" src="${c.img}" alt="${c.title}" />` : ''}
                <h2 class="repo-vertical-title">${c.title}</h2>
                <div class="repo-pillar-hover-pill">
                  <span>进入${c.title}</span>
                  ${ICONS.arrowRight}
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `
            : `
          <div class="repo-catalog-bar">
            <div class="section-title-bar" style="margin-bottom:0">
              <span class="accent-bar"></span>
              <h3>${activeCatObj ? activeCatObj.title : '全局检索结果'}</h3>
              <span class="en-tag">共 ${filtered.length} 条数字档案</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              ${DATA.repository.categories
                .map(
                  (c) => `
                <button class="sub-tab-btn ${state.repoCategory === c.id ? 'active' : ''}" data-repo-cat="${c.id}">${c.title}</button>
              `
                )
                .join('')}
              <button class="btn-outline" style="padding:6px 16px;font-size:12.5px" data-action="repo-reset">返回四大分类</button>
            </div>
          </div>

          <div class="repo-results-grid">
            ${
              filtered.length
                ? filtered
                    .map(
                      (item) => `
                <a class="featured-card workbench-card-link" data-item-id="${item.id}" href="${escapeHtml(resourceWorkbenchUrl(item.cat, item.id))}"
                  target="_blank" rel="noopener" title="在新标签页打开工作台资源库">
                  <div class="featured-thumb">
                    <img src="${item.img}" alt="" />
                    <span class="media-pill">${item.format}</span>
                  </div>
                  <div class="featured-body">
                    <div class="featured-body-left">
                      <span class="featured-bar"></span>
                      <div style="min-width:0">
                        <div class="featured-title">${item.name}</div>
                        <div class="featured-en">${item.id} · ${item.era} · ${item.size}</div>
                      </div>
                    </div>
                    <span class="circle-arrow">${ICONS.arrowRight}</span>
                  </div>
                </a>
              `
                    )
                    .join('')
                : `<div class="glass-panel" style="grid-column:1/-1;text-align:center;color:var(--ink-muted)">未检索到匹配的文物数字资源，请尝试其他关键词。</div>`
            }
          </div>
        `
        }
      </section>
    `;
  }

  /* ---------- VIEW 4: 数字化科研成果（三大专题 × 子页） ---------- */
  function renderOutcomes() {
    const topicKey = state.outcomeTopic;
    const subKey = state.outcomeSub;
    const topics = [
      { id: 'dispersed', zh: '流散文物复位研究', en: 'REASSEMBLY RESEARCH OF DISPERSED CULTURAL RELICS' },
      { id: 'damaged', zh: '残损文物复原研究', en: 'RESTORATION RESEARCH OF DAMAGED CULTURAL RELICS' },
      { id: 'microtrace', zh: '微痕识别', en: 'MICRO-TRACE IDENTIFICATION' }
    ];

    const subTabs =
      topicKey === 'microtrace'
        ? [
            { id: 'overview', label: '研究概况' },
            { id: 'highlights', label: '成果亮点' },
            { id: 'database', label: '智能数据库' }
          ]
        : [
            { id: 'overview', label: '研究概况' },
            { id: 'highlights', label: '成果亮点' },
            { id: 'archives', label: '数字资料' }
          ];

    let contentHTML = '';

    /* ----- 专题 1：流散文物复位研究 ----- */
    if (topicKey === 'dispersed') {
      const d = DATA.outcomes.dispersed;
      if (subKey === 'overview') {
        contentHTML = `
          <div class="wf-hero-split">
            ${sliderHTML('disp-main', d.slider.beforeImg, d.slider.afterImg, d.slider.beforeLabel, d.slider.afterLabel, d.slider.caption, 48)}
            <div class="wf-hero-copy">
              <span class="section-eyebrow">TOPIC 01 · REASSEMBLY</span>
              <h2>${d.title}</h2>
              <p>${d.overviewDesc}</p>
              <div class="wf-quote-footer">左右拖动滑块 · 对比现状与数字复原</div>
            </div>
          </div>
          <div class="process-strip">
            <div>
              <div class="section-title-bar" style="margin-bottom:4px">
                <span class="accent-bar"></span>
                <h3>研究过程</h3>
              </div>
              <div style="font-family:var(--font-tech);font-size:10.5px;letter-spacing:0.14em;color:var(--ink-muted)">RESEARCH PROCESS</div>
            </div>
            <div class="process-cards-row cols-5">
              ${d.process
                .map(
                  (p) => `
                <div class="process-mini-card">
                  <img src="${p.img}" alt="${p.zh}" />
                  <div class="process-mini-foot">
                    <div><strong>${p.zh}</strong><span>${p.en}</span></div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (subKey === 'highlights') {
        const start = state.dispersedPage;
        const visible = d.cases.slice(start, start + 4);
        contentHTML = `
          <div class="carousel-shell">
            <button class="icon-btn" data-action="disp-prev" ${start <= 0 ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}>${ICONS.chevronLeft}</button>
            <div class="carousel-grid">
              ${visible
                .map((c) => `
                  <article class="case-card">
                    <div class="case-img-box">
                      ${c.num === '05' ? `
                        <svg class="case-pair" viewBox="0 0 540 714" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${c.name}复位前后对比">
                          <svg width="270" height="714" viewBox="132 0 270 714" overflow="hidden">
                            <image href="${c.img}" width="792" height="714"/>
                          </svg>
                          <svg x="270" width="270" height="714" viewBox="587 33 140 370" preserveAspectRatio="xMidYMid slice" overflow="hidden">
                            <image href="${c.img}" width="792" height="714"/>
                          </svg>
                        </svg>` : `<img src="${c.img}" alt="${c.name}" />` }
                      <span class="case-badge-num">${c.num} / 07</span>
                      <span class="case-badge-type">${c.type}</span>
                      <div class="case-hover-drawer">${c.desc}</div>
                    </div>
                    <div class="case-meta">
                      <h4>${c.name}</h4>
                      <p>${c.loc} · ${c.type}</p>
                    </div>
                  </article>
                `)
                .join('')}
            </div>
            <button class="icon-btn" data-action="disp-next" ${start >= d.cases.length - 4 ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}>${ICONS.chevronRight}</button>
          </div>
          <div class="carousel-pagination">
            <div class="dot-list">
              ${[0, 1, 2, 3]
                .map((p) => `<button class="page-dot ${state.dispersedPage === p ? 'active' : ''}" data-disp-page="${p}"></button>`)
                .join('')}
            </div>
            <span style="font-family:var(--font-tech);font-size:12.5px;color:var(--ink-muted)">鼠标悬停卡片查看项目说明 · 当前展示 0${start + 1}–0${start + 4} / 07 项案例</span>
          </div>
        `;
      } else {
        contentHTML = `
          <div class="archive-grid">
            ${d.archives
              .map(
                (a) => `
              <article class="archive-card ${a.wide ? 'span-2' : ''} ${a.tall ? 'row-2' : ''}" data-open-modal="disp-arc" data-item-id="${a.id}">
                <div class="archive-thumb">
                  <img src="${a.thumb || a.img}" alt="${a.title}" loading="lazy" decoding="async" />
                  <span class="media-pill">${a.tag}</span>
                </div>
                <div class="archive-label">
                  <span>${a.title}</span>
                  <span style="font-size:11px;color:var(--brand-gold);font-family:var(--font-tech)">${a.era}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      }
    }

    /* ----- 专题 2：残损文物复原研究 ----- */
    else if (topicKey === 'damaged') {
      const d = DATA.outcomes.damaged;
      if (subKey === 'overview') {
        contentHTML = `
          <div class="wf-hero-split">
            <div class="wf-hero-media" style="max-height:385px">
              <img src="${d.heroImg}" alt="${d.heroCaption}" />
              <div class="compare-caption">${d.heroCaption}</div>
            </div>
            <div class="wf-hero-copy">
              <span class="section-eyebrow">TOPIC 02 · RESTORATION</span>
              <h2>${d.title}</h2>
              <p>${d.overviewDesc}</p>
              <div class="wf-quote-footer">形体塑型 · 矿物质色彩科学重现</div>
            </div>
          </div>
          <div class="process-strip">
            <div>
              <div class="section-title-bar" style="margin-bottom:4px">
                <span class="accent-bar"></span>
                <h3>研究过程</h3>
              </div>
              <div style="font-family:var(--font-tech);font-size:10.5px;letter-spacing:0.14em;color:var(--ink-muted)">RESEARCH PROCESS</div>
            </div>
            <div class="process-cards-row cols-5">
              ${d.process
                .map(
                  (p) => `
                <div class="process-mini-card">
                  <img src="${p.img}" alt="${p.zh}" />
                  <div class="process-mini-foot">
                    <div><strong>${p.zh}</strong><span>${p.en}</span></div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (subKey === 'highlights') {
        contentHTML = `
          <div class="dual-highlight-grid">
            ${d.highlights
              .map(
                (h, idx) => `
              <article class="dual-highlight-card">
                <div class="dual-slider-stage" style="background:${h.bg || 'var(--bg-recessed)'}">
                  <div class="dual-slider-frame" style="aspect-ratio:${h.aspect || '1 / 1'}">
                    ${sliderHTML('dmg-hl-' + idx, h.beforeImg, h.afterImg, '文物现状', '数字复原', '', h.initialSplit || 50)}
                  </div>
                </div>
                <div style="display:flex;flex-direction:column;justify-content:center;padding:8px 4px">
                  <span class="section-eyebrow">CASE 0${idx + 1}</span>
                  <h3 style="font-family:var(--font-serif);font-size:18px;letter-spacing:0.03em;color:var(--brand-primary);margin:10px 0 6px;line-height:1.4">${h.title}</h3>
                  <div style="font-family:var(--font-tech);font-size:10.5px;letter-spacing:0.08em;color:var(--brand-gold);margin-bottom:14px">${h.en}</div>
                  <p style="font-size:13.2px;line-height:1.85;color:var(--ink-secondary)">${h.desc}</p>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      } else {
        contentHTML = `
          <div class="archive-grid restoration-archives">
            ${d.archives
              .map(
                (a) => `
              <article class="archive-card" data-open-modal="dmg-arc" data-item-id="${a.id}">
                <div class="archive-thumb">
                  <img src="${a.img}" alt="${a.title}" decoding="async" />
                </div>
                <div class="archive-label">
                  <span>${a.title}</span>
                  <span class="media-pill">${a.video ? ICONS.play : ''} ${a.type}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      }
    }

    /* ----- 专题 3：微痕识别 ----- */
    else {
      const d = DATA.outcomes.microtrace;
      if (subKey === 'overview') {
        contentHTML = `
          <div class="wf-hero-split">
            ${sliderHTML('micro-main', d.slider.beforeImg, d.slider.afterImg, d.slider.beforeLabel, d.slider.afterLabel, d.slider.caption, 48)}
            <div class="wf-hero-copy">
              <span class="section-eyebrow">TOPIC 03 · MICRO-TRACE IDENTIFICATION</span>
              <h2>微痕识别</h2>
              <p>${d.overviewDesc}</p>
              <div class="wf-quote-footer">全光影采录 · 全细节立体成像 · 三维扫描</div>
            </div>
          </div>
          <div class="process-strip">
            <div>
              <div class="section-title-bar" style="margin-bottom:4px">
                <span class="accent-bar"></span>
                <h3>研究过程</h3>
              </div>
              <div style="font-family:var(--font-tech);font-size:10.5px;letter-spacing:0.14em;color:var(--ink-muted)">RESEARCH PROCESS</div>
            </div>
            <div class="process-cards-row cols-4">
              ${d.process
                .map(
                  (p) => `
                <div class="process-mini-card">
                  <img src="${p.img}" alt="${p.zh}" />
                  <div class="process-mini-foot">
                    <div><strong>${p.zh}</strong><span>${p.en}</span></div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      } else if (subKey === 'highlights') {
        contentHTML = `
          <div class="micro-grid">
            ${d.specimens
              .map(
                (sp, idx) => `
              <article class="micro-card" style="grid-area:${sp.tile}">
                ${sliderHTML('mt-card-' + idx, sp.left, sp.right, '', '', '', 50)}
                <button type="button" class="micro-card-foot" data-open-modal="micro-sp" data-item-id="${idx}" aria-label="放大对比：${sp.title}">
                  <strong>${sp.title}</strong>
                  <span class="circle-arrow">${ICONS.arrowRight}</span>
                </button>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      } else {
        const pq = state.patternQuery.trim().toLowerCase();
        const motifs = d.patternMotifs.filter((m) => !pq || m.name.toLowerCase().includes(pq) || m.cave.toLowerCase().includes(pq));
        contentHTML = `
          <div class="pattern-db-shell">
            <div class="pattern-db-topbar">
              <div style="display:flex;align-items:center;gap:14px">
                <img src="./assets/logo-light.png" alt="龙门石窟研究院" style="height:28px" />
                <span style="width:1px;height:18px;background:rgba(203,176,130,0.3)"></span>
                <span style="font-family:var(--font-serif);font-size:15px;letter-spacing:0.08em;color:#FAF6EE">浅浮雕纹饰图案数据集</span>
              </div>
              <div class="pattern-db-nav">
                ${['首页', '总览', '时间轴', '相似度', '关于']
                  .map((nav) => `<button class="${state.patternNav === nav ? 'active' : ''}" data-pattern-nav="${nav}">${nav}</button>`)
                  .join('')}
              </div>
              <div style="font-size:12px;color:var(--brand-gold-bright);letter-spacing:0.06em">龙门石窟研究院</div>
            </div>
            <div class="pattern-db-hero">
              <span class="hero-badge" style="margin-bottom:14px">INTELLIGENT PATTERN DATABASE</span>
              <h2>纹饰图案数据库</h2>
              <p>基于亚毫米级光度立体三维微痕模型构建 · 支持跨洞窟以图搜纹与时代脉络检索</p>
              <div class="pattern-search">
                <input id="patternSearchInput" type="text" value="${escapeHtml(state.patternQuery)}" placeholder="搜索龙门石窟文物、洞窟、纹饰名称（如：莲花、忍冬、礼佛）..." />
                <button data-action="pattern-search">检索纹饰</button>
              </div>
            </div>
            <div class="pattern-motifs-grid">
              ${motifs
                .map(
                  (m, idx) => `
                <div class="motif-card" data-open-modal="motif" data-item-id="${idx}">
                  <img src="${m.img}" alt="${m.name}" />
                  <div class="motif-card-info">
                    <strong>${m.name}</strong>
                    <span>${m.cave} · 识别置信度 ${m.similarity}</span>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;
      }
    }

    return `
      <section class="view-stage">
        <div class="topic-tabs-bar">
          ${topics
            .map(
              (t) => `
            <button class="topic-tab-btn ${topicKey === t.id ? 'active' : ''}" data-outcome-topic="${t.id}">
              <span class="zh">${t.zh}</span>
              ${t.en ? `<span class="en">${t.en}</span>` : ''}
            </button>
          `
            )
            .join('')}
        </div>

        <div class="sub-tabs-row">
          ${subTabs
            .map(
              (st, idx) => `
            ${idx > 0 ? '<span class="sub-tab-sep"></span>' : ''}
            <button class="sub-tab-btn ${subKey === st.id ? 'active' : ''}" data-outcome-sub="${st.id}">${st.label}</button>
          `
            )
            .join('')}
        </div>

        ${contentHTML}
      </section>
    `;
  }

  /* ---------- VIEW 5: 数字资产管理与安全（数据使用7步 / 版本溯源 / 存储备份） ---------- */
  function renderSecurity() {
    let bodyHTML = '';

    if (state.secTab === 'usage') {
      const steps = [
        { num: 1, title: '选择数据', sub: '检索待调用资源', icon: 'image' },
        { num: 2, title: '确定用途', sub: '填报使用场景', icon: 'fileText' },
        { num: 3, title: '数据加工', sub: '适用级别与水印', icon: 'settings' },
        { num: 4, title: '使用审批', sub: '内部审核流转', icon: 'userCheck' },
        { num: 5, title: '下载', sub: '授权文件获取', icon: 'download' },
        { num: 6, title: '使用完成', sub: '成效与处置登记', icon: 'checkCircle' },
        { num: 7, title: '归档', sub: '全链路入库留痕', icon: 'archive' }
      ];
      const chosenAsset = DATA.security.selectableAssets[state.usageAssetIdx] || DATA.security.selectableAssets[1];

      let stepBody = '';
      if (state.usageStep === 1) {
        const uq = state.usageQuery.trim().toLowerCase();
        const filteredAssets = DATA.security.selectableAssets
          .map((a, i) => ({ ...a, origIdx: i }))
          .filter((a) => !uq || a.name.toLowerCase().includes(uq) || a.id.toLowerCase().includes(uq) || a.spec.toLowerCase().includes(uq));
        stepBody = `
          <div class="sec-search-row">
            <div class="section-title-bar" style="margin-bottom:0">
              <span class="accent-bar"></span>
              <h3>① 选择数据</h3>
              <span class="en-tag">搜索并选择需要申请调用的文物数字资源</span>
            </div>
            <div class="sec-search-bar" style="max-width:440px">
              <input id="usageSearchInput" type="text" value="${escapeHtml(state.usageQuery)}" placeholder="搜索文物资源名称或编号（如：宾阳、飞天、LMGK）" />
              <button data-action="usage-search">${ICONS.search} 查询</button>
            </div>
          </div>
          <div class="selectable-asset-grid">
            ${
              filteredAssets.length
                ? filteredAssets
                    .map(
                      (a) => `
              <div class="select-asset-card ${state.usageAssetIdx === a.origIdx ? 'selected' : ''}" data-select-asset="${a.origIdx}">
                <img src="${a.img}" alt="${a.name}" />
                <span class="select-check">${ICONS.check}</span>
                <div class="select-asset-caption">
                  <span>${a.name}</span>
                  <small>${a.id}</small>
                </div>
              </div>
            `
                    )
                    .join('')
                : `<div style="grid-column:1/-1;padding:34px;text-align:center;color:var(--ink-muted);background:var(--bg-surface);border-radius:var(--radius-md);border:1px solid var(--border-hairline)">未找到匹配“${escapeHtml(state.usageQuery)}”的文物数字资源，请清空或更换关键词。</div>`
            }
          </div>
          <div style="display:flex;justify-content:flex-end">
            <button class="btn-primary" data-usage-step="2">下一步：确定用途 ${ICONS.arrowRight}</button>
          </div>
        `;
      } else if (state.usageStep === 2) {
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>② 确定用途</h3>
            <span class="en-tag">填写使用单位、项目背景与授权周期</span>
          </div>
          <div class="form-split">
            <div class="selected-preview-box">
              <div class="box-head">已选资源</div>
              <img src="${chosenAsset.img}" alt="${chosenAsset.name}" />
              <div class="box-foot">
                <strong style="display:block;color:var(--ink-primary);margin-bottom:3px">${chosenAsset.name}</strong>
                <span style="font-size:12px;color:var(--ink-muted)">${chosenAsset.spec}</span>
              </div>
            </div>
            <div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用用途<span class="req">*</span></div>
                <div class="radio-group">
                  ${['科研研究', '展览展示', '出版传播', '媒体宣传', '其他']
                    .map((opt) => `<button class="radio-chip ${state.usagePurpose === opt ? 'active' : ''}" data-usage-purpose="${opt}">${opt}</button>`)
                    .join('')}
                </div>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用单位<span class="req">*</span></div>
                <input class="luxury-input" data-bind="usageOrg" value="${escapeHtml(state.usageOrg)}" />
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用项目<span class="req">*</span></div>
                <input class="luxury-input" data-bind="usageProject" value="${escapeHtml(state.usageProject)}" />
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用说明<span class="req">*</span></div>
                <textarea class="luxury-textarea" rows="2" data-bind="usageNote">${escapeHtml(state.usageNote)}</textarea>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用期限<span class="req">*</span></div>
                <div style="display:flex;align-items:center;gap:12px">
                  <input class="luxury-input" type="date" data-bind="usageStart" value="${escapeHtml(state.usageStart)}" />
                  <span style="color:var(--ink-muted)">至</span>
                  <input class="luxury-input" type="date" data-bind="usageEnd" value="${escapeHtml(state.usageEnd)}" />
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:16px">
                <button class="btn-outline" data-usage-step="1">← 上一步</button>
                <button class="btn-primary" data-usage-step="3">下一步：数据加工 ${ICONS.arrowRight}</button>
              </div>
            </div>
          </div>
        `;
      } else if (state.usageStep === 3) {
        const positions = [
          { id: 'wm-tl', label: '左上' },
          { id: 'wm-tr', label: '右上' },
          { id: 'wm-bl', label: '左下' },
          { id: 'wm-br', label: '右下' },
          { id: 'wm-center', label: '居中' }
        ];
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>③ 数据加工</h3>
            <span class="en-tag">生成适用级别资源版本与数字版权水印（实时预览）</span>
          </div>
          <div class="form-split" style="grid-template-columns:1.1fr 1.25fr">
            <div class="selected-preview-box">
              <div class="box-head">实时加工预览 · ${state.usageVersionMode === 'watermark' ? '适用级水印版' : '基础展示版'}</div>
              <div class="watermark-stage" style="border:none;border-radius:0">
                <img src="${chosenAsset.img}" alt="${chosenAsset.name}" style="height:218px" />
                ${
                  state.usageVersionMode === 'watermark'
                    ? `<div class="watermark-overlay-text ${state.usageWatermarkPos}">${escapeHtml(state.usageWatermarkText || '龙门石窟 · 讲解用')}</div>`
                    : ''
                }
              </div>
              <div class="box-foot" style="display:flex;justify-content:space-between">
                <span>输出规格：${state.usageSpec}</span>
                <span style="color:var(--brand-gold)">数字暗水印已自动嵌入</span>
              </div>
            </div>

            <div>
              <div class="luxury-form-row">
                <div class="form-pill-label">输出版本</div>
                <div class="radio-group">
                  <button class="radio-chip ${state.usageVersionMode === 'basic' ? 'active' : ''}" data-wm-mode="basic">基础版（用于馆内研究）</button>
                  <button class="radio-chip ${state.usageVersionMode === 'watermark' ? 'active' : ''}" data-wm-mode="watermark">水印版（用于来访讲解展示）</button>
                </div>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">图片规格</div>
                <select class="luxury-select" data-bind="usageSpec">
                  ${['高清（1920×1080）', '超清 4K（3840×2160）', '科研级原图（6000×4000）']
                    .map((s) => `<option ${state.usageSpec === s ? 'selected' : ''}>${s}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">水印内容</div>
                <input class="luxury-input" data-bind-live="usageWatermarkText" value="${escapeHtml(state.usageWatermarkText)}" />
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">水印位置</div>
                <div class="radio-group">
                  ${positions
                    .map((p) => `<button class="radio-chip ${state.usageWatermarkPos === p.id ? 'active' : ''}" data-wm-pos="${p.id}">${p.label}</button>`)
                    .join('')}
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:20px">
                <button class="btn-outline" data-usage-step="2">← 上一步</button>
                <button class="btn-primary" data-usage-step="4">下一步：使用审批 ${ICONS.arrowRight}</button>
              </div>
            </div>
          </div>
        `;
      } else if (state.usageStep === 4) {
        const ok = state.usageApproved;
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>④ 使用审批</h3>
            <span class="en-tag">对所选资源的使用申请进行内部多级审核，审核通过后可授权下载</span>
          </div>
          <div class="form-split">
            <div class="selected-preview-box">
              <div class="box-head">申请资源摘要</div>
              <img src="${chosenAsset.img}" alt="${chosenAsset.name}" />
              <div class="box-foot">
                <strong style="display:block;color:var(--ink-primary);margin-bottom:5px">${chosenAsset.name}</strong>
                <div style="font-size:12px;color:var(--ink-secondary);line-height:1.6">用途：${state.usagePurpose} · ${escapeHtml(state.usageOrg)}<br/>规格：${state.usageSpec}</div>
              </div>
            </div>
            <div style="padding:18px 22px;border-radius:var(--radius-md);background:var(--bg-surface);border:1px solid var(--border-hairline)">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="font-family:var(--font-serif);font-size:16px;color:var(--brand-primary)">内部审批流转进度</strong>
                <span class="${ok ? 'status-badge-ok' : 'meta-pill-tag'}">${ok ? '✓ 审批已通过' : '审核流转中'}</span>
              </div>
              <div class="approval-track">
                <div class="approval-node done">
                  <div class="approval-circle">${ICONS.fileText}</div>
                  <strong style="display:block;font-size:13.5px">申请提交</strong>
                  <small style="color:var(--ink-muted)">已提交 · 10:24</small>
                </div>
                <div class="approval-node ${ok ? 'done' : 'current'}">
                  <div class="approval-circle">${ICONS.userCheck}</div>
                  <strong style="display:block;font-size:13.5px">部门审核</strong>
                  <small style="color:var(--ink-muted)">${ok ? '已通过 · 10:38' : '审核中'}</small>
                </div>
                <div class="approval-node ${ok ? 'done' : ''}">
                  <div class="approval-circle">${ICONS.shield}</div>
                  <strong style="display:block;font-size:13.5px">资源管理审核</strong>
                  <small style="color:var(--ink-muted)">${ok ? '已通过 · 10:44' : '待审核'}</small>
                </div>
                <div class="approval-node ${ok ? 'done' : ''}">
                  <div class="approval-circle">${ICONS.checkCircle}</div>
                  <strong style="display:block;font-size:13.5px">审批结果</strong>
                  <small style="color:var(--ink-muted)">${ok ? '准予授权下载' : '待确定'}</small>
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:24px">
                <button class="btn-outline" data-usage-step="3">← 上一步</button>
                ${
                  !ok
                    ? `<button class="btn-primary" data-action="simulate-approve">模拟审批通过 ${ICONS.check}</button>`
                    : `<button class="btn-primary" data-usage-step="5">下一步：授权下载 ${ICONS.arrowRight}</button>`
                }
              </div>
            </div>
          </div>
        `;
      } else if (state.usageStep === 5) {
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>⑤ 下载</h3>
            <span class="en-tag">授权版本已生成并完成数字水印签发</span>
          </div>
          <div style="display:grid;grid-template-columns:280px 1fr 220px;gap:24px;align-items:center;padding:18px;border-radius:var(--radius-md);background:var(--bg-surface);border:1px solid var(--border-hairline)">
            <img src="${chosenAsset.img}" alt="${chosenAsset.name}" style="width:100%;height:175px;object-fit:cover;border-radius:var(--radius-sm)" />
            <div style="display:grid;gap:10px">
              <div class="ledger-kv"><span>申请用途</span><strong>${state.usagePurpose}（${escapeHtml(state.usageOrg)}）</strong></div>
              <div class="ledger-kv"><span>审批状态</span><strong style="color:var(--status-ok)">✓ 已通过全部内部审批</strong></div>
              <div class="ledger-kv"><span>生成版本</span><strong>V2.1（适用级）</strong></div>
              <div class="ledger-kv"><span>图片规格</span><strong>${state.usageSpec}</strong></div>
              <div class="ledger-kv"><span>水印信息</span><strong>含水印（${escapeHtml(state.usageWatermarkText)}）</strong></div>
            </div>
            <div style="text-align:center">
              <button class="btn-primary" style="width:100%;padding:14px 20px" data-action="simulate-download">
                ${ICONS.download}
                <span>${state.usageDownloaded ? '已下载归档包 ✓' : '下载授权文件'}</span>
              </button>
              <div style="font-size:11.5px;color:var(--ink-muted);margin-top:8px">单次授权下载 · 自动记录审计日志</div>
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:18px">
            <button class="btn-outline" data-usage-step="4">← 上一步</button>
            <button class="btn-primary" data-usage-step="6">下一步：使用完成 ${ICONS.arrowRight}</button>
          </div>
        `;
      } else if (state.usageStep === 6) {
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>⑥ 使用完成登记表</h3>
            <span class="en-tag">登记应用成效与到期数据合规处置方式</span>
          </div>
          <div class="form-split">
            <div class="selected-preview-box">
              <div class="box-head">已用资源信息</div>
              <img src="${chosenAsset.img}" alt="${chosenAsset.name}" />
              <div class="box-foot">
                <strong style="display:block;color:var(--ink-primary);margin-bottom:4px">${chosenAsset.name}</strong>
                <div style="font-size:12px;color:var(--ink-secondary)">单位：${escapeHtml(state.usageOrg)}</div>
              </div>
            </div>
            <div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用结果<span class="req">*</span></div>
                <textarea class="luxury-textarea" rows="2" data-bind="usageResult">${escapeHtml(state.usageResult)}</textarea>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">完成时间<span class="req">*</span></div>
                <input class="luxury-input" type="date" value="2025-12-31" />
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">处置方式<span class="req">*</span></div>
                <div class="radio-group">
                  ${['销毁', '归还', '其他']
                    .map((d) => `<button class="radio-chip ${state.usageDisposal === d ? 'active' : ''}" data-usage-disposal="${d}">${d}</button>`)
                    .join('')}
                </div>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">证明材料</div>
                <div style="padding:10px 14px;border:1px dashed var(--border-gold);border-radius:var(--radius-xs);background:var(--bg-surface-soft);font-size:12.5px;color:var(--brand-primary)">
                  已附：使用完成证明材料.pdf（1.2 MB） · 支持 PDF / JPG / PNG
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:16px">
                <button class="btn-outline" data-usage-step="5">← 上一步</button>
                <button class="btn-primary" data-usage-step="7">下一步：正式归档 ${ICONS.arrowRight}</button>
              </div>
            </div>
          </div>
        `;
      } else {
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>⑦ 归档</h3>
            <span class="en-tag">全流程电子凭证已写入数据资产安全账本</span>
          </div>
          <div class="archive-ledger-grid">
            <div class="ledger-card">
              <h4>申请信息</h4>
              <div class="ledger-kv"><span>申请编号</span><strong>DSA-202501180026</strong></div>
              <div class="ledger-kv"><span>使用单位</span><strong>${escapeHtml(state.usageOrg)}</strong></div>
              <div class="ledger-kv"><span>使用用途</span><strong>${state.usagePurpose}</strong></div>
              <div class="ledger-kv"><span>数据资源</span><strong>${chosenAsset.id}</strong></div>
              <div class="ledger-kv"><span>申请时间</span><strong>2025-01-18 10:24</strong></div>
            </div>
            <div class="ledger-card">
              <h4>加工版本及水印</h4>
              <img src="${chosenAsset.img}" style="width:100%;height:94px;object-fit:cover;border-radius:6px;margin-bottom:10px" />
              <div class="ledger-kv"><span>加工版本</span><strong>适用级 · V1.0</strong></div>
              <div class="ledger-kv"><span>水印状态</span><strong>已添加（${escapeHtml(state.usageWatermarkText)}）</strong></div>
            </div>
            <div class="ledger-card">
              <h4>审批与下载记录</h4>
              <div class="ledger-kv"><span>提交申请</span><strong>10:24</strong></div>
              <div class="ledger-kv"><span>部门审核</span><strong>10:38 通过</strong></div>
              <div class="ledger-kv"><span>审批签发</span><strong>10:46 通过</strong></div>
              <div class="ledger-kv" style="padding-top:8px;border-top:1px solid var(--border-hairline)"><span>下载记录</span><strong>10:50 · 1 次</strong></div>
            </div>
            <div class="ledger-card">
              <h4>使用完成记录</h4>
              <div class="ledger-kv"><span>使用结果</span><strong>达到预期展示效果</strong></div>
              <div class="ledger-kv"><span>完成时间</span><strong>2025-01-18 11:30</strong></div>
              <div class="ledger-kv"><span>数据处置</span><strong>${state.usageDisposal}</strong></div>
              <div class="ledger-kv"><span>证明材料</span><strong>证明材料.pdf</strong></div>
            </div>
            <div class="ledger-card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:var(--bg-recessed)">
              <div style="width:52px;height:52px;border-radius:50%;background:var(--brand-primary);color:var(--brand-gold-bright);display:flex;align-items:center;justify-content:center;margin-bottom:12px">
                ${ICONS.check}
              </div>
              <strong style="font-family:var(--font-serif);font-size:18px;color:var(--brand-primary);margin-bottom:6px">归档完成</strong>
              <p style="font-size:12px;color:var(--ink-muted);margin-bottom:16px">本次数据使用申请已完成归档，版本文件与审计日志已永久入库。</p>
              <button class="btn-primary" style="padding:9px 20px;font-size:13px" data-action="usage-restart">重新演示流程</button>
            </div>
          </div>
        `;
      }

      bodyHTML = `
        <div class="glass-panel">
          <div style="font-size:13.5px;color:var(--ink-secondary);display:flex;align-items:center;gap:8px">
            <span style="width:3px;height:14px;background:var(--brand-gold);display:inline-block;border-radius:2px"></span>
            <span>请按七步合规流程选择文物数字资源并填报使用信息，支持点击任意步骤节点自由预览。</span>
          </div>
          <div class="seven-stepper">
            ${steps
              .map(
                (s) => `
              <div class="step-chevron ${state.usageStep === s.num ? 'active' : state.usageStep > s.num ? 'completed' : ''}" data-usage-step="${s.num}">
                <span class="step-num-badge">${s.num}</span>
                <div class="step-chevron-icon">${ICONS[s.icon]}</div>
                <div class="step-chevron-title">${s.title}</div>
                <div class="step-chevron-sub">${s.sub}</div>
              </div>
            `
              )
              .join('')}
          </div>
          ${stepBody}
        </div>
      `;
    } else if (state.secTab === 'trace') {
      const rec = DATA.security.traceabilityRecords[state.traceIdx] || DATA.security.traceabilityRecords[0];
      bodyHTML = `
        <div class="glass-panel">
          <div style="padding-bottom:14px;margin-bottom:16px;border-bottom:1px solid var(--border-hairline)">
            <div class="sec-search-row" style="margin-bottom:0">
              <div style="font-size:13.5px;color:var(--ink-secondary)">输入资源名称或编号，查询该数字资源的版本演化、处理记录与使用去向。</div>
              <div class="sec-search-bar" style="max-width:460px">
                <input id="traceSearchInput" type="text" value="${escapeHtml(state.traceQuery)}" placeholder="请输入资源名称或编号（如：LY-DEM-001、古阳洞、奉先寺）" />
                <button data-action="trace-search">${ICONS.search} 查询</button>
              </div>
            </div>
            <div class="sec-quick-hints">
              <span>快速检索示例：</span>
              ${DATA.security.traceabilityRecords
                .map(
                  (r, i) => `<button class="sec-hint-link ${state.traceIdx === i ? 'active' : ''}" data-trace-idx="${i}">${r.id} · ${r.name}</button>`
                )
                .join('')}
            </div>
          </div>
          <div class="form-split" style="grid-template-columns:340px 1fr">
            <div class="selected-preview-box">
              <div class="box-head">资源基本信息</div>
              <img src="${rec.img}" alt="${rec.name}" style="height:170px" />
              <div class="box-foot" style="display:grid;gap:8px">
                <strong style="font-family:var(--font-serif);font-size:17px;color:var(--brand-primary);margin-bottom:2px">${rec.name}</strong>
                <div class="ledger-kv"><span>资源编号</span><strong>${rec.id}</strong></div>
                <div class="ledger-kv"><span>资源类型</span><strong>${rec.type}</strong></div>
                <div class="ledger-kv"><span>资源格式</span><strong>${rec.format}</strong></div>
                <div class="ledger-kv"><span>当前版本</span><strong style="color:var(--brand-gold)">${rec.version}</strong></div>
                <div class="ledger-kv"><span>更新时间</span><strong>${rec.updated}</strong></div>
                <div style="padding-top:8px;border-top:1px solid var(--border-hairline);font-size:12.5px;line-height:1.7;color:var(--ink-secondary)">${rec.desc}</div>
              </div>
            </div>
            <div>
              <div class="section-title-bar">
                <span class="accent-bar"></span>
                <h3>全流程记录</h3>
                <span class="en-tag">IMMUTABLE AUDIT TRAIL</span>
              </div>
              <table class="luxury-table">
                <thead>
                  <tr><th>时间</th><th>操作类型</th><th>处理人员</th><th>操作内容</th></tr>
                </thead>
                <tbody>
                  ${rec.logs
                    .map(
                      (l) => `
                    <tr>
                      <td style="font-family:var(--font-tech);white-space:nowrap">${l.date}</td>
                      <td><span class="meta-pill-tag">${l.type}</span></td>
                      <td style="font-weight:500;color:var(--ink-primary)">${l.actor}</td>
                      <td>${l.content}</td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else {
      const b = DATA.security.backupAssets[state.backupIdx] || DATA.security.backupAssets[0];
      bodyHTML = `
        <div class="glass-panel">
          <div style="padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid var(--border-hairline)">
            <div class="sec-search-row" style="margin-bottom:0">
              <div style="font-size:13.5px;color:var(--ink-secondary)">存储备份查询：展示数字资源的主存储、本地加密与异地容灾实时状态。</div>
              <div class="sec-search-bar" style="max-width:460px">
                <input id="backupSearchInput" type="text" value="${escapeHtml(state.backupQuery)}" placeholder="请输入资源名称或编号（如：LMGK-IMG-0001、古阳洞、万佛洞）" />
                <button data-action="backup-search">${ICONS.search} 查询</button>
              </div>
            </div>
            <div class="sec-quick-hints">
              <span>快速检索示例：</span>
              ${DATA.security.backupAssets
                .map(
                  (item, i) => `<button class="sec-hint-link ${state.backupIdx === i ? 'active' : ''}" data-backup-idx="${i}">${item.id} · ${item.name}</button>`
                )
                .join('')}
            </div>
          </div>

          <div style="display:grid;grid-template-columns:240px 1fr;gap:20px;align-items:center;padding:14px 16px;border-radius:var(--radius-md);background:var(--bg-surface);border:1px solid var(--border-hairline);margin-bottom:14px">
            <img src="${b.img}" alt="${b.name}" style="width:100%;height:122px;object-fit:cover;border-radius:var(--radius-sm)" />
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px 32px">
              <div class="ledger-kv"><span>资源名称</span><strong>${b.name}</strong></div>
              <div class="ledger-kv"><span>资源编号</span><strong style="font-family:var(--font-tech)">${b.id}</strong></div>
              <div class="ledger-kv"><span>所属项目</span><strong>${b.project}</strong></div>
              <div class="ledger-kv"><span>入库时间</span><strong style="font-family:var(--font-tech)">${b.ingested}</strong></div>
              <div class="ledger-kv"><span>文件大小</span><strong style="font-family:var(--font-tech)">${b.size}</strong></div>
              <div class="ledger-kv"><span>文件格式 / 版本</span><strong>${b.format} · ${b.version}</strong></div>
            </div>
          </div>

          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>三级存储与异地容灾记录</h3>
            <span class="en-tag">3-2-1 HERITAGE DISASTER RECOVERY</span>
          </div>
          <table class="luxury-table">
            <thead>
              <tr><th>类型</th><th>存储位置</th><th>存储介质</th><th>存储时间</th><th>健康状态</th><th>管理人员</th></tr>
            </thead>
            <tbody>
              ${b.records
                .map(
                  (r) => `
                <tr>
                  <td><span class="meta-pill-tag">${r.tier}</span></td>
                  <td style="font-weight:500;color:var(--ink-primary)">${r.location}</td>
                  <td>${r.media}</td>
                  <td style="font-family:var(--font-tech)">${r.time}</td>
                  <td><span class="status-badge-ok">${ICONS.check} ${r.status}</span></td>
                  <td>${r.admin}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <section class="view-stage">
        <div class="museum-page-header">
          <h1>数字资产管理与安全</h1>
          <div class="en-sub">DIGITAL ASSET GOVERNANCE · TRACEABILITY · DISASTER RECOVERY</div>
          <div class="ornament-rule"><span class="line"></span><span class="diamond"></span><span class="line"></span></div>
        </div>

        <div class="security-mode-switch">
          <button class="sec-mode-btn ${state.secTab === 'usage' ? 'active' : ''}" data-sec-tab="usage">${ICONS.layers} 数据使用</button>
          <button class="sec-mode-btn ${state.secTab === 'trace' ? 'active' : ''}" data-sec-tab="trace">${ICONS.gitBranch} 版本溯源</button>
          <button class="sec-mode-btn ${state.secTab === 'backup' ? 'active' : ''}" data-sec-tab="backup">${ICONS.database} 存储备份</button>
        </div>

        ${bodyHTML}
        ${theme === 'portal' && state.secTab === 'usage' ? '<div class="usage-art" aria-hidden="true"></div>' : ''}
      </section>
    `;
  }

  /* ---------- Modals & AI Drawer ---------- */
  let modalOpener = null;

  function closeDetailModal() {
    const opener = modalOpener;
    const kind = opener?.dataset.openModal;
    const id = opener?.dataset.itemId;
    state.modalData = null;
    render();
    const target = opener?.isConnected ? opener : kind && id !== undefined
      ? document.querySelector(`[data-open-modal="${CSS.escape(kind)}"][data-item-id="${CSS.escape(id)}"]`) : null;
    target?.focus({ preventScroll: true });
    modalOpener = null;
  }

  function renderModal() {
    if (!state.modalData) return '';
    const m = state.modalData;
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card${m.workflow ? ' modal-card--workflow' : ''}" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title" aria-describedby="detail-modal-description">
          <div class="modal-head">
            <h3 id="detail-modal-title">${m.title}</h3>
            <button type="button" class="modal-close" aria-label="关闭弹窗" data-action="close-modal">${ICONS.close}</button>
          </div>
          ${m.workflow ? `
          <div class="modal-body workflow-detail">
            <div class="workflow-detail-media"><img src="${escapeHtml(m.img)}" alt="${escapeHtml(m.title)}" /></div>
            <div class="workflow-detail-copy">
              <span class="section-eyebrow">${m.workflow === 'collect' ? '采集资料卡 · COLLECTION' : '研究资料卡 · RESEARCH'}</span>
              <h4>${escapeHtml(m.meta)}</h4>
              <p id="detail-modal-description">${escapeHtml(m.desc)}</p>
            </div>
          </div>
          ` : `
          <div class="modal-body">
            ${m.help ? `
              <dl class="home-help-list" id="detail-modal-description">
                <dt>科研工具</dt><dd>打开科研流程，查看采集、建库、研究和应用。</dd>
                <dt>数据服务</dt><dd>前往工作台资源库，搜索文物资料与项目成果。</dd>
                <dt>项目协同</dt><dd>前往工作台项目管理，查看项目进度和任务。</dd>
                <dt>AI 助手</dt><dd>从页眉打开助手，咨询平台功能和科研流程。</dd>
              </dl>
            ` : `
            ${
              m.video
                ? `<video controls playsinline preload="metadata" poster="${m.img}" src="${m.video}" style="width:100%;max-height:54vh;background:#111;margin-bottom:16px"></video>`
                : m.compare
                ? `<div style="height:400px;margin-bottom:18px">${sliderHTML('modal-cmp', m.left, m.right, '常规原貌', '微痕增强', m.sub, 50)}</div>`
                : `<img src="${m.img}" alt="${m.title}" style="width:100%;max-height:${m.lightBg ? '54vh' : '420px'};object-fit:contain;background:${m.lightBg ? 'white' : 'var(--bg-stage-dark)'};border-radius:var(--radius-md);margin-bottom:18px" />`
            }
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span class="meta-pill-tag">${m.meta || '龙门石窟文物数据底座 · 归档数字资源'}</span>
              <span style="font-family:var(--font-tech);font-size:12px;color:var(--brand-gold)">${m.label || 'VERIFIED ARCHIVE RECORD'}</span>
            </div>
            <p id="detail-modal-description" style="font-size:14px;line-height:1.85;color:var(--ink-secondary)">${m.desc}</p>
            ${m.sourceId ? `<p><a href="https://www.lmsk.org.cn/home/whsb_detail.html?id=${m.sourceId}" target="_blank" rel="noopener noreferrer">查看龙门石窟研究院原始对比</a></p>` : ''}
            `}
          </div>
          `}
        </div>
      </div>
    `;
  }

  function renderAiDrawer() {
    if (!state.aiOpen) return '';
    return `
      <div class="ai-drawer-backdrop" data-action="toggle-ai">
        <aside class="ai-drawer" onclick="event.stopPropagation()">
          <div class="ai-drawer-head">
            <div>
              <div style="font-family:var(--font-serif);font-size:18px;letter-spacing:0.08em">${DATA.aiAssistant.name}</div>
            </div>
            <button class="modal-close" data-action="toggle-ai">${ICONS.close}</button>
          </div>
          <div class="ai-chat-body" id="aiChatBody">
            ${state.aiMessages
              .map((msg) => `<div class="chat-bubble ${msg.role}">${escapeHtml(msg.text)}</div>`)
              .join('')}
          </div>
          <div class="ai-prompts">
            ${DATA.aiAssistant.qa
              .map((item, idx) => `<button class="ai-prompt-chip" data-ai-q="${idx}">${item.q}</button>`)
              .join('')}
          </div>
          <div class="ai-input-row">
            <input id="aiCustomInput" class="luxury-input" placeholder="输入您想咨询的石窟文物或实验室问题..." />
            <button class="btn-primary" style="padding:9px 18px" data-action="ai-send">发送</button>
          </div>
        </aside>
      </div>
    `;
  }

  /* ---------- Bodhi light flow ---------- */
  const BODHI_ART = { width: 1376, height: 768 };
  const BODHI_GROWTH = { trunk: 0.85, canopy: 2.3, end: 3.55 };
  const BODHI_STATUS = {
    roots: '① 根系聚光 · 微光沿石座根脉向内汇聚',
    trunk: '② 光沿树干上行 · 在枝杈间依次分流',
    canopy: '③ 树冠微光亮起 · 应用叶片依次展开',
    done: '菩提盛放 · 点击 5 大主领域或 23 项叶片查看详情'
  };
  let bodhiFrame = null;

  // Trace the veins in source-image pixels so the light follows the same crop as the artwork.
  const bodhiVeins = [
    { delay: 0.00, duration: 0.98, points: [[414, 660], [475, 655], [516, 636], [557, 617], [597, 605], [626, 580]] },
    { delay: 0.10, duration: 0.89, points: [[464, 731], [495, 704], [518, 685], [535, 651], [567, 629], [602, 614], [624, 575]] },
    { delay: 0.12, duration: 0.87, points: [[974, 739], [947, 712], [912, 694], [868, 691], [832, 670], [818, 639], [788, 618], [759, 575]] },
    { delay: 0.03, duration: 0.97, points: [[965, 652], [904, 650], [875, 631], [830, 621], [796, 608], [773, 584], [755, 551]] },
    { delay: 0.23, duration: 0.92, points: [[397, 677], [442, 659], [486, 638], [523, 615], [555, 611], [591, 586], [612, 561]] },
    { delay: 0.20, duration: 0.94, points: [[903, 733], [879, 718], [849, 711], [833, 686], [809, 668], [795, 646], [777, 631], [754, 608]] },
    { delay: 0.28, duration: 1.04, points: [[535, 693], [543, 659], [554, 640], [578, 623], [605, 614], [627, 589], [643, 552]] },
    { delay: 0.38, duration: 0.96, points: [[856, 707], [835, 694], [823, 672], [812, 650], [785, 632], [760, 617], [743, 592], [729, 559]] },

    { delay: 0.65, duration: 1.13, points: [[626, 580], [630, 542], [642, 500], [651, 466], [650, 439], [625, 400], [610, 369]] },
    { delay: 0.76, duration: 1.04, points: [[759, 580], [752, 545], [750, 513], [735, 485], [724, 459], [725, 435], [740, 399], [764, 370]] },
    { delay: 1.08, duration: 0.83, points: [[683, 464], [685, 444], [679, 420], [671, 401], [661, 379], [654, 355], [652, 336]] },
    { delay: 0.86, duration: 1.20, points: [[595, 657], [623, 639], [643, 613], [656, 581], [672, 550], [680, 526], [679, 496], [667, 465], [653, 433]] },
    { delay: 1.03, duration: 1.09, points: [[746, 644], [726, 627], [713, 603], [704, 576], [702, 550], [700, 527], [693, 502], [692, 474], [701, 450]] },

    { delay: 1.42, duration: 1.12, crown: true, points: [[634, 419], [610, 382], [578, 361], [541, 351], [506, 334], [466, 314], [420, 298], [374, 284], [332, 293]] },
    { delay: 1.51, duration: 1.11, crown: true, points: [[614, 378], [594, 341], [580, 304], [570, 269], [576, 234], [592, 203], [615, 171]] },
    { delay: 1.65, duration: 1.11, crown: true, points: [[578, 304], [554, 283], [524, 271], [499, 251], [475, 228], [442, 205]] },
    { delay: 1.56, duration: 1.06, crown: true, points: [[694, 394], [691, 365], [681, 338], [674, 309], [676, 276], [671, 240], [679, 207], [702, 166]] },
    { delay: 1.44, duration: 1.11, crown: true, points: [[738, 408], [754, 379], [784, 356], [807, 323], [813, 296], [812, 274], [833, 247], [862, 211], [895, 180]] },
    { delay: 1.73, duration: 1.04, crown: true, points: [[804, 329], [829, 308], [857, 286], [904, 268], [932, 247], [965, 218], [990, 189]] },
    { delay: 1.58, duration: 1.20, crown: true, points: [[748, 433], [773, 404], [807, 388], [849, 376], [880, 353], [918, 339], [958, 337], [994, 350], [1042, 332]] },
    { delay: 1.87, duration: 0.93, crown: true, points: [[506, 334], [475, 318], [446, 312], [413, 312], [390, 301], [368, 295], [337, 309], [308, 324]] },
    { delay: 1.73, duration: 1.04, crown: true, points: [[650, 344], [635, 316], [615, 288], [606, 257], [599, 236], [584, 219], [563, 203], [548, 180]] },
    { delay: 1.77, duration: 0.98, crown: true, points: [[714, 333], [730, 303], [748, 278], [772, 256], [795, 237], [816, 219], [831, 196], [844, 167]] },
    { delay: 1.96, duration: 0.96, crown: true, points: [[879, 353], [906, 334], [927, 314], [949, 303], [977, 292], [1003, 276], [1026, 251]] }
  ].map((vein) => {
    let length = 0;
    const stops = vein.points.map(([x, y], index) => {
      if (index > 0) {
        const [previousX, previousY] = vein.points[index - 1];
        length += Math.hypot(x - previousX, y - previousY);
      }
      return { x, y, distance: length };
    });
    return { ...vein, stops, length };
  });

  const bodhiMotes = Array.from({ length: 18 }, () => ({
    x: 280 + Math.random() * 820,
    y: 220 + Math.random() * 420,
    drift: 7 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    radius: 1.5 + Math.random() * 1.5
  }));

  function stopBodhiFx() {
    if (bodhiFrame !== null) cancelAnimationFrame(bodhiFrame);
    bodhiFrame = null;
  }

  function setBodhiStatus(text) {
    state.bodhiPhaseText = text;
    const status = document.getElementById('bodhiStatusText');
    if (status) status.textContent = text;
  }

  function smoothBodhiProgress(value) {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  }

  function bodhiPointAt(vein, distance) {
    if (distance <= 0) return vein.stops[0];
    if (distance >= vein.length) return vein.stops[vein.stops.length - 1];
    const index = vein.stops.findIndex((point) => point.distance >= distance);
    const to = vein.stops[index];
    const from = vein.stops[index - 1];
    const t = (distance - from.distance) / (to.distance - from.distance);
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
  }

  function drawBodhiGlow(ctx, x, y, radius, color, opacity) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, `rgba(${color}, ${opacity})`);
    glow.addColorStop(0.28, `rgba(${color}, ${opacity * 0.36})`);
    glow.addColorStop(1, `rgba(${color}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function drawBodhiPulse(ctx, vein, progress, opacity) {
    const head = progress * vein.length;
    const tail = Math.min(158, vein.length * 0.40);
    if (head <= 0 || head >= vein.length + tail) return;

    const start = bodhiPointAt(vein, Math.max(0, head - tail));
    const end = bodhiPointAt(vein, Math.min(vein.length, head));
    const fadeIn = smoothBodhiProgress(progress / 0.09);
    const fadeOut = smoothBodhiProgress((vein.length + tail - head) / tail);
    const strength = opacity * fadeIn * fadeOut;
    const jade = vein.crown ? smoothBodhiProgress((progress - 0.63) / 0.32) : 0;
    const tint = `${Math.round(239 - 70 * jade)}, ${Math.round(177 + 38 * jade)}, ${Math.round(94 + 86 * jade)}`;
    const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
    gradient.addColorStop(0, `rgba(${tint}, 0)`);
    gradient.addColorStop(0.36, `rgba(${tint}, ${strength * 0.24})`);
    gradient.addColorStop(0.74, `rgba(${tint}, ${strength * 0.65})`);
    gradient.addColorStop(1, `rgba(255, 234, 177, ${strength})`);

    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    for (const point of vein.stops) {
      if (point.distance > head - tail && point.distance < head) ctx.lineTo(point.x, point.y);
    }
    ctx.lineTo(end.x, end.y);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 14;
    ctx.globalAlpha = 0.19;
    ctx.stroke();
    ctx.lineWidth = 7;
    ctx.globalAlpha = 0.49;
    ctx.stroke();
    ctx.lineWidth = 3.1;
    ctx.globalAlpha = 1;
    ctx.stroke();

    if (progress < 1) {
      drawBodhiGlow(ctx, end.x, end.y, vein.crown ? 21 : 26, tint, strength * 0.82);
      drawBodhiGlow(ctx, end.x, end.y, 5, '255, 239, 193', strength);
    }
  }

  function startBodhiCanvasLoop(mode) {
    stopBodhiFx();
    const stage = document.getElementById('bodhiStage');
    const canvas = document.getElementById('bodhiFxCanvas');
    const ctx = canvas?.getContext('2d');
    if (!stage || !canvas) return;

    const litTree = stage.querySelector('.bodhi-layer--lit');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startTime = performance.now();
    let phase = mode;

    function revealCanopy() {
      state.bodhiGrown = true;
      stage.classList.add('is-grown');
    }

    if (reducedMotion || !ctx) {
      if (mode === 'growing') {
        revealCanopy();
        setBodhiStatus(BODHI_STATUS.done);
      }
      canvas.width = canvas.height = 1;
      litTree.style.removeProperty('opacity');
      return;
    }

    function frame(now) {
      if (!stage.isConnected) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const elapsed = (now - startTime) / 1000;
      const scale = Math.max(width / BODHI_ART.width, height / BODHI_ART.height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.setTransform(scale, 0, 0, scale,
        (width - BODHI_ART.width * scale) / 2, (height - BODHI_ART.height * scale) / 2);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (phase === 'idle') {
        drawBodhiGlow(ctx, 688, 642, 52, '232, 167, 91', 0.20 + Math.sin(elapsed * 1.7) * 0.055);
      } else if (phase === 'growing') {
        litTree.style.opacity = String(smoothBodhiProgress((elapsed - 0.6) / 2.7));
        if (elapsed >= BODHI_GROWTH.canopy && !state.bodhiGrown) revealCanopy();
        const status = elapsed >= BODHI_GROWTH.canopy ? BODHI_STATUS.canopy
          : elapsed >= BODHI_GROWTH.trunk ? BODHI_STATUS.trunk : BODHI_STATUS.roots;
        if (state.bodhiPhaseText !== status) setBodhiStatus(status);
        for (const vein of bodhiVeins) {
          drawBodhiPulse(ctx, vein, (elapsed - vein.delay) / vein.duration, 1);
        }
        if (elapsed >= BODHI_GROWTH.end) {
          phase = 'bloomed';
          litTree.style.removeProperty('opacity');
          setBodhiStatus(BODHI_STATUS.done);
        }
      } else {
        bodhiVeins.forEach((vein, index) => {
          const cycle = 6.6 + (index % 4) * 0.7;
          const offset = elapsed + index * 0.38;
          drawBodhiPulse(ctx, vein, (offset % cycle) / (vein.duration * 2.3) - 0.42, 0.69);
        });
      }

      if (phase !== 'idle') {
        const visibility = mode === 'growing' ? smoothBodhiProgress((elapsed - 1.7) / 1.2) : 1;
        for (const mote of bodhiMotes) {
          const sway = elapsed * 0.46 + mote.phase;
          const opacity = (0.08 + 0.18 * (1 + Math.sin(sway * 1.7)) / 2) * visibility;
          drawBodhiGlow(ctx, mote.x + Math.sin(sway) * mote.drift, mote.y + Math.cos(sway) * 12,
            mote.radius, '228, 191, 122', opacity);
        }
      }

      bodhiFrame = requestAnimationFrame(frame);
    }

    bodhiFrame = requestAnimationFrame(frame);
  }

  /* ---------- Main Render & Event Wiring ---------- */
  let renderEvents;

  function renderNodeKey(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    if (node.id) return `id:${node.id}`;
    const dataKeys = node.getAttributeNames()
      .filter((name) => name.startsWith('data-'))
      .map((name) => `${name}=${node.getAttribute(name)}`);
    return dataKeys.length ? dataKeys.join('|') : node.classList.item(0) || '';
  }

  function isSameRenderNode(node, incoming) {
    return node.nodeType === incoming.nodeType &&
      node.nodeName === incoming.nodeName &&
      node.namespaceURI === incoming.namespaceURI &&
      renderNodeKey(node) === renderNodeKey(incoming);
  }

  function patchRenderNode(node, incoming) {
    if (node.nodeType !== Node.ELEMENT_NODE) {
      if (node.nodeValue !== incoming.nodeValue) node.nodeValue = incoming.nodeValue;
      return;
    }

    const keepLiveStyle = node.matches('[data-compare-slider], .bodhi-layer--lit');
    const keepCanvasSize = node.id === 'bodhiFxCanvas';
    const keepAttribute = (name) => (keepLiveStyle && name === 'style') ||
      (keepCanvasSize && (name === 'width' || name === 'height'));
    const updateValue = node.matches('textarea, input:not([type="file"])') &&
      node.defaultValue !== incoming.defaultValue;

    for (const name of node.getAttributeNames()) {
      if (!incoming.hasAttribute(name) && !keepAttribute(name)) node.removeAttribute(name);
    }
    for (const name of incoming.getAttributeNames()) {
      const value = incoming.getAttribute(name);
      if (node.getAttribute(name) !== value && !keepAttribute(name)) node.setAttribute(name, value);
    }

    patchRenderChildren(node, incoming);
    if (updateValue && node.value !== incoming.value) node.value = incoming.value;
  }

  function patchRenderChildren(parent, template) {
    let current = parent.firstChild;
    for (const incoming of template.childNodes) {
      let match = current;
      while (match && !isSameRenderNode(match, incoming)) match = match.nextSibling;
      if (!match) {
        parent.insertBefore(incoming.cloneNode(true), current);
        continue;
      }

      // Remove obsolete siblings without detaching the element that survives the update.
      while (current !== match) {
        const obsolete = current;
        current = current.nextSibling;
        obsolete.remove();
      }
      patchRenderNode(match, incoming);
      current = match.nextSibling;
    }
    while (current) {
      const obsolete = current;
      current = current.nextSibling;
      obsolete.remove();
    }
  }

  function render() {
    const app = document.getElementById('app');
    const oldCanvas = app.querySelector('#bodhiFxCanvas');
    const oldVideoSource = app.querySelector('#bodhiNativeVideo')?.getAttribute('src');
    let viewHTML = '';
    if (state.view === 'home') viewHTML = renderHome();
    else if (state.view === 'showcase') viewHTML = renderShowcase();
    else if (state.view === 'gallery') viewHTML = renderGallery();
    else if (state.view === 'lab-overview') viewHTML = renderLabOverview();
    else if (state.view === 'workflow') viewHTML = renderWorkflow();
    else if (state.view === 'repository') viewHTML = renderRepository();
    else if (state.view === 'outcomes') viewHTML = renderOutcomes();
    else if (state.view === 'security') viewHTML = renderSecurity();

    const template = document.createElement('template');
    template.innerHTML = `
      ${state.view === 'home' ? '' : '<div class="ambient-hills"></div>'}
      <div class="app-shell${state.view === 'home' ? ' app-shell--home' : ''}"${state.modalData ? ' inert' : ''}>
        ${renderHeader()}
        ${viewHTML}
      </div>
      ${renderModal()}
      ${renderAiDrawer()}
    `;
    template.content.querySelector('.view-stage').dataset.renderView = state.view;
    patchRenderChildren(app, template.content);

    renderEvents?.abort();
    renderEvents = new AbortController();
    bindEvents(app, renderEvents.signal);
    bindCompareSliders(app);

    const canvas = app.querySelector('#bodhiFxCanvas');
    const videoSource = app.querySelector('#bodhiNativeVideo')?.getAttribute('src');
    if (!canvas && oldCanvas) {
      stopBodhiFx();
      state.bodhiVideoPlaying = false;
    } else if (canvas && (canvas !== oldCanvas || videoSource !== oldVideoSource)) {
      app.querySelector('.bodhi-layer--lit').style.removeProperty('opacity');
      startBodhiCanvasLoop(state.bodhiGrown ? 'bloomed' : 'idle');
    }
  }

  // Retry transient failures once per image URL, including failures during first paint.
  const retriedImages = new WeakMap();
  document.addEventListener('error', (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) return;
    const source = image.getAttribute('src');
    if (!source || retriedImages.get(image) === source) return;
    retriedImages.set(image, source);
    setTimeout(() => {
      if (image.isConnected && image.getAttribute('src') === source && !image.naturalWidth) {
        image.src = source;
      }
    }, 400);
  }, true);

  async function warmHomeImages(images, signal) {
    if (navigator.connection?.saveData || document.hidden) return;
    // Let the active image and visible cards finish before starting low-priority previews.
    const visible = document.querySelectorAll('.home-hero-bg.active, .home-stage .featured-thumb img');
    await Promise.allSettled(Array.from(visible)
      .filter(image => image.getBoundingClientRect().top < window.innerHeight)
      .map(image => image.decode()));
    for (const image of images) {
      if (signal.aborted || document.hidden) return;
      if (image.hasAttribute('src')) continue;
      await new Promise(resolve => {
        if (window.requestIdleCallback) window.requestIdleCallback(resolve);
        else setTimeout(resolve, 150);
      });
      if (signal.aborted || document.hidden) return;
      if (image.hasAttribute('src')) continue;
      image.fetchPriority = 'low';
      image.src = image.dataset.src;
      try {
        await image.decode();
      } catch {
        // The shared error listener handles failed downloads.
      }
    }
  }

  function bindEvents(root, signal) {
    const listen = (element, type, handler, options) => {
      element.addEventListener(type, handler, { ...options, signal });
    };
    const palette = root.querySelector('.palette-switch select');
    if (palette) listen(palette, 'change', () => {
      document.documentElement.dataset.palette = palette.value;
      try { localStorage.setItem(paletteKey, palette.value); } catch { /* Session only. */ }
    });
    root.querySelectorAll('[data-showcase-card]').forEach(el =>
      listen(el, 'click', () => navigate(DATA.showcaseCards[Number(el.dataset.showcaseCard)].target)));
    if (state.view === 'showcase') {
      const bindChoice = (key, update) => root.querySelectorAll('[' + key + ']').forEach(el =>
        listen(el, 'click', () => update(el.getAttribute(key), el)));
      bindChoice('data-showcase-topic', showcaseTopic => navigate({ showcaseTopic }));
      bindChoice('data-tour-view', tourView => navigate({ tourView }));
      bindChoice('data-tour-select', (value, el) => {
        state.tourActiveIdx = Number(value);
        if (!el.dataset.openModal) render();
      });
      bindChoice('data-honor-page', value => navigate({ honorPage: Number(value) }));
      for (const [action, delta] of [['honor-prev', -1], ['honor-next', 1]]) {
        const button = root.querySelector(`[data-action="${action}"]`);
        if (button && !button.disabled) listen(button, 'click', () => navigate({ honorPage: (state.honorPage || 0) + delta }));
      }
    }
    root.querySelectorAll('[data-exhibit]').forEach(el =>
      listen(el, 'click', () => navigate({ view: 'gallery', exhibit: Number(el.dataset.exhibit), photo: 0 })));
    if (state.view === 'gallery') {
      const changeStyle = root.querySelector('.ex-switch');
      if (changeStyle) listen(changeStyle, 'click', () => navigate({ minimal: !state.minimal }));
      const dialog = root.querySelector('.exhibition dialog');
      const count = root.querySelectorAll('[data-photo]').length;
      const step = delta => navigate({ photo: (state.photo + delta + count) % count });
      root.querySelectorAll('[data-photo]').forEach(el =>
        listen(el, 'click', () => navigate({ photo: Number(el.dataset.photo) })));
      root.querySelectorAll('[data-step]').forEach(el =>
        listen(el, 'click', () => step(Number(el.dataset.step))));
      listen(root.querySelector('.ex-photo'), 'click', () => dialog.showModal());
      listen(dialog, 'click', () => dialog.close());
      listen(document, 'keydown', e => {
        if (dialog.open || root.querySelector('.ai-drawer.open') || e.target.matches('input, textarea')) return;
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      });
    }
    // Go home
    root.querySelectorAll('[data-action="go-home"]').forEach((el) =>
      listen(el, 'click', () => {
        if (state.view === 'home') {
          window.scrollTo({ top: 0 });
          return;
        }
        navigate({ view: 'home' });
      })
    );

    // Top nav & direct nav clicks
    root.querySelectorAll('[data-nav]').forEach((el) =>
      listen(el, 'click', () => navigate({ view: el.dataset.nav }))
    );

    // Home module cards: hover switches preview hero, click enters module
    const homeHero = root.querySelector('.home-hero-card');
    const homeImages = homeHero?.querySelectorAll('.home-hero-bg');
    const homeCards = root.querySelectorAll('[data-home-mod]');
    if (homeImages) warmHomeImages(homeImages, signal);
    let requestedPreview = state.homeActiveMod;
    homeCards.forEach((el, index) => {
      const previewModule = async () => {
        requestedPreview = index;
        if (state.homeActiveMod === index) return;

        const image = homeImages[index];
        image.fetchPriority = 'high';
        if (!image.hasAttribute('src') || (image.complete && !image.naturalWidth)) {
          image.src = DATA.homeModules[index].heroImg;
        }
        try {
          await image.decode();
        } catch {
          if (!signal.aborted && !image.naturalWidth) {
            listen(image, 'load', () => {
              if (requestedPreview === index) previewModule();
            }, { once: true });
          }
          return;
        }
        if (signal.aborted || requestedPreview !== index || state.homeActiveMod === index) return;

        const previous = state.homeActiveMod;
        const module = DATA.homeModules[index];
        state.homeActiveMod = index;
        homeImages[previous].classList.remove('active');
        homeImages[index].classList.add('active');
        homeCards[previous].classList.remove('active');
        el.classList.add('active');
        homeHero.dataset.nav = module.id;
        const copy = homeHeroCopy(module);
        homeHero.querySelector('.hero-main-copy h2').textContent = copy.title;
        homeHero.querySelector('.hero-en-subtitle').textContent = copy.subtitle;
        homeHero.querySelector('.hero-desc').textContent = copy.description;
      };
      listen(el, 'mouseenter', previewModule);
      listen(el, 'focus', previewModule);
      listen(el, 'click', () => navigate({ view: el.dataset.navClick }));
    });

    // Home workflow ribbon
    root.querySelectorAll('[data-go-wf]').forEach((el) =>
      listen(el, 'click', () => navigate({ view: 'workflow', wfStage: el.dataset.goWf }))
    );

    // Lab overview sidebar tabs
    root.querySelectorAll('[data-lab-id]').forEach((el) =>
      listen(el, 'click', () => {
        const lab = DATA.labs.find((item) => item.id === el.dataset.labId);
        if (lab.id === state.activeLab) return;

        const oldTab = root.querySelector('.lab-tab-btn.active');
        const oldImage = root.querySelector('.lab-stage-image.active');
        const image = root.querySelector(`[data-lab-image="${lab.id}"]`);
        const detail = root.querySelector('.lab-detail-panel');

        state.activeLab = lab.id;
        oldTab.classList.remove('active');
        oldTab.setAttribute('aria-pressed', 'false');
        el.classList.add('active');
        el.setAttribute('aria-pressed', 'true');
        oldImage.classList.remove('active');
        oldImage.setAttribute('aria-hidden', 'true');
        image.classList.add('active');
        image.setAttribute('aria-hidden', 'false');
        detail.querySelector('.lab-detail-index').textContent = lab.num;
        detail.querySelector('h2').textContent = lab.name;
        detail.querySelector('.lab-detail-en').textContent = lab.en;
        detail.querySelector('.lab-detail-desc').textContent = lab.desc;
        detail.querySelector('.tag-cloud').innerHTML = renderLabEquipment(lab);
      })
    );

    // Workflow stage switcher & sub interactions
    root.querySelectorAll('[data-wf-stage]').forEach((el) =>
      listen(el, 'click', () => {
        state.wfStage = el.dataset.wfStage;
        render();
      })
    );
    root.querySelectorAll('[data-wf-collect]').forEach((el) =>
      listen(el, 'click', () => {
        state.wfCollectActive = Number(el.dataset.wfCollect);
        render();
      })
    );
    root.querySelectorAll('[data-toggle-method]').forEach((el) =>
      listen(el, 'click', () => {
        const idx = Number(el.dataset.toggleMethod);
        if (state.wfOpenMethods.includes(idx)) state.wfOpenMethods = state.wfOpenMethods.filter((i) => i !== idx);
        else state.wfOpenMethods.push(idx);
        render();
      })
    );
    // Video-Driven Bodhi Tree controls (MP4 video playback + cinema-grade CG light-sweep fallback)
    const videoInput = root.querySelector('#bodhiVideoInput');
    if (videoInput) {
      listen(videoInput, 'change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        e.target.value = '';
        if (state.bodhiVideoUrl) URL.revokeObjectURL(state.bodhiVideoUrl);
        state.bodhiVideoUrl = URL.createObjectURL(file);
        state.bodhiGrown = false;
        state.bodhiVideoPlaying = false;
        state.bodhiPhaseText = `已载入影片「${file.name}」· 点击底部按钮立即播放`;
        render();
      });
    }
    root.querySelectorAll('[data-bodhi-cat-btn]').forEach((el) =>
      listen(el, 'click', () => {
        state.bodhiActiveCat = el.dataset.bodhiCatBtn;
        state.bodhiActiveLeaf = null;
        if (!state.bodhiGrown) {
          state.bodhiGrown = true;
          state.bodhiPhaseText = '应用树已展开 · 点击树冠五大领域或 23 项应用标签查看详情';
        }
        render();
      })
    );
    root.querySelectorAll('[data-bodhi-leaf]').forEach((el) =>
      listen(el, 'click', (e) => {
        e.stopPropagation();
        state.bodhiActiveLeaf = el.dataset.bodhiLeaf;
        state.bodhiActiveCat = el.dataset.bodhiCat;
        if (!state.bodhiGrown) {
          state.bodhiGrown = true;
          state.bodhiPhaseText = '应用树已展开 · 点击树冠五大领域或 23 项应用标签查看详情';
        }
        render();
      })
    );
    const triggerBodhi = root.querySelector('[data-action="trigger-bodhi"]');
    if (triggerBodhi) {
      listen(triggerBodhi, 'click', () => {
        const stage = document.getElementById('bodhiStage');
        const video = document.getElementById('bodhiNativeVideo');
        if (!stage) return;

        const runParticleGrowth = () => {
          if (!stage.isConnected) return;
          state.bodhiVideoPlaying = false;
          stage.classList.remove('has-video-playing', 'is-grown');
          state.bodhiGrown = false;
          stage.querySelector('.bodhi-layer--lit').style.opacity = '0';
          setBodhiStatus(BODHI_STATUS.roots);
          const enSpan = triggerBodhi.querySelector('.en');
          if (enSpan) enSpan.textContent = 'Digital Preservation of Cultural Relics · 点击重播光粒子生长';

          startBodhiCanvasLoop('growing');
        };

        // An imported clip takes priority over the canvas animation.
        if (video?.hasAttribute('src')) {
          stopBodhiFx();
          video.currentTime = 0;
          video.play().then(() => {
            if (!stage.isConnected) return;
            state.bodhiVideoPlaying = true;
            state.bodhiGrown = false;
            stage.classList.remove('is-grown');
            stage.classList.add('has-video-playing');
            setBodhiStatus('正在播放数字化菩提树自定义生长影片...');
            video.onended = () => {
              if (!stage.isConnected) return;
              state.bodhiGrown = true;
              stage.classList.add('is-grown');
              setBodhiStatus('播放完成 · 点击 5 大领域或 23 项应用叶片查看详情');
            };
          }).catch(runParticleGrowth);
        } else {
          runParticleGrowth();
        }
      });
    }

    // Repository search & category cards
    root.querySelectorAll('[data-repo-cat]').forEach((el) =>
      listen(el, 'click', () => {
        state.repoCategory = el.dataset.repoCat;
        render();
      })
    );
    const repoReset = root.querySelector('[data-action="repo-reset"]');
    if (repoReset) {
      listen(repoReset, 'click', () => {
        state.repoCategory = null;
        state.repoQuery = '';
        render();
      });
    }
    const repoInput = root.querySelector('#repoSearchInput');
    const doRepoSearch = () => {
      if (repoInput) {
        state.repoQuery = repoInput.value;
        render();
      }
    };
    if (repoInput) {
      listen(repoInput, 'keydown', (e) => { if (e.key === 'Enter') doRepoSearch(); });
    }
    const repoSearchBtn = root.querySelector('[data-action="repo-search"]');
    if (repoSearchBtn) listen(repoSearchBtn, 'click', doRepoSearch);

    // Outcomes topic & sub-tabs
    root.querySelectorAll('[data-outcome-topic]').forEach((el) =>
      listen(el, 'click', () => {
        state.outcomeTopic = el.dataset.outcomeTopic;
        state.outcomeSub = 'overview';
        render();
      })
    );
    root.querySelectorAll('[data-outcome-sub]').forEach((el) =>
      listen(el, 'click', () => {
        state.outcomeSub = el.dataset.outcomeSub;
        render();
      })
    );
    const prevBtn = root.querySelector('[data-action="disp-prev"]');
    if (prevBtn) listen(prevBtn, 'click', () => { state.dispersedPage = Math.max(0, state.dispersedPage - 1); render(); });
    const nextBtn = root.querySelector('[data-action="disp-next"]');
    if (nextBtn) listen(nextBtn, 'click', () => { state.dispersedPage = Math.min(3, state.dispersedPage + 1); render(); });
    root.querySelectorAll('[data-disp-page]').forEach((el) =>
      listen(el, 'click', () => { state.dispersedPage = Number(el.dataset.dispPage); render(); })
    );
    root.querySelectorAll('[data-pattern-nav]').forEach((el) =>
      listen(el, 'click', () => { state.patternNav = el.dataset.patternNav; render(); })
    );
    const pSearchBtn = root.querySelector('[data-action="pattern-search"]');
    const pSearchInput = root.querySelector('#patternSearchInput');
    if (pSearchBtn && pSearchInput) {
      const runP = () => { state.patternQuery = pSearchInput.value; render(); };
      listen(pSearchBtn, 'click', runP);
      listen(pSearchInput, 'keydown', (e) => { if (e.key === 'Enter') runP(); });
    }

    // Security module tabs & 7-step workflow controls
    root.querySelectorAll('[data-sec-tab]').forEach((el) =>
      listen(el, 'click', () => { state.secTab = el.dataset.secTab; render(); })
    );
    root.querySelectorAll('[data-usage-step]').forEach((el) =>
      listen(el, 'click', () => { state.usageStep = Number(el.dataset.usageStep); render(); })
    );
    root.querySelectorAll('[data-select-asset]').forEach((el) =>
      listen(el, 'click', () => { state.usageAssetIdx = Number(el.dataset.selectAsset); render(); })
    );
    root.querySelectorAll('[data-usage-purpose]').forEach((el) =>
      listen(el, 'click', () => { state.usagePurpose = el.dataset.usagePurpose; render(); })
    );
    root.querySelectorAll('[data-usage-disposal]').forEach((el) =>
      listen(el, 'click', () => { state.usageDisposal = el.dataset.usageDisposal; render(); })
    );
    root.querySelectorAll('[data-wm-mode]').forEach((el) =>
      listen(el, 'click', () => { state.usageVersionMode = el.dataset.wmMode; render(); })
    );
    root.querySelectorAll('[data-wm-pos]').forEach((el) =>
      listen(el, 'click', () => { state.usageWatermarkPos = el.dataset.wmPos; render(); })
    );
    root.querySelectorAll('[data-bind]').forEach((el) =>
      listen(el, 'change', () => { state[el.dataset.bind] = el.value; })
    );
    root.querySelectorAll('[data-bind-live]').forEach((el) =>
      listen(el, 'input', () => {
        state[el.dataset.bindLive] = el.value;
        const wmEl = root.querySelector('.watermark-overlay-text');
        if (wmEl) wmEl.textContent = el.value || '龙门石窟 · 讲解用';
      })
    );
    const simApprove = root.querySelector('[data-action="simulate-approve"]');
    if (simApprove) listen(simApprove, 'click', () => { state.usageApproved = true; render(); });
    const simDl = root.querySelector('[data-action="simulate-download"]');
    if (simDl) listen(simDl, 'click', () => { state.usageDownloaded = true; render(); });
    const restartBtn = root.querySelector('[data-action="usage-restart"]');
    if (restartBtn) {
      listen(restartBtn, 'click', () => {
        state.usageStep = 1;
        state.usageApproved = false;
        state.usageDownloaded = false;
        render();
      });
    }
    root.querySelectorAll('[data-trace-idx]').forEach((el) =>
      listen(el, 'click', () => {
        state.traceIdx = Number(el.dataset.traceIdx);
        state.traceQuery = DATA.security.traceabilityRecords[state.traceIdx].id;
        render();
      })
    );
    root.querySelectorAll('[data-backup-idx]').forEach((el) =>
      listen(el, 'click', () => {
        state.backupIdx = Number(el.dataset.backupIdx);
        state.backupQuery = DATA.security.backupAssets[state.backupIdx].id;
        render();
      })
    );

    // Security search bars (Step 1 Usage, Version Traceability, Storage Backup)
    const uSearchInput = root.querySelector('#usageSearchInput');
    const uSearchBtn = root.querySelector('[data-action="usage-search"]');
    if (uSearchInput && uSearchBtn) {
      const runU = () => { state.usageQuery = uSearchInput.value; render(); };
      listen(uSearchBtn, 'click', runU);
      listen(uSearchInput, 'keydown', (e) => { if (e.key === 'Enter') runU(); });
    }
    const tSearchInput = root.querySelector('#traceSearchInput');
    const tSearchBtn = root.querySelector('[data-action="trace-search"]');
    if (tSearchInput && tSearchBtn) {
      const runT = () => {
        state.traceQuery = tSearchInput.value;
        const q = state.traceQuery.trim().toLowerCase();
        if (q) {
          const hit = DATA.security.traceabilityRecords.findIndex(
            (r) => r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q)
          );
          if (hit >= 0) state.traceIdx = hit;
        }
        render();
      };
      listen(tSearchBtn, 'click', runT);
      listen(tSearchInput, 'keydown', (e) => { if (e.key === 'Enter') runT(); });
    }
    const bSearchInput = root.querySelector('#backupSearchInput');
    const bSearchBtn = root.querySelector('[data-action="backup-search"]');
    if (bSearchInput && bSearchBtn) {
      const runB = () => {
        state.backupQuery = bSearchInput.value;
        const q = state.backupQuery.trim().toLowerCase();
        if (q) {
          const hit = DATA.security.backupAssets.findIndex(
            (r) => r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q) || r.project.toLowerCase().includes(q)
          );
          if (hit >= 0) state.backupIdx = hit;
        }
        render();
      };
      listen(bSearchBtn, 'click', runB);
      listen(bSearchInput, 'keydown', (e) => { if (e.key === 'Enter') runB(); });
    }

    // Detail Modals
    root.querySelectorAll('[data-open-modal]').forEach((el) =>
      listen(el, 'click', () => {
        const kind = el.dataset.openModal;
        const id = el.dataset.itemId;
        if (kind === 'home-help') {
          state.modalData = { title: '帮助中心', help: true };
        } else if (kind === 'sc-survey-step') {
          const item = DATA.showcase.survey.workflow.find((x) => x.id === id);
          if (item) state.modalData = { title: `石窟联测 · ${item.title}`, img: item.img, meta: `${item.step} · ${item.sub}`, label: 'JOINT SURVEY WORKFLOW', desc: item.desc };
        } else if (kind === 'sc-tour-ex') {
          const item = DATA.showcase.tour.exhibitions.find((x) => x.id === id);
          if (item) state.modalData = { title: `${item.title} · ${item.sub}`, img: item.img, meta: `${item.city} · ${item.venue} ｜ ${item.period}`, label: item.honor || `第 ${item.num} 站 · 数字成果展`, desc: item.desc };
        } else if (kind === 'sc-ty-hl') {
          const item = DATA.showcase.tanyuan.highlights.find((x) => x.id === id);
          if (item) state.modalData = { title: `腾讯探元计划 · ${item.title}`, img: item.fullImg || item.img, lightBg: true, meta: `${item.sub} · 腾讯SSV × 龙门石窟研究院 × 武汉大学`, label: 'TANYUAN TECHNICAL HIGHLIGHT', desc: item.desc };
        } else if (kind === 'sc-honor') {
          const item = DATA.showcase.honors.items.find((x) => x.id === id);
          if (item) state.modalData = { title: item.title, img: item.img, lightBg: true, meta: `${item.level} · ${item.org}`, label: 'HONORS & RECOGNITION', desc: item.desc };
        } else if (kind === 'collect' || kind === 'research') {
          const items = kind === 'collect' ? DATA.workflow.collect.types : DATA.workflow.research.methods;
          const item = items[Number(id)];
          if (item) state.modalData = { title: item.title, img: item.img, meta: item.sub, desc: item.desc, workflow: kind };
        } else if (kind === 'disp-arc') {
          const item = DATA.outcomes.dispersed.archives.find((x) => x.id === id);
          if (item) state.modalData = { title: item.title, img: item.img, meta: `${item.id} · ${item.era} · ${item.tag}`, desc: item.desc };
        } else if (kind === 'dmg-arc') {
          const item = DATA.outcomes.damaged.archives.find((x) => x.id === id);
          if (item) state.modalData = { title: item.title, img: item.img, video: item.video, meta: `${item.id} · ${item.type}`, desc: item.desc };
        } else if (kind === 'micro-sp') {
          const sp = DATA.outcomes.microtrace.specimens[Number(id)];
          if (sp) state.modalData = { title: sp.title, compare: true, left: sp.left, right: sp.right, sub: sp.loc, sourceId: sp.sourceId, meta: `云上龙门 · 微痕识别 · ${sp.loc}`, desc: '拖动滑块，对照同一窟龛或题记的完整原图和识别图。' };
        } else if (kind === 'motif') {
          const m = DATA.outcomes.microtrace.patternMotifs[Number(id)];
          if (m) state.modalData = { title: m.name, img: m.img, meta: `${m.cave} · 视觉大模型识别置信度 ${m.similarity}`, desc: '该纹饰已收录入龙门石窟浅浮雕纹饰图案智能数据集，支持跨窟龛形态相似度比对与时代演变谱系追踪。' };
        }
        if (state.modalData) {
          modalOpener = el;
          render();
          root.querySelector('.modal-card .modal-close')?.focus({ preventScroll: true });
        }
      })
    );
    root.querySelectorAll('[data-action="close-modal"]').forEach((el) =>
      listen(el, 'click', (event) => {
        if (el.classList.contains('modal-backdrop') && event.target !== el) return;
        closeDetailModal();
      })
    );
    if (state.modalData) {
      listen(root, 'keydown', (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeDetailModal();
        } else if (event.key === 'Tab') {
          const dialog = root.querySelector('.modal-card');
          const controls = Array.from(dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
            .filter((element) => element.getClientRects().length && !element.closest('[hidden], [inert]'));
          const first = controls[0];
          const last = controls.at(-1);
          if (first && (!dialog.contains(document.activeElement) || (event.shiftKey ? document.activeElement === first : document.activeElement === last))) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
          }
        }
      });
    }

    // AI Assistant Drawer
    root.querySelectorAll('[data-action="toggle-ai"]').forEach((el) =>
      listen(el, 'click', () => { state.aiOpen = !state.aiOpen; render(); })
    );
    root.querySelectorAll('[data-ai-q]').forEach((el) =>
      listen(el, 'click', () => {
        const qa = DATA.aiAssistant.qa[Number(el.dataset.aiQ)];
        state.aiMessages.push({ role: 'user', text: qa.q });
        state.aiMessages.push({ role: 'bot', text: qa.a });
        render();
        const body = document.getElementById('aiChatBody');
        if (body) body.scrollTop = body.scrollHeight;
      })
    );
    const aiSend = root.querySelector('[data-action="ai-send"]');
    const aiInput = root.querySelector('#aiCustomInput');
    if (aiSend && aiInput) {
      const sendMsg = () => {
        const text = aiInput.value.trim();
        if (!text) return;
        aiInput.value = '';
        state.aiMessages.push({ role: 'user', text });
        const matched = DATA.aiAssistant.qa.find((x) => text.includes('实验室') && x.q.includes('空间') || text.includes('流散') && x.q.includes('流散') || text.includes('安全') && x.q.includes('安全') || text.includes('万佛') && x.q.includes('万佛'));
        state.aiMessages.push({
          role: 'bot',
          text: matched
            ? matched.a
            : '已为您检索龙门石窟私有文物知识库：您可以在上方导航栏直接切换查看六大实验室、文物数字资源库、流散/残损/微痕识别三大科研成果专题，以及七步数字资产合规安全流程。'
        });
        render();
        const body = document.getElementById('aiChatBody');
        if (body) body.scrollTop = body.scrollHeight;
      };
      listen(aiSend, 'click', sendMsg);
      listen(aiInput, 'keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
    }
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', render);
})();
