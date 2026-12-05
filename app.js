/* ==========================================================================
   龙门石窟数字保护实验室 · 数据底座综合展示平台
   Interactive SPA Engine — Covers All 5 Modules, Research Workflow & 32+ Views
   ========================================================================== */

(function () {
  const DATA = window.LONGMEN_DATA;

  /* ---------- Crisp Architectural SVG Icon Set (1.5px stroke) ---------- */
  const ICONS = {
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
    chevronDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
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
    palette: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>'
  };

  /* ---------- Application State ---------- */
  const state = {
    view: 'home',                // home | lab-overview | workflow | repository | projects | outcomes | security
    homeActiveMod: 0,
    activeLab: '2d',
    wfStage: 'collect',          // collect | database | research | application
    wfCollectActive: 0,
    wfOpenMethods: [0, 1, 2, 3],
    bodhiBloomed: true,
    bodhiActiveNode: 'protection',
    repoCategory: null,          // null = 4-pillar landing | grotto | dispersed | collection | literature
    repoQuery: '',
    outcomeTopic: 'dispersed',   // dispersed | damaged | microtrace
    outcomeSub: 'overview',      // overview | highlights | archives | database
    dispersedPage: 0,            // 0..3 offset for 7 cases
    dispersedPinned: 1,          // highlight one open drawer initially like mockup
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
    traceIdx: 0,
    backupIdx: 0,
    modalData: null,
    aiOpen: false,
    aiMessages: [{ role: 'bot', text: DATA.aiAssistant.greeting }]
  };

  /* ---------- Navigation Helpers ---------- */
  function navigate(next) {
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

  function bindCompareSliders(root) {
    root.querySelectorAll('[data-compare-slider]').forEach((el) => {
      let dragging = false;
      const update = (clientX) => {
        const rect = el.getBoundingClientRect();
        const pct = Math.max(6, Math.min(94, ((clientX - rect.left) / rect.width) * 100));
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
    const showModuleNav = state.view !== 'home' && state.view !== 'workflow';
    return `
      <header class="top-header">
        <div class="brand-lockup" data-action="go-home" title="返回平台首页">
          <img class="brand-logo" src="./assets/logo-primary.png" alt="龙门石窟研究院 Longmen Grottoes Academy" />
          <div class="brand-divider"></div>
          <div class="brand-titles">
            <div class="brand-title-main">
              <span>龙门石窟数字保护实验室</span>
              <span class="sep">/</span>
              <span>数据底座综合展示平台</span>
            </div>
            <div class="brand-title-sub">LONGMEN GROTTOES DIGITAL CONSERVATION LABORATORY · DATA HUB</div>
          </div>
        </div>
        <div class="header-actions">
          <a class="spec-link-btn" href="./design-system.html" target="_blank" title="查看统一视觉设计规范">
            ${ICONS.palette}
            <span>设计规范</span>
          </a>
          <div class="header-action-sep"></div>
          <button class="icon-btn ${state.view === 'home' ? 'active' : ''}" data-action="go-home" title="平台首页">
            ${ICONS.home}
          </button>
          <button class="ai-pill-btn" data-action="toggle-ai">
            <span class="ai-pulse-dot"></span>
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
    `;
  }

  /* ---------- VIEW 0: HOME PORTAL ---------- */
  function renderHome() {
    const activeMod = DATA.homeModules[state.homeActiveMod] || DATA.homeModules[0];
    return `
      <section class="view-stage">
        <div class="home-grid-top">
          <div class="home-hero-card" data-nav="${activeMod.id}">
            <img class="home-hero-bg" src="${activeMod.heroImg}" alt="${activeMod.title}" />
            <div class="home-hero-scrim"></div>
            <div class="home-hero-content">
              <div class="hero-badge-row">
                <span class="hero-badge">${activeMod.badge}</span>
              </div>
              <div class="hero-main-copy">
                <h2>${activeMod.title}</h2>
                <div class="hero-en-subtitle">${activeMod.en}</div>
                <div class="hero-gold-rule"></div>
                <p class="hero-desc">${activeMod.desc}</p>
                <div class="hero-cta-row">
                  <span class="btn-gold-glass">进入专题展示 ${ICONS.arrowRight}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="home-module-stack">
            ${DATA.homeModules
              .map(
                (m, idx) => `
              <div class="home-module-card ${idx === state.homeActiveMod ? 'active' : ''}" data-home-mod="${idx}" data-nav-click="${m.id}">
                <div class="home-mod-icon">${ICONS[m.icon]}</div>
                <div class="home-mod-text">
                  <div class="home-mod-title">${m.title}</div>
                  <div class="home-mod-en">${m.en}</div>
                </div>
                <div class="home-mod-arrow">${ICONS.chevronRight}</div>
              </div>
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
          ${DATA.homeFeatured
            .map(
              (f, idx) => `
            <article class="featured-card" data-home-feat="${idx}">
              <div class="featured-thumb">
                <img src="${f.img}" alt="${f.title}" />
              </div>
              <div class="featured-body">
                <div class="featured-body-left">
                  <span class="featured-bar"></span>
                  <div style="min-width:0">
                    <div class="featured-title">${f.title}</div>
                    <div class="featured-en">${f.en}</div>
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

  /* ---------- VIEW 1: 实验室总览 ---------- */
  function renderLabOverview() {
    const lab = DATA.labs.find((l) => l.id === state.activeLab) || DATA.labs[0];
    return `
      <section class="view-stage">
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
            <div class="lab-kpi"><strong>500 TB+</strong><span>文物数据存储底座</span></div>
          </div>
        </div>

        <div class="lab-showcase-grid">
          <div class="lab-sidebar-tabs">
            ${DATA.labs
              .map(
                (item) => `
              <button class="lab-tab-btn ${item.id === lab.id ? 'active' : ''}" data-lab-id="${item.id}">
                <span class="lab-tab-icon">${ICONS[item.icon]}</span>
                <span>
                  <span class="lab-tab-name">${item.name}</span>
                  <span class="lab-tab-sub">${item.num} · ${item.en.split(' ')[0]}</span>
                </span>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="lab-stage-frame">
            <img src="${lab.img}" alt="${lab.name}" />
            <div class="lab-stage-caption">${lab.caption}</div>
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
                  ${lab.equipment.map((eq) => `<span class="spec-tag">${eq}</span>`).join('')}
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
          <span class="en-tag">CLICK CARD TO INSPECT METHODOLOGY</span>
        </div>
        <div class="collect-grid">
          ${d.types
            .map(
              (t, idx) => `
            <article class="collect-card hover-parent ${state.wfCollectActive === idx ? 'active' : ''}" data-wf-collect="${idx}">
              <div class="collect-thumb">
                <img src="${t.img}" alt="${t.title}" />
                <div class="collect-overlay-info">${t.desc}</div>
              </div>
              <div class="collect-foot">
                <div style="display:flex;align-items:center;gap:9px">
                  <span class="featured-bar"></span>
                  <div>
                    <h4>${t.title}</h4>
                    <span>${t.sub}</span>
                  </div>
                </div>
                <span class="circle-arrow">${ICONS.arrowRight}</span>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      `;
    } else if (state.wfStage === 'database') {
      const d = DATA.workflow.database;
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
              (p, idx) => `
            <article class="featured-card" data-wf-platform="${idx}">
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
            </article>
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
          <span class="en-tag">CLICK TITLE TO EXPAND / COLLAPSE</span>
        </div>
        <div class="research-methods-grid">
          ${d.methods
            .map((m, idx) => {
              const isOpen = state.wfOpenMethods.includes(idx);
              return `
              <article class="method-card ${isOpen ? 'open' : ''}">
                <div class="method-thumb"><img src="${m.img}" alt="${m.title}" /></div>
                <div class="method-header" data-toggle-method="${idx}">
                  <div>
                    <h4>${m.title}</h4>
                    <p>${m.sub}</p>
                  </div>
                  <span class="method-chevron">${ICONS.chevronDown}</span>
                </div>
                ${isOpen ? `<div class="method-body">${m.desc}</div>` : ''}
              </article>
            `;
            })
            .join('')}
        </div>
      `;
    } else {
      const d = DATA.workflow.application;
      const activeNode = d.nodes.find((n) => n.id === state.bodhiActiveNode) || d.nodes[0];
      const bloomed = state.bodhiBloomed;
      bodyHTML = `
        <div class="bodhi-stage-grid">
          <div class="bodhi-canvas-wrap">
            <svg class="bodhi-svg" viewBox="0 0 900 540" preserveAspectRatio="xMidYMid meet">
              <defs>
                <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#F0D9A8" stop-opacity="0.95"/>
                  <stop offset="55%" stop-color="#CBB082" stop-opacity="0.35"/>
                  <stop offset="100%" stop-color="#CBB082" stop-opacity="0"/>
                </radialGradient>
                <linearGradient id="trunkGrad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stop-color="#E5C68A"/>
                  <stop offset="55%" stop-color="#C8A262"/>
                  <stop offset="100%" stop-color="#7EA68C"/>
                </linearGradient>
                <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur"/>
                  <feMerge>
                    <feMergeNode in="blur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              <!-- Subtle sacred mandala halo behind Bodhi canopy -->
              <circle cx="450" cy="235" r="195" fill="none" stroke="rgba(203,176,130,0.12)" stroke-width="1" stroke-dasharray="4 6"/>
              <circle cx="450" cy="235" r="145" fill="none" stroke="rgba(203,176,130,0.10)" stroke-width="1"/>
              <circle cx="450" cy="458" r="110" fill="url(#goldGlow)" opacity="${bloomed ? '0.62' : '0.22'}"/>

              <!-- Luminous Data Roots (数据为根) -->
              <g filter="url(#glowFilter)">
                ${[
                  'M450 448 C 410 468, 320 470, 175 495',
                  'M450 448 C 420 478, 350 492, 260 518',
                  'M450 448 C 480 478, 550 492, 645 518',
                  'M450 448 C 490 468, 580 470, 725 495',
                  'M450 448 C 445 480, 420 505, 390 525',
                  'M450 448 C 455 480, 480 505, 515 525'
                ]
                  .map(
                    (path) => `
                  <path class="bodhi-path" d="${path}" stroke="#E5C68A" stroke-width="2.2"
                    stroke-dasharray="360" stroke-dashoffset="${bloomed ? 0 : 360}" opacity="${bloomed ? 0.85 : 0.25}"/>
                `
                  )
                  .join('')}
              </g>

              <!-- Trunk & 5 Main Golden Branches -->
              <g filter="url(#glowFilter)">
                <path class="bodhi-path" d="M450 452 C 448 390, 446 340, 450 285"
                  stroke="url(#trunkGrad)" stroke-width="14" stroke-dasharray="220" stroke-dashoffset="${bloomed ? 0 : 220}"/>
                <path class="bodhi-path" d="M448 335 C 390 315, 320 295, 245 256"
                  stroke="url(#trunkGrad)" stroke-width="6.5" stroke-dasharray="320" stroke-dashoffset="${bloomed ? 0 : 320}"/>
                <path class="bodhi-path" d="M449 300 C 410 245, 380 200, 345 162"
                  stroke="url(#trunkGrad)" stroke-width="5.5" stroke-dasharray="280" stroke-dashoffset="${bloomed ? 0 : 280}"/>
                <path class="bodhi-path" d="M452 295 C 490 245, 525 200, 565 162"
                  stroke="url(#trunkGrad)" stroke-width="5.5" stroke-dasharray="280" stroke-dashoffset="${bloomed ? 0 : 280}"/>
                <path class="bodhi-path" d="M453 320 C 520 295, 585 280, 655 256"
                  stroke="url(#trunkGrad)" stroke-width="6" stroke-dasharray="320" stroke-dashoffset="${bloomed ? 0 : 320}"/>
                <path class="bodhi-path" d="M454 358 C 515 352, 568 352, 615 348"
                  stroke="url(#trunkGrad)" stroke-width="5.5" stroke-dasharray="260" stroke-dashoffset="${bloomed ? 0 : 260}"/>
              </g>

              <!-- Interactive Bodhi Leaf Nodes -->
              ${d.nodes
                .map((n) => {
                  const isSel = n.id === activeNode.id;
                  return `
                  <g class="bodhi-leaf-node" data-bodhi-node="${n.id}" opacity="${bloomed ? 1 : 0.12}">
                    <ellipse cx="${n.x}" cy="${n.y}" rx="68" ry="34"
                      fill="${isSel ? 'rgba(168,127,73,0.34)' : 'rgba(30,58,54,0.82)'}"
                      stroke="${isSel ? '#F0D9A8' : '#CBB082'}" stroke-width="${isSel ? 2.2 : 1.3}"/>
                    <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="#FAF6EE"
                      font-family="Noto Serif SC, serif" font-size="16" font-weight="600" letter-spacing="2">${n.label}</text>
                    ${n.sub
                      .map((tag, ti) => {
                        const tx = n.x + (ti === 0 ? -74 : 74);
                        const ty = n.y + (ti === 0 ? -42 : 46);
                        return `
                        <g opacity="${bloomed ? 0.92 : 0}">
                          <rect x="${tx - 38}" y="${ty - 13}" width="76" height="24" rx="12"
                            fill="rgba(244,240,232,0.14)" stroke="rgba(203,176,130,0.5)" stroke-width="1"/>
                          <text x="${tx}" y="${ty + 3}" text-anchor="middle" fill="#E9D6B0"
                            font-family="Noto Sans SC, sans-serif" font-size="11.5">${tag}</text>
                        </g>
                      `;
                      })
                      .join('')}
                  </g>
                `;
                })
                .join('')}
            </svg>

            <button class="bodhi-trigger-btn" data-action="trigger-bodhi">
              <span>数字化保护</span>
              ${ICONS.chevronRight}
            </button>
          </div>

          <div class="wf-hero-copy" style="justify-content:space-between">
            <div>
              <span class="section-eyebrow">STAGE 04 · APPLICATION</span>
              <h2>${d.title}</h2>
              <p>${d.desc}</p>
              <div class="bodhi-node-card">
                <div style="font-size:11px;letter-spacing:0.14em;color:var(--brand-gold);margin-bottom:4px">当前聚焦应用节点</div>
                <h4>${activeNode.label} · ${activeNode.sub.join(' / ')}</h4>
                <p>${activeNode.detail}</p>
              </div>
            </div>
            <div>
              <div style="font-size:12px;color:var(--ink-muted);text-align:center;margin-bottom:8px">点击“数字化保护”重播光效生长，点击叶片查看应用详情</div>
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
      <section class="view-stage">
        <div class="museum-page-header">
          <h1>文物数字资源库</h1>
          <div class="en-sub">DIGITAL HERITAGE REPOSITORY · LONGMEN GROTTOES</div>
          <div class="ornament-rule"><span class="line"></span><span class="diamond"></span><span class="line"></span></div>
        </div>

        <div class="repo-search-bar">
          <input id="repoSearchInput" type="text" value="${state.repoQuery}" placeholder="搜索石窟洞窟、流散造像、拓片文献或资产编号（如：古阳洞、万佛洞、LMGK）" />
          <button data-action="repo-search" title="检索">${ICONS.search}</button>
        </div>

        ${
          !showList
            ? `
          <div class="repo-pillars-grid">
            ${DATA.repository.categories
              .map(
                (c) => `
              <article class="repo-pillar ${c.heightClass}" data-repo-cat="${c.id}">
                <img class="repo-pillar-bg" src="${c.img}" alt="${c.title}" />
                <div class="repo-pillar-veil"></div>
                <span class="repo-seal-index">${c.index}</span>
                <h2 class="repo-vertical-title">${c.title}</h2>
                <div class="repo-pillar-footer">
                  <div>
                    <strong>${c.count}</strong>
                    <span>${c.en}</span>
                  </div>
                  <span class="circle-arrow" style="border-color:rgba(203,176,130,0.6);color:#FAF6EE">${ICONS.arrowRight}</span>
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
                <article class="featured-card" data-open-modal="repo" data-item-id="${item.id}">
                  <div class="featured-thumb">
                    <img src="${item.img}" alt="${item.name}" />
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
                </article>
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
      { id: 'microtrace', zh: '微痕浅浮雕三维建模与纹饰智能建库', en: '龙门石窟 · 腾讯探元计划' }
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
                .map((c, idx) => {
                  const globalIdx = start + idx;
                  return `
                  <article class="case-card ${state.dispersedPinned === globalIdx ? 'pinned' : ''}" data-pin-case="${globalIdx}">
                    <div class="case-img-box">
                      <img src="${c.img}" alt="${c.name}" />
                      <span class="case-badge-num">${c.num} / 07</span>
                      <span class="case-badge-type">${c.type}</span>
                      <div class="case-hover-drawer">${c.desc}</div>
                    </div>
                    <div class="case-meta">
                      <h4>${c.name}</h4>
                      <p>${c.loc} · ${c.type}</p>
                    </div>
                  </article>
                `;
                })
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
            <span style="font-family:var(--font-tech);font-size:12.5px;color:var(--ink-muted)">悬停或点击卡片展开项目说明 · 当前展示 0${start + 1}–0${start + 4} / 07 项案例</span>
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
                  <img src="${a.img}" alt="${a.title}" />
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
                ${sliderHTML('dmg-hl-' + idx, h.beforeImg, h.afterImg, '文物现状', '数字复原', '', 50)}
                <div style="display:flex;flex-direction:column;justify-content:center;padding:8px 6px">
                  <span class="section-eyebrow">CASE 0${idx + 1}</span>
                  <h3 style="font-family:var(--font-serif);font-size:19.5px;color:var(--brand-primary);margin:10px 0 6px;line-height:1.38">${h.title}</h3>
                  <div style="font-family:var(--font-tech);font-size:10.5px;letter-spacing:0.08em;color:var(--brand-gold);margin-bottom:14px">${h.en}</div>
                  <p style="font-size:13.5px;line-height:1.85;color:var(--ink-secondary)">${h.desc}</p>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      } else {
        contentHTML = `
          <div class="archive-grid">
            ${d.archives
              .map(
                (a) => `
              <article class="archive-card ${a.wide ? 'span-2' : ''} ${a.tall ? 'row-2' : ''}" data-open-modal="dmg-arc" data-item-id="${a.id}">
                <div class="archive-thumb">
                  <img src="${a.img}" alt="${a.title}" />
                  <span class="media-pill">${a.type === '视频演示' ? ICONS.play : ''} ${a.type}</span>
                </div>
                <div class="archive-label">
                  <span>${a.title}</span>
                  <span style="color:var(--brand-gold);font-size:12px">查看详情 →</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `;
      }
    }

    /* ----- 专题 3：微痕浅浮雕（探元计划） ----- */
    else {
      const d = DATA.outcomes.microtrace;
      if (subKey === 'overview') {
        contentHTML = `
          <div class="wf-hero-split">
            ${sliderHTML('micro-main', d.slider.beforeImg, d.slider.afterImg, d.slider.beforeLabel, d.slider.afterLabel, d.slider.caption, 48)}
            <div class="wf-hero-copy">
              <span class="section-eyebrow">TOPIC 03 · TANYUAN PROGRAM</span>
              <h2>微痕浅浮雕与纹饰智能研究</h2>
              <p>${d.overviewDesc}</p>
              <div class="wf-quote-footer">光度立体成像 · 视觉大模型识读</div>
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
              <article class="micro-card hover-parent">
                ${sliderHTML('mt-card-' + idx, sp.left, sp.right, '原貌', '增强', '', 50)}
                <div class="micro-card-foot" data-open-modal="micro-sp" data-item-id="${idx}">
                  <div>
                    <strong>${sp.title}</strong>
                    <div style="font-size:11.5px;color:var(--ink-muted)">${sp.loc}</div>
                  </div>
                  <span class="circle-arrow">${ICONS.arrowRight}</span>
                </div>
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
              <div style="font-size:12px;color:var(--brand-gold-bright);letter-spacing:0.06em">龙门石窟研究院 × 武汉大学 × 腾讯探元</div>
            </div>
            <div class="pattern-db-hero">
              <span class="hero-badge" style="margin-bottom:14px">INTELLIGENT PATTERN DATABASE</span>
              <h2>纹饰图案数据库</h2>
              <p>基于亚毫米级光度立体三维微痕模型构建 · 支持跨洞窟以图搜纹与时代脉络检索</p>
              <div class="pattern-search">
                <input id="patternSearchInput" type="text" value="${state.patternQuery}" placeholder="搜索龙门石窟文物、洞窟、纹饰名称（如：莲花、忍冬、礼佛）..." />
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
              <span class="en">${t.en}</span>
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
        stepBody = `
          <div class="section-title-bar">
            <span class="accent-bar"></span>
            <h3>① 选择数据</h3>
            <span class="en-tag">搜索并选择需要申请调用的文物数字资源</span>
          </div>
          <div class="selectable-asset-grid">
            ${DATA.security.selectableAssets
              .map(
                (a, i) => `
              <div class="select-asset-card ${state.usageAssetIdx === i ? 'selected' : ''}" data-select-asset="${i}">
                <img src="${a.img}" alt="${a.name}" />
                <span class="select-check">${ICONS.check}</span>
                <div class="select-asset-caption">
                  <span>${a.name}</span>
                  <small>${a.id}</small>
                </div>
              </div>
            `
              )
              .join('')}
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
                <input class="luxury-input" data-bind="usageOrg" value="${state.usageOrg}" />
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用项目<span class="req">*</span></div>
                <input class="luxury-input" data-bind="usageProject" value="${state.usageProject}" />
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用说明<span class="req">*</span></div>
                <textarea class="luxury-textarea" rows="2" data-bind="usageNote">${state.usageNote}</textarea>
              </div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用期限<span class="req">*</span></div>
                <div style="display:flex;align-items:center;gap:12px">
                  <input class="luxury-input" type="date" data-bind="usageStart" value="${state.usageStart}" />
                  <span style="color:var(--ink-muted)">至</span>
                  <input class="luxury-input" type="date" data-bind="usageEnd" value="${state.usageEnd}" />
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
                    ? `<div class="watermark-overlay-text ${state.usageWatermarkPos}">${state.usageWatermarkText || '龙门石窟 · 讲解用'}</div>`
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
                <input class="luxury-input" data-bind-live="usageWatermarkText" value="${state.usageWatermarkText}" />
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
                <div style="font-size:12px;color:var(--ink-secondary);line-height:1.6">用途：${state.usagePurpose} · ${state.usageOrg}<br/>规格：${state.usageSpec}</div>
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
              <div class="ledger-kv"><span>申请用途</span><strong>${state.usagePurpose}（${state.usageOrg}）</strong></div>
              <div class="ledger-kv"><span>审批状态</span><strong style="color:var(--status-ok)">✓ 已通过全部内部审批</strong></div>
              <div class="ledger-kv"><span>生成版本</span><strong>V2.1（适用级）</strong></div>
              <div class="ledger-kv"><span>图片规格</span><strong>${state.usageSpec}</strong></div>
              <div class="ledger-kv"><span>水印信息</span><strong>含水印（${state.usageWatermarkText}）</strong></div>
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
                <div style="font-size:12px;color:var(--ink-secondary)">单位：${state.usageOrg}</div>
              </div>
            </div>
            <div>
              <div class="luxury-form-row">
                <div class="form-pill-label">使用结果<span class="req">*</span></div>
                <textarea class="luxury-textarea" rows="2" data-bind="usageResult">${state.usageResult}</textarea>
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
              <div class="ledger-kv"><span>使用单位</span><strong>${state.usageOrg}</strong></div>
              <div class="ledger-kv"><span>使用用途</span><strong>${state.usagePurpose}</strong></div>
              <div class="ledger-kv"><span>数据资源</span><strong>${chosenAsset.id}</strong></div>
              <div class="ledger-kv"><span>申请时间</span><strong>2025-01-18 10:24</strong></div>
            </div>
            <div class="ledger-card">
              <h4>加工版本及水印</h4>
              <img src="${chosenAsset.img}" style="width:100%;height:94px;object-fit:cover;border-radius:6px;margin-bottom:10px" />
              <div class="ledger-kv"><span>加工版本</span><strong>适用级 · V1.0</strong></div>
              <div class="ledger-kv"><span>水印状态</span><strong>已添加（${state.usageWatermarkText}）</strong></div>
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
            <div class="ledger-card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:linear-gradient(180deg,#FAF8F3 0%,#EFECE4 100%)">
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
          <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border-hairline)">
            <div style="font-size:13.5px;color:var(--ink-secondary)">选择或检索文物数字资产编号，追溯版本演化、处理记录与使用去向。</div>
            <div style="display:flex;gap:8px">
              ${DATA.security.traceabilityRecords
                .map(
                  (r, i) => `
                <button class="radio-chip ${state.traceIdx === i ? 'active' : ''}" data-trace-idx="${i}">${r.id} · ${r.name}</button>
              `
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
          <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border-hairline)">
            <div style="font-size:13.5px;color:var(--ink-secondary)">存储备份查询：展示文物数字资产的主存储、本地加密与异地容灾实时状态。</div>
            <div style="display:flex;gap:8px">
              ${DATA.security.backupAssets
                .map(
                  (item, i) => `
                <button class="radio-chip ${state.backupIdx === i ? 'active' : ''}" data-backup-idx="${i}">${item.id} · ${item.name}</button>
              `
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
      </section>
    `;
  }

  /* ---------- VIEW 6: 数字项目管理 ---------- */
  function renderProjects() {
    return `
      <section class="view-stage">
        <div class="museum-page-header">
          <h1>数字项目管理</h1>
          <div class="en-sub">DIGITAL CONSERVATION PROJECTS & DELIVERABLE TRACKING</div>
          <div class="ornament-rule"><span class="line"></span><span class="diamond"></span><span class="line"></span></div>
        </div>

        <div class="proj-kpi-grid">
          <div class="proj-kpi-card"><div><strong>6 项</strong><span>重点在研与示范工程</span></div><span class="meta-pill-tag">2025–2026</span></div>
          <div class="proj-kpi-card"><div><strong>88%</strong><span>年度总体里程碑完成率</span></div><span class="status-badge-ok">按期推进</span></div>
          <div class="proj-kpi-card"><div><strong>5 大硬件</strong><span>CAVE / 全息舱 / OLED / 触控屏</span></div><span class="meta-pill-tag">软硬联动</span></div>
          <div class="proj-kpi-card"><div><strong>12,591+</strong><span>入库高精度文物数字资产</span></div><span class="meta-pill-tag">统一底座</span></div>
        </div>

        <div class="proj-cards-grid">
          ${DATA.projects
            .map(
              (p) => `
            <article class="proj-card">
              <div class="proj-card-head">
                <img src="${p.img}" alt="${p.name}" />
                <span class="media-pill">${p.status}</span>
              </div>
              <div class="proj-card-body">
                <div style="font-family:var(--font-tech);font-size:11px;color:var(--brand-gold);letter-spacing:0.1em">${p.code}</div>
                <h3 style="font-family:var(--font-serif);font-size:17px;color:var(--ink-primary);margin:4px 0 6px">${p.name}</h3>
                <p style="font-size:12.8px;color:var(--ink-secondary);line-height:1.7">${p.desc}</p>
                <div class="proj-progress-track"><div class="proj-progress-fill" style="width:${p.progress}%"></div></div>
                <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-muted)">
                  <span>承研单元：${p.lead}</span>
                  <strong style="color:var(--brand-primary);font-family:var(--font-tech)">${p.progress}%</strong>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    `;
  }

  /* ---------- Modals & AI Drawer ---------- */
  function renderModal() {
    if (!state.modalData) return '';
    const m = state.modalData;
    return `
      <div class="modal-backdrop" data-action="close-modal">
        <div class="modal-card" onclick="event.stopPropagation()">
          <div class="modal-head">
            <h3>${m.title}</h3>
            <button class="modal-close" data-action="close-modal">${ICONS.close}</button>
          </div>
          <div class="modal-body">
            ${
              m.compare
                ? `<div style="height:400px;margin-bottom:18px">${sliderHTML('modal-cmp', m.left, m.right, '常规原貌', '微痕增强', m.sub, 50)}</div>`
                : `<img src="${m.img}" alt="${m.title}" style="width:100%;max-height:420px;object-fit:contain;background:var(--bg-stage-dark);border-radius:var(--radius-md);margin-bottom:18px" />`
            }
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span class="meta-pill-tag">${m.meta || '龙门石窟文物数据底座 · 归档数字资源'}</span>
              <span style="font-family:var(--font-tech);font-size:12px;color:var(--brand-gold)">VERIFIED ARCHIVE RECORD</span>
            </div>
            <p style="font-size:14px;line-height:1.85;color:var(--ink-secondary)">${m.desc}</p>
          </div>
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
              <div style="font-size:11.5px;color:var(--brand-gold-bright);margin-top:2px">${DATA.aiAssistant.role}</div>
            </div>
            <button class="modal-close" data-action="toggle-ai">${ICONS.close}</button>
          </div>
          <div class="ai-chat-body" id="aiChatBody">
            ${state.aiMessages
              .map((msg) => `<div class="chat-bubble ${msg.role}">${msg.text}</div>`)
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

  /* ---------- Main Render & Event Wiring ---------- */
  function render() {
    const app = document.getElementById('app');
    let viewHTML = '';
    if (state.view === 'home') viewHTML = renderHome();
    else if (state.view === 'lab-overview') viewHTML = renderLabOverview();
    else if (state.view === 'workflow') viewHTML = renderWorkflow();
    else if (state.view === 'repository') viewHTML = renderRepository();
    else if (state.view === 'outcomes') viewHTML = renderOutcomes();
    else if (state.view === 'security') viewHTML = renderSecurity();
    else if (state.view === 'projects') viewHTML = renderProjects();

    app.innerHTML = `
      <div class="ambient-hills"></div>
      <div class="app-shell">
        ${renderHeader()}
        ${viewHTML}
      </div>
      ${renderModal()}
      ${renderAiDrawer()}
    `;

    bindEvents(app);
    bindCompareSliders(app);
  }

  function bindEvents(root) {
    // Go home
    root.querySelectorAll('[data-action="go-home"]').forEach((el) =>
      el.addEventListener('click', () => navigate({ view: 'home' }))
    );

    // Top nav & direct nav clicks
    root.querySelectorAll('[data-nav]').forEach((el) =>
      el.addEventListener('click', () => navigate({ view: el.dataset.nav }))
    );

    // Home module cards: hover switches preview hero, click enters module
    root.querySelectorAll('[data-home-mod]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const idx = Number(el.dataset.homeMod);
        if (state.homeActiveMod !== idx) {
          state.homeActiveMod = idx;
          render();
        }
      });
      el.addEventListener('click', () => navigate({ view: el.dataset.navClick }));
    });

    // Home workflow ribbon
    root.querySelectorAll('[data-go-wf]').forEach((el) =>
      el.addEventListener('click', () => navigate({ view: 'workflow', wfStage: el.dataset.goWf }))
    );

    // Home bottom featured cards
    root.querySelectorAll('[data-home-feat]').forEach((el) =>
      el.addEventListener('click', () => {
        const target = DATA.homeFeatured[Number(el.dataset.homeFeat)].target;
        navigate(target);
      })
    );

    // Lab overview sidebar tabs
    root.querySelectorAll('[data-lab-id]').forEach((el) =>
      el.addEventListener('click', () => {
        state.activeLab = el.dataset.labId;
        render();
      })
    );

    // Workflow stage switcher & sub interactions
    root.querySelectorAll('[data-wf-stage]').forEach((el) =>
      el.addEventListener('click', () => {
        state.wfStage = el.dataset.wfStage;
        render();
      })
    );
    root.querySelectorAll('[data-wf-collect]').forEach((el) =>
      el.addEventListener('click', () => {
        state.wfCollectActive = Number(el.dataset.wfCollect);
        render();
      })
    );
    root.querySelectorAll('[data-wf-platform]').forEach((el) =>
      el.addEventListener('click', () => {
        const target = DATA.workflow.database.platforms[Number(el.dataset.wfPlatform)].target;
        navigate(target);
      })
    );
    root.querySelectorAll('[data-toggle-method]').forEach((el) =>
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.toggleMethod);
        if (state.wfOpenMethods.includes(idx)) state.wfOpenMethods = state.wfOpenMethods.filter((i) => i !== idx);
        else state.wfOpenMethods.push(idx);
        render();
      })
    );
    root.querySelectorAll('[data-bodhi-node]').forEach((el) =>
      el.addEventListener('click', () => {
        state.bodhiActiveNode = el.dataset.bodhiNode;
        render();
      })
    );
    const triggerBodhi = root.querySelector('[data-action="trigger-bodhi"]');
    if (triggerBodhi) {
      triggerBodhi.addEventListener('click', () => {
        state.bodhiBloomed = false;
        render();
        setTimeout(() => {
          state.bodhiBloomed = true;
          render();
        }, 120);
      });
    }

    // Repository search & category cards
    root.querySelectorAll('[data-repo-cat]').forEach((el) =>
      el.addEventListener('click', () => {
        state.repoCategory = el.dataset.repoCat;
        render();
      })
    );
    const repoReset = root.querySelector('[data-action="repo-reset"]');
    if (repoReset) {
      repoReset.addEventListener('click', () => {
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
      repoInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doRepoSearch(); });
    }
    const repoSearchBtn = root.querySelector('[data-action="repo-search"]');
    if (repoSearchBtn) repoSearchBtn.addEventListener('click', doRepoSearch);

    // Outcomes topic & sub-tabs
    root.querySelectorAll('[data-outcome-topic]').forEach((el) =>
      el.addEventListener('click', () => {
        state.outcomeTopic = el.dataset.outcomeTopic;
        state.outcomeSub = 'overview';
        render();
      })
    );
    root.querySelectorAll('[data-outcome-sub]').forEach((el) =>
      el.addEventListener('click', () => {
        state.outcomeSub = el.dataset.outcomeSub;
        render();
      })
    );
    const prevBtn = root.querySelector('[data-action="disp-prev"]');
    if (prevBtn) prevBtn.addEventListener('click', () => { state.dispersedPage = Math.max(0, state.dispersedPage - 1); render(); });
    const nextBtn = root.querySelector('[data-action="disp-next"]');
    if (nextBtn) nextBtn.addEventListener('click', () => { state.dispersedPage = Math.min(3, state.dispersedPage + 1); render(); });
    root.querySelectorAll('[data-disp-page]').forEach((el) =>
      el.addEventListener('click', () => { state.dispersedPage = Number(el.dataset.dispPage); render(); })
    );
    root.querySelectorAll('[data-pin-case]').forEach((el) =>
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.pinCase);
        state.dispersedPinned = state.dispersedPinned === idx ? -1 : idx;
        render();
      })
    );
    root.querySelectorAll('[data-pattern-nav]').forEach((el) =>
      el.addEventListener('click', () => { state.patternNav = el.dataset.patternNav; render(); })
    );
    const pSearchBtn = root.querySelector('[data-action="pattern-search"]');
    const pSearchInput = root.querySelector('#patternSearchInput');
    if (pSearchBtn && pSearchInput) {
      const runP = () => { state.patternQuery = pSearchInput.value; render(); };
      pSearchBtn.addEventListener('click', runP);
      pSearchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runP(); });
    }

    // Security module tabs & 7-step workflow controls
    root.querySelectorAll('[data-sec-tab]').forEach((el) =>
      el.addEventListener('click', () => { state.secTab = el.dataset.secTab; render(); })
    );
    root.querySelectorAll('[data-usage-step]').forEach((el) =>
      el.addEventListener('click', () => { state.usageStep = Number(el.dataset.usageStep); render(); })
    );
    root.querySelectorAll('[data-select-asset]').forEach((el) =>
      el.addEventListener('click', () => { state.usageAssetIdx = Number(el.dataset.selectAsset); render(); })
    );
    root.querySelectorAll('[data-usage-purpose]').forEach((el) =>
      el.addEventListener('click', () => { state.usagePurpose = el.dataset.usagePurpose; render(); })
    );
    root.querySelectorAll('[data-usage-disposal]').forEach((el) =>
      el.addEventListener('click', () => { state.usageDisposal = el.dataset.usageDisposal; render(); })
    );
    root.querySelectorAll('[data-wm-mode]').forEach((el) =>
      el.addEventListener('click', () => { state.usageVersionMode = el.dataset.wmMode; render(); })
    );
    root.querySelectorAll('[data-wm-pos]').forEach((el) =>
      el.addEventListener('click', () => { state.usageWatermarkPos = el.dataset.wmPos; render(); })
    );
    root.querySelectorAll('[data-bind]').forEach((el) =>
      el.addEventListener('change', () => { state[el.dataset.bind] = el.value; })
    );
    root.querySelectorAll('[data-bind-live]').forEach((el) =>
      el.addEventListener('input', () => {
        state[el.dataset.bindLive] = el.value;
        const wmEl = root.querySelector('.watermark-overlay-text');
        if (wmEl) wmEl.textContent = el.value || '龙门石窟 · 讲解用';
      })
    );
    const simApprove = root.querySelector('[data-action="simulate-approve"]');
    if (simApprove) simApprove.addEventListener('click', () => { state.usageApproved = true; render(); });
    const simDl = root.querySelector('[data-action="simulate-download"]');
    if (simDl) simDl.addEventListener('click', () => { state.usageDownloaded = true; render(); });
    const restartBtn = root.querySelector('[data-action="usage-restart"]');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        state.usageStep = 1;
        state.usageApproved = false;
        state.usageDownloaded = false;
        render();
      });
    }
    root.querySelectorAll('[data-trace-idx]').forEach((el) =>
      el.addEventListener('click', () => { state.traceIdx = Number(el.dataset.traceIdx); render(); })
    );
    root.querySelectorAll('[data-backup-idx]').forEach((el) =>
      el.addEventListener('click', () => { state.backupIdx = Number(el.dataset.backupIdx); render(); })
    );

    // Detail Modals
    root.querySelectorAll('[data-open-modal]').forEach((el) =>
      el.addEventListener('click', () => {
        const kind = el.dataset.openModal;
        const id = el.dataset.itemId;
        if (kind === 'repo') {
          const item = DATA.repository.sampleItems.find((x) => x.id === id);
          if (item) state.modalData = { title: item.name, img: item.img, meta: `${item.id} · ${item.era} · ${item.format} · ${item.size}`, desc: item.desc };
        } else if (kind === 'disp-arc') {
          const item = DATA.outcomes.dispersed.archives.find((x) => x.id === id);
          if (item) state.modalData = { title: item.title, img: item.img, meta: `${item.id} · ${item.era} · ${item.tag}`, desc: item.desc };
        } else if (kind === 'dmg-arc') {
          const item = DATA.outcomes.damaged.archives.find((x) => x.id === id);
          if (item) state.modalData = { title: item.title, img: item.img, meta: `${item.id} · ${item.type}`, desc: item.desc };
        } else if (kind === 'micro-sp') {
          const sp = DATA.outcomes.microtrace.specimens[Number(id)];
          if (sp) state.modalData = { title: sp.title, compare: true, left: sp.left, right: sp.right, sub: sp.loc, meta: `探元计划 · 微痕浅浮雕法线增强 · ${sp.loc}`, desc: '通过多方向光度立体三维重建与法线增强渲染，清晰揭示千年风化表面下的细微浅浮雕刀痕与造像铭文细节。' };
        } else if (kind === 'motif') {
          const m = DATA.outcomes.microtrace.patternMotifs[Number(id)];
          if (m) state.modalData = { title: m.name, img: m.img, meta: `${m.cave} · 视觉大模型识别置信度 ${m.similarity}`, desc: '该纹饰已收录入龙门石窟浅浮雕纹饰图案智能数据集，支持跨窟龛形态相似度比对与时代演变谱系追踪。' };
        }
        render();
      })
    );
    root.querySelectorAll('[data-action="close-modal"]').forEach((el) =>
      el.addEventListener('click', () => { state.modalData = null; render(); })
    );

    // AI Assistant Drawer
    root.querySelectorAll('[data-action="toggle-ai"]').forEach((el) =>
      el.addEventListener('click', () => { state.aiOpen = !state.aiOpen; render(); })
    );
    root.querySelectorAll('[data-ai-q]').forEach((el) =>
      el.addEventListener('click', () => {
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
        state.aiMessages.push({ role: 'user', text });
        const matched = DATA.aiAssistant.qa.find((x) => text.includes('实验室') && x.q.includes('空间') || text.includes('流散') && x.q.includes('流散') || text.includes('安全') && x.q.includes('安全') || text.includes('万佛') && x.q.includes('万佛'));
        state.aiMessages.push({
          role: 'bot',
          text: matched
            ? matched.a
            : '已为您检索龙门石窟私有文物知识库：您可以在上方导航栏直接切换查看六大实验室、文物数字资源库、流散/残损/探元三大科研成果专题，以及七步数字资产合规安全流程。'
        });
        render();
        const body = document.getElementById('aiChatBody');
        if (body) body.scrollTop = body.scrollHeight;
      };
      aiSend.addEventListener('click', sendMsg);
      aiInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMsg(); });
    }
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', render);
})();
