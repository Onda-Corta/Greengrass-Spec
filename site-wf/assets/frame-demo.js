/* Sample pages only: draws Core's frame with the loose-panel classes of wf.css (Layout/AppFrame, Layout/Panel,
   Navigation/Sidebar, Layout/BrandStrip, Navigation/SidebarFoot, Navigation/PrincipalPanel, Navigation/TabBar) and
   keeps the states as attributes on .frame: data-sidebar, data-open, data-nav. The motion is CSS; this script only
   flips attributes, measures the one height (the navigation's, when the account opens) and places the tooltip.
   Navigation and labels are the platform's (nav-data.ts and strings.ts, Spanish), as in the phase 1 reference;
   module content and the principals' rows are sample («Muestra»).
   URL: ?modo=dark, dir=rtl, sb=collapsed|expanded, open=principal|account, nav=1, uno=1 (one principal),
   largo=1 (long account name), tip=<module id>|account|toggle; fp / fm / fu / fn / fc (0..1) freeze an instant of
   the fold, the principals panel, the account, the phone's navigation and a section. */
(function () {
  var Q = new URLSearchParams(location.search), root = document.documentElement;
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var ic = function (n, s) { return window.ic(n, s || 'md'); };
  var SAMPLE = 'Muestra';
  var SECTIONS = [
    ['Estrategia', [['adn', 'ADN de marca', 'heart', 1], ['identidad', 'Identidad visual', 'image', 1], ['voz', 'Voz y tono', 'message-square', 1], ['estrategia', 'Estrategia de contenido', 'clipboard-list', 1]]],
    ['Escucha', [['social', 'Monitor social', 'messages-square', 0], ['monitor', 'Monitor de difusión', 'tv', 1], ['anuncios', 'Monitor de anuncios', 'banknote', 1]]],
    ['Creación', [['builder', 'Constructor', 'hammer', 1], ['advocacy', 'Advocates', 'megaphone', 1]]],
    ['Distribución', [['prensa', 'Prensa', 'newspaper', 0], ['redes', 'Redes', 'share-2', 0]]],
    ['Resultados', [['panel', 'Panel', 'layout-dashboard', 0], ['informe', 'Informe al cliente', 'file-text', 0], ['cobertura', 'Cobertura', 'chart-column', 0]]],
    ['Coalición', [['coalicion', 'Fideicomiso de coalición', 'shield-check', 1]]]
  ];
  var TABS = [['adn', 'heart', 'ADN de marca'], ['estrategia', 'clipboard-list', 'Estrategia'], ['monitor', 'tv', 'Monitor'], ['builder', 'hammer', 'Constructor']];
  var MARK = '<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="7" fill="currentColor"/></svg>';

  function sidebarHtml(o) {
    var mark = o.uno ? '<span class="brand-mark" aria-hidden="true">' + MARK + '</span>'
      : '<button class="brand-mark" type="button" data-menu-btn="principal" aria-expanded="false" aria-controls="principals" aria-label="Cambiar de titular: Demo · Organización" data-tip="Cambiar de titular">' + MARK + '</button>';
    var nav = SECTIONS.map(function (s, si) {
      return '<div class="sidebar-sec" style="--rows:' + s[1].length + '"><button class="sb-sec-head" type="button" data-act="sec" aria-expanded="true"><span>' + esc(s[0]) + '</span>' + ic('chevron-down', 'sm') + '</button><div class="sidebar-rows">' +
        s[1].map(function (m, i) { return '<a class="sb-item' + (m[3] ? '' : ' is-soon') + '" href="#" data-mod="' + m[0] + '" style="--row-i:' + i + '" data-tip="' + esc(m[1]) + '"' + (m[0] === o.current ? ' aria-current="page"' : '') + '>' + ic(m[2]) + '<span>' + esc(m[1]) + '</span></a>'; }).join('') + '</div></div>';
    }).join('');
    var rows = [['moon', 'Modo oscuro', 'mode'], ['globe', 'English', 'lang'], null, ['settings', 'Ajustes'], null, ['log-out', 'Cerrar sesión']], ri = 0, si = 0;
    var acct = '<div class="sidebar-account-title" style="--row-i:0;--sep-i:0"><span>' + esc(o.user) + '</span><span>Administración</span></div>' + rows.map(function (r) {
      if (!r) { si++; return '<div class="sidebar-account-sep" aria-hidden="true" style="--row-i:' + ri + ';--sep-i:' + (si - 1) + '"></div>'; }
      return '<button class="sb-item" type="button" style="--row-i:' + (ri++) + ';--sep-i:' + si + '"' + (r[2] ? ' data-act="' + r[2] + '"' : '') + (r[2] === 'lang' ? ' lang="en"' : '') + '>' + ic(r[0]) + '<span>' + esc(r[1]) + '</span></button>';
    }).join('');
    return '<aside class="sidebar loose-panel" id="sidebar"><div class="sidebar-top">' +
      '<div class="sidebar-part"><div class="sidebar-part-in sidebar-strip"><div class="brand-strip">' + mark +
      '<a class="brand-link" href="#"' + (o.uno ? '' : ' data-rail-menu="principal"') + ' aria-label="Panel: Demo"><span class="brand-org-logo is-mark" aria-hidden="true"></span><span class="brand-org-name">Demo</span></a></div></div></div>' +
      '<nav class="sidebar-part sidebar-nav" aria-label="Navegación principal"><div class="sidebar-nav-in">' + nav + '</div></nav></div>' +
      '<footer class="sidebar-part"><div class="sidebar-part-in sidebar-foot"><div class="sidebar-account-rows" id="account-rows" role="group" aria-label="Menú de la cuenta">' + acct + '</div>' +
      '<button class="sidebar-account" type="button" data-menu-btn="account" aria-expanded="false" aria-controls="account-rows" aria-label="Menú de la cuenta: ' + esc(o.user) + '" data-tip="' + esc(o.user) + ' · Administración" data-tip-always><span class="avatar">' + ic('user', 'sm') + '</span><span class="sidebar-account-text"><span class="semibold t-sm">' + esc(o.user) + '</span><span class="t-xs">Administración</span></span>' + ic('chevron-up', 'sm') + '</button>' +
      '<button class="btn btn-icon sidebar-toggle" type="button" data-act="sb">' + ic('chevrons-left') + '</button></div></footer></aside>';
  }
  function principalsHtml() {
    var group = function (icon, label, rows, sample) { return '<div class="principal-group" role="group"><div class="principal-group-head">' + ic(icon, 'xs') + '<span class="group-label">' + label + '</span>' + (sample ? '<span class="principal-group-count">' + rows.length + '</span><span class="badge">' + SAMPLE + '</span>' : '') + '</div>' + rows.join('') + '</div>'; };
    var bar = function (person) { return function (w) { return '<button class="principal-row" type="button" aria-label="' + SAMPLE + '" style="--bar:' + w + '%"><span class="principal-av' + (person ? ' is-person' : '') + '" aria-hidden="true"></span><span class="skel skel-line"></span></button>'; }; };
    return '<div class="principals loose-panel" id="principals" role="group" aria-label="Titulares de Demo"><div class="principals-in">' +
      group('building', 'Organización', ['<button class="principal-row" type="button" aria-current="true"><span class="principal-av" aria-hidden="true">D</span><span class="principal-row-text">Demo</span>' + ic('check', 'sm') + '<span class="sr-only"> (Puesto)</span></button>']) +
      group('vote', 'Candidaturas', [62, 48].map(bar(true)), true) + group('users', 'Comités', [70, 54, 66, 44, 58].map(bar(false)), true) + '</div></div>';
  }
  function cards() {
    var c = function (a, b, d) { return '<div class="card demo-card"><span class="skel skel-line" style="width:' + a + '%"></span><span class="skel skel-block" style="height:96px"></span><span class="skel skel-line" style="width:' + b + '%"></span><span class="skel skel-line" style="width:' + d + '%"></span></div>'; };
    return '<div class="demo-grid" aria-hidden="true">' + c(40, 90, 75) + c(55, 80, 60) + c(35, 95, 70) + '<div class="card demo-card demo-wide">' + [24, 96, 88, 92, 70, 84].map(function (w) { return '<span class="skel skel-line" style="width:' + w + '%"></span>'; }).join('') + '</div></div>';
  }
  function moduleHtml(o) {
    var head = '<header class="module-head"><div class="module-head-id"><div class="module-head-crumb"><span>' + esc(o.section) + '</span>' + ic('chevron-right', 'xs') + '</div><div class="module-head-title"><h1>' + esc(o.title) + '</h1><span class="badge badge-info">Beta</span><span class="badge">' + SAMPLE + '</span></div><p class="module-head-desc">' + esc(o.desc) + '</p></div></header>';
    if (o.panels) return '<main class="frame-module is-panels is-fill" id="content" tabindex="-1"><div class="frame-module-in"><div class="frame-module-head">' + head + '</div>' +
      '<div class="frame-module-panels"><section class="loose-panel is-fill demo-brief" aria-label="Encargo"><div class="stack-3"><span class="group-label">Encargo</span><div class="textarea demo-field" aria-hidden="true"><span class="skel skel-line" style="width:70%"></span><span class="skel skel-line" style="width:52%"></span></div><span class="t-xs muted">Encargos anteriores · ' + SAMPLE + '</span><span class="skel skel-line" style="width:40%"></span><span class="skel skel-line" style="width:34%"></span></div></section>' +
      '<section class="loose-panel demo-list" aria-label="Piezas"><div class="stack-2"><span class="group-label">Piezas</span>' + ['Comunicado de prensa', 'Publicación en redes', 'Guion de 30 segundos'].map(function (t) { return '<label class="checkrow t-sm" style="font-size:var(--text-sm);min-height:var(--space-10)"><span class="checkbox on">' + ic('check', 'xs') + '</span>' + t + '</label>'; }).join('') +
      '<button class="btn btn-primary btn-block" type="button">Preparar</button></div></section></div></div></main>';
    return '<main class="frame-module' + (o.fill ? ' is-fill' : '') + '" id="content" tabindex="-1"><div class="frame-module-in">' +
      '<div class="frame-module-body">' + head + '<div class="page">' + cards() + '</div><footer class="module-foot"><p lang="es">Hecho en el archipiélago de Puerto Rico 🇵🇷</p></footer></div></div></main>';
  }
  function tabsHtml(cur) {
    return '<nav class="tabbar-panel loose-panel" id="tabs" aria-label="Principal"><div class="tabbar">' + TABS.map(function (t) { return '<a class="bt" href="#" aria-label="' + esc(t[2]) + '"' + (t[0] === cur ? ' aria-current="page"' : '') + '>' + ic(t[1], 'lg') + '<span aria-hidden="true">' + esc(t[2].split(' ')[0] === 'ADN' ? 'ADN' : t[2]) + '</span></a>'; }).join('') +
      '<button class="bt" type="button" data-act="nav" aria-expanded="false" aria-controls="side">' + ic('ellipsis', 'lg') + '<span>Más</span></button></div></nav>';
  }
  window.FrameDemo = { tabsHtml: tabsHtml };

  /* ---------- Draw ---------- */
  window.FrameDemo.boot = function (cfg) {
    cfg = cfg || {};
    if (Q.get('dir') === 'rtl' || cfg.rtl) root.dir = 'rtl';
    if (Q.get('modo') === 'dark') root.setAttribute('data-color-mode', 'dark');
    var uno = Q.get('uno') === '1' || !!cfg.uno, cur = cfg.current || 'monitor';
    var o = { uno: uno, current: cur, user: Q.get('largo') === '1' ? 'Cuenta de demostración de la Alianza Ciudadana' : 'Cuenta de demostración',
      section: cfg.section || 'Escucha', title: cfg.title || 'Monitor de difusión', desc: cfg.desc || 'La parrilla del día, resumida por emisora y por tema', panels: !!cfg.panels, fill: Q.get('fill') === '1' || !!cfg.fill };
    var st = document.createElement('style');
    st.textContent = '.frame.snap, .frame.snap * { transition: none !important; }' +
      '.demo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: var(--space-4); } .demo-card { padding: var(--space-5); display: flex; flex-direction: column; gap: var(--space-3); min-width: 0; } .demo-wide { grid-column: 1 / -1; }' +
      '.demo-brief { flex: 2; padding: var(--space-5); } .demo-list { flex: 1; padding: var(--space-4); } .demo-field { min-height: 12rem; display: flex; flex-direction: column; gap: var(--space-3); }' +
      '@media (max-width: 767.98px) { .frame-module-panels { flex-direction: column; } .demo-brief, .demo-list { flex: none; width: 100%; } .demo-field { min-height: 6rem; } }';
    document.head.appendChild(st);
    document.body.insertAdjacentHTML('afterbegin', '<a class="skip-link" href="#content">Saltar al contenido</a><div class="frame snap" id="frame" data-sidebar="expanded" data-open="" data-nav="">' +
      '<div class="frame-side" id="side">' + sidebarHtml(o) + '</div><div class="scrim frame-scrim" id="scrim" aria-hidden="true"></div>' +
      '<div class="frame-principals" id="principals-wrap">' + (uno ? '' : principalsHtml()) + '</div>' + moduleHtml(o) + tabsHtml(cur) +
      '<div class="tooltip frame-tip" id="tip" role="tooltip" hidden></div></div>');
    run(uno);
  };

  /* ---------- States ---------- */
  function run(uno) {
    var $ = function (id) { return document.getElementById(id); };
    var fr = $('frame'), side = $('side'), sb = $('sidebar'), tip = $('tip'), opener = null;
    var PHONE = matchMedia('(max-width: 767.98px)'), TABLET = matchMedia('(min-width: 768px) and (max-width: 1023.98px)');
    var frozen = ['fp', 'fm', 'fu', 'fn', 'fc'].some(function (k) { return Q.has(k); });
    var col = function () { return fr.dataset.sidebar === 'collapsed' && !PHONE.matches; };
    function sync() {
      var c = col(), ph = PHONE.matches, navOpen = fr.dataset.nav === 'open', open = fr.dataset.open;
      side.inert = ph && !navOpen; $('content').inert = ph && navOpen;
      var bm = sb.querySelector('.brand-mark'); if (bm.tagName === 'BUTTON') bm.inert = c;
      sb.querySelectorAll('.sidebar-sec').forEach(function (s) { s.querySelector('.sb-sec-head').inert = c; s.querySelector('.sidebar-rows').inert = s.classList.contains('is-closed'); });
      var t = sb.querySelector('.sidebar-toggle'), text = c ? 'Expandir barra lateral' : 'Contraer barra lateral';
      t.setAttribute('aria-label', text); t.dataset.tip = text; t.setAttribute('aria-expanded', String(!c));
      sb.querySelector('.brand-link').setAttribute('aria-label', c && !uno ? 'Cambiar de titular: Demo' : 'Panel: Demo');
      $('principals-wrap').inert = open !== 'principal';
      $('account-rows').inert = open !== 'account';
      document.querySelectorAll('[data-menu-btn]').forEach(function (b) { b.setAttribute('aria-expanded', String(b.dataset.menuBtn === open)); });
      $('tabs').querySelector('[data-act="nav"]').setAttribute('aria-expanded', String(navOpen));
    }
    /* The navigation scrolls on its block axis only: a focused control wider than the rail must not scroll it sideways. */
    sb.querySelector('.sidebar-nav').addEventListener('scroll', function () { if (this.scrollLeft) this.scrollLeft = 0; });
    /* The one measured height: the navigation's natural height with the rows closed, and the first row's. */
    function measure() {
      var nv = sb.querySelector('.sidebar-nav'), ft = sb.querySelector('.sidebar-foot');
      fr.classList.add('snap'); nv.style.setProperty('--account-nav', '0'); ft.style.setProperty('--account-open', '0'); sb.style.removeProperty('--fr-nav-natural');
      sb.style.setProperty('--fr-title-h', (sb.querySelector('.sidebar-account-title').offsetHeight + 4) + 'px');
      sb.style.setProperty('--fr-nav-natural', nv.offsetHeight + 'px');
      nv.style.removeProperty('--account-nav'); ft.style.removeProperty('--account-open'); void fr.offsetWidth; if (!frozen) fr.classList.remove('snap');
    }
    function setMenu(name, from) {
      if (name === 'principal' && uno) return;
      if (name) { opener = from || opener; if (name === 'account') measure(); }
      hideTip(); fr.dataset.open = name || ''; sync();
      if (name) { var f = (name === 'principal' ? $('principals') : $('account-rows')).querySelector('[aria-current], button'); if (f) f.focus({ preventScroll: true }); }
      else if (from !== false) { var op = opener && opener.offsetParent && !opener.closest('[inert]') ? opener : sb.querySelector('.sidebar-account'); op.focus({ preventScroll: true }); }
    }
    function setSb(next) { if (PHONE.matches) return; if (fr.dataset.open) setMenu('', false); fr.dataset.sidebar = next; sync(); hideTip(); sb.querySelector('.sidebar-toggle').focus({ preventScroll: true }); }
    function setNav(open) {
      if (!PHONE.matches) return; if (fr.dataset.open) setMenu('', false); fr.dataset.nav = open ? 'open' : ''; sync();
      (open ? sb.querySelector('button.brand-mark, .brand-link') : $('tabs').querySelector('[data-act="nav"]')).focus({ preventScroll: true });
    }
    function hideTip() { tip.hidden = true; }
    function showTip(el) {
      if (!el || !el.dataset.tip || PHONE.matches || el.closest('[inert]')) return hideTip();
      if (el.closest('.sidebar') && !el.hasAttribute('data-tip-always') && !col()) return hideTip();
      tip.textContent = el.dataset.tip; tip.hidden = false;
      var c = fr.getBoundingClientRect(), r = el.getBoundingClientRect(), s = sb.getBoundingClientRect(), t = tip.getBoundingClientRect(), rtl = root.dir === 'rtl';
      tip.style.left = Math.round((rtl ? s.left - 8 - t.width : s.right + 8) - c.left) + 'px';
      tip.style.top = Math.round(Math.max(4, r.top + r.height / 2 - t.height / 2 - c.top)) + 'px';
    }
    ['pointerover', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { showTip(e.target.closest && e.target.closest('[data-tip]')); }); });
    document.addEventListener('pointerout', function (e) { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('[data-tip]')) hideTip(); });
    document.addEventListener('focusout', hideTip); document.addEventListener('scroll', hideTip, true);
    document.addEventListener('click', function (e) {
      if (e.target.closest('a[href="#"]')) e.preventDefault();
      var t = e.target.closest('[data-menu-btn], [data-rail-menu], [data-act], .principal-row, .frame-scrim');
      if (t && t.dataset.railMenu && !col()) t = null;
      if (t && t.classList.contains('frame-scrim')) return setSb('collapsed');
      if (!t) {
        if (fr.dataset.open && !e.target.closest('.frame-principals, .sidebar-account-rows')) setMenu('', false);
        else if (PHONE.matches && fr.dataset.nav === 'open' && e.target.closest('.frame-module')) setNav(false);
        return;
      }
      var menu = t.dataset.menuBtn || t.dataset.railMenu;
      if (menu) return setMenu(fr.dataset.open === menu ? '' : menu, t);
      if (t.dataset.act === 'sb') return setSb(col() ? 'expanded' : 'collapsed');
      if (t.dataset.act === 'nav') return setNav(fr.dataset.nav !== 'open');
      if (t.dataset.act === 'sec') { var closed = t.closest('.sidebar-sec').classList.toggle('is-closed'); t.setAttribute('aria-expanded', String(!closed)); return sync(); }
      if (t.dataset.act === 'mode') { var dark = root.getAttribute('data-color-mode') !== 'dark'; root.setAttribute('data-color-mode', dark ? 'dark' : 'light'); var b = t.querySelector('span'); b.textContent = dark ? 'Modo claro' : 'Modo oscuro'; return; }
      if (t.classList.contains('principal-row')) return setMenu('');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (fr.dataset.open) setMenu(''); else if (fr.dataset.nav === 'open') setNav(false); else if (TABLET.matches && !col()) setSb('collapsed');
    });
    function device() { fr.classList.add('snap'); fr.dataset.open = ''; fr.dataset.nav = ''; if (TABLET.matches) fr.dataset.sidebar = 'collapsed'; sync(); void fr.offsetWidth; fr.classList.remove('snap'); }
    PHONE.addEventListener('change', device); TABLET.addEventListener('change', device);
    addEventListener('resize', function () { if (fr.dataset.open === 'account') measure(); hideTip(); });

    fr.dataset.sidebar = Q.get('sb') || (TABLET.matches ? 'collapsed' : (window.FrameDemo.startCollapsed ? 'collapsed' : 'expanded'));
    sync();
    if (Q.get('nav') === '1' || window.FrameDemo.startNav) { if (PHONE.matches) { fr.dataset.nav = 'open'; sync(); } }
    if (Q.get('open')) setMenu(Q.get('open'), false);
    if (frozen) {
      var put = function (sel, p, v) { document.querySelectorAll(sel).forEach(function (el) { el.style.setProperty(p, v); }); };
      if (Q.has('fp')) { put('.sidebar', '--sidebar-fold', Q.get('fp')); put('.frame-module-in', '--module-fold', Q.get('fp')); }
      if (Q.has('fm')) put('.frame-side, .frame-module, .principals', '--principals-open', Q.get('fm'));
      if (Q.has('fu')) { measure(); put('.sidebar-foot', '--account-open', Q.get('fu')); put('.sidebar-nav', '--account-nav', Q.get('fu')); }
      if (Q.has('fn')) put('.frame-side, .frame-module', '--nav-open', Q.get('fn'));
      if (Q.has('fc')) { var s0 = document.querySelectorAll('.sidebar-sec')[+(Q.get('sec') || 0)]; s0.classList.add('is-closed'); s0.style.setProperty('--sec-fold', Q.get('fc')); }
    } else requestAnimationFrame(function () { requestAnimationFrame(function () { fr.classList.remove('snap'); }); });
    if (Q.get('tip')) setTimeout(function () { var k = Q.get('tip'); showTip(k === 'account' ? sb.querySelector('.sidebar-account') : k === 'toggle' ? sb.querySelector('.sidebar-toggle') : sb.querySelector('[data-mod="' + k + '"]')); }, 50);
    window.__frame = { setSb: setSb, setMenu: setMenu, setNav: setNav, measure: measure };
  }
})();
