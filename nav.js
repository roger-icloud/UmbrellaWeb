/* Shared unobtrusive menu — every page includes this one file.
   Add or reorder entries in ITEMS and all pages update together.
   Entries: {label, href} for a page link, {label, action} for a
   function, {type:'sep'} for a divider. `children:[...]` makes a
   submenu (indented group shown when the parent is tapped). */
(function () {
  'use strict';

  /* inside the pennant window (or any iframe) the page keeps its
     content but draws no chrome — one set of icons lives on the host,
     else the two layers superimpose out of register (Roger 2026-11-27) */
  if (window.top !== window.self) return;

  /* launched via "Add to Home Screen" the app already has no browser
     chrome, so a fullscreen toggle would be a no-op — drop the row.
     iPhone Safari/Chrome can't fullscreen a web page at all (Apple
     reserves the API for video; iPads and desktops can) — drop the
     row there too rather than offer a button that does nothing */
  const standalone = window.matchMedia('(display-mode: standalone)').matches
    || window.matchMedia('(display-mode: fullscreen)').matches
    || window.navigator.standalone === true;
  const fsCapable = !!document.documentElement.requestFullscreen
    || !!document.documentElement.webkitRequestFullscreen;

  /* mirrors the main menu's tile order; housekeeping rows at the bottom */
  const ITEMS = [
    /* game links retired 2026-11-19 (Roger): the menu was too long for
       landscape phones — the tiles home is the real crossroads, so the
       menu keeps only home + housekeeping, in their existing order */
    { label: 'Home', href: 'index.html' },
    /* the workbench piece (Roger 2026-12-12): the innocent ancestor,
       on the snake menu only — not advertised on the index tiles
       while the rebuild grows out of it */
    { type: 'sep' },
    ...(standalone || !fsCapable ? [] : [{ label: 'Fullscreen', action: 'fullscreen' }]),
    { label: 'Feedback', href: 'feedback.html' },
    { label: 'Records', href: 'uw-record.html' },
    { label: 'Diary', href: 'diary.html' },
    { label: 'Ball lab', href: 'tiltball-lab.html?arr=window&face=40' },
       /* straight into the window arrangement (Roger 2026-12-27) — the
          seven-seat game he auditioned, one tap away; the door with the
          other arrangements is still there behind the label top-right */
    { label: 'Help', href: 'help.html' },
    { label: 'Rationale', href: 'rationale.html' },
    { label: 'Settings', href: 'settings.html' },
  ];

  /* palette-aware chrome (2026-12-05): pages that include palette.js
     get light chips on the daylight scheme; unmigrated pages keep the
     dark set — one nav, two coats, same rule as the scenes */
  const NAVSTAMP = '01-01';   // MM-DD — year omitted (Roger 2026-01-01)
  const lite = true;   /* the light coat always (Roger 2026-12-19) */
  const chip = lite ? 'rgba(255,255,255,.72)' : 'rgba(20, 28, 36, .65)';
  const chipEdge = lite ? '#8a97a1' : '#3a4a58';
  const panelBg = lite ? 'rgba(252,250,246,.97)' : 'rgba(14, 20, 26, .96)';
  const panelEdge = lite ? '#c9c2b2' : '#2c3e50';
  const panelText = lite ? '#33414d' : '#cfd8e0';
  const panelSub = lite ? '#6d7a85' : '#9fb0bd';
  const panelActive = lite ? 'rgba(0,0,0,.07)' : '#24303c';
  const panelCur = lite ? '#1a7fb5' : '#4da3ff';

  const css = `
    /* top offset: env(safe-area-inset-top) clears notches when the browser
       reports them — but iPad's floating status bar overlaps content while
       reporting 0, so keep generous breathing room after it. Bump the
       trailing px value if the burger ever crowds the status line. */
    #navBurger {
      position: fixed;
      top: calc(env(safe-area-inset-top, 0px) + 24px);
      right: 8px;
      width: 40px; height: 40px;
      border-radius: 10px;
      border: 1px solid ${chipEdge};
      background: ${chip};
      z-index: 40;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      gap: 4px; padding: 0; cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    #navBurger svg {
      width: 18px; height: 18px;
    }
    /* the pennant: milestones quietly — a window onto the flagpole that
       opens over any page and lifts again on tap (Roger 2026-11-27) */
    #navPennant {
      position: fixed;
      top: calc(env(safe-area-inset-top, 0px) + 24px);
      right: 56px;
      width: 40px; height: 40px;
      border-radius: 10px;
      border: 1px solid ${chipEdge};
      background: ${chip};
      z-index: 40;
      display: flex; align-items: center; justify-content: center;
      padding: 0; cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    #navPennant svg { width: 20px; height: 20px; }
    #navPennant.open { border-color: #35c795; }
    #pennantWin {
      position: fixed;
      z-index: 38;
      /* midnight blue from the first pixel of the grow — the window
         already wears the flagpole's sky while it floats out
         (Roger 2026-11-27) */
      background: #0f1a3e;
      display: none;
      overflow: hidden;
      /* the pilot-assist rectangle (Roger 2026-11-27): starts at the
         icon's bounds, floats to a centred frame — geometry animated,
         so the border is real and visible throughout */
      border: 2px solid ${chipEdge};
      border-radius: 8px;
      box-sizing: border-box;
      transition: left 1.1s cubic-bezier(.4, 0, .2, 1),
                  top 1.1s cubic-bezier(.4, 0, .2, 1),
                  width 1.1s cubic-bezier(.4, 0, .2, 1),
                  height 1.1s cubic-bezier(.4, 0, .2, 1);
    }
    #pennantWin.open { display: block; }
    #pennantWin iframe {
      position: absolute; inset: 0;
      width: 100%; height: 100%; border: none;
      opacity: 0;
      transition: opacity .45s ease;
    }
    #pennantWin.shown iframe { opacity: 1; }
    /* a new milestone can ping the icon — quiet "something lives here" */
    #navPennant.ping { animation: penPing .8s ease 3; }
    @keyframes penPing {
      50% { border-color: #35c795; box-shadow: 0 0 14px rgba(53,199,149,.55); }
    }
    #navPanel {
      position: fixed;
      top: calc(env(safe-area-inset-top, 0px) + 70px);
      right: 8px;
      min-width: 170px;
      background: ${panelBg};
      border: 1px solid ${panelEdge};
      border-radius: 12px;
      padding: 6px;
      z-index: 39;
      font-family: Andika, -apple-system, system-ui, sans-serif;
    }
    #navPanel.hidden { display: none; }
    #navPanel a, #navPanel button, #navPanel .group {
      display: block; width: 100%;
      padding: 12px 14px;
      color: ${panelText}; font-size: 15px;
      text-align: left; text-decoration: none;
      background: none; border: none;
      border-radius: 8px; cursor: pointer;
      box-sizing: border-box;
      font-family: inherit;
    }
    #navPanel a:active, #navPanel button:active { background: ${panelActive}; }
    #navPanel .sub { padding-left: 28px; font-size: 14px; color: ${panelSub}; }
    #navPanel .sep { border-top: 1px solid ${panelEdge}; margin: 6px 4px; }
    #navPanel .cur { color: ${panelCur}; font-weight: 600; }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* canvas text can draw before Andika arrives; a resize once it has
     loaded makes every page redraw in the right font */
  if (document.fonts) document.fonts.ready.then(() =>
    window.dispatchEvent(new Event('resize')));

  /* a snake glyph rather than the standard ≡ — the browser's own
     menu button sits just above ours on some devices and two burgers
     stacked reads as clutter. Inline SVG keeps it crisp everywhere. */
  /* the glyph: a chunky S-bodied snake (after Roger's reference) — bold
     head, eye, forked tongue. More visible than the thin outline was. */
  const burger = document.createElement('button');
  burger.id = 'navBurger';
  burger.setAttribute('aria-label', 'Menu');
  burger.innerHTML =
    '<svg viewBox="0 0 24 24" stroke="#35c795" fill="none" ' +
    'stroke-linecap="round">' +
    '<path d="M18 6.5 C 9 4.5, 4.5 8.5, 7 12.5 C 9.5 16.5, 17.5 15, 16 19.5' +
    ' C 15.2 21.6, 10.5 22.3, 5.5 20.8" stroke-width="4.2"/>' +
    '<circle cx="18.6" cy="5.8" r="3.6" fill="#35c795" stroke="none"/>' +
    '<circle cx="19.6" cy="4.6" r="0.9" fill="#101418" stroke="none"/>' +
    '<path d="M22 5 l1.7-0.8 M22 5 l1.7 0.6" stroke="#e0a53a" stroke-width="1"/>' +
    '</svg>';

  /* the pennant window: which page the overlay carries. Now the
     thermometer-flagpoles mock (Roger 2026-12-07) — the triangular
     pennant retired with the golf read: the icon is a miniature of
     the real thing, a simple rectangular cloth on a sawn-off pole */
  const PENNANT_URL = 'progress-flags.html';

  const panel = document.createElement('nav');
  panel.id = 'navPanel';
  panel.className = 'hidden';

  const pennantBtn = document.createElement('button');
  pennantBtn.id = 'navPennant';
  pennantBtn.setAttribute('aria-label', 'Your pennants');
  pennantBtn.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round">' +
    '<path d="M7 4.5v16.5" stroke="#7a8fa0" stroke-width="2.2"/>' +
    '<circle cx="7" cy="3.6" r="1.7" fill="#7a8fa0"/>' +
    /* the cloth mid-flap: top and bottom edges ripple together, the
       fly end a touch lower as a waving cloth falls (Roger's
       reference, 2026-12-07) */
    '<path d="M7 4.6 C 11 3.2, 13 6.6, 16.5 5.2 C 18.3 4.5, 19.8 5, 21 5.8' +
    ' L 21 15.2 C 19.8 14.4, 18.3 13.9, 16.5 14.6 C 13 16, 11 12.8, 7 14.2 Z"' +
    ' fill="hsl(150,62%,50%)" stroke="hsl(150,45%,35%)" stroke-width="0.8"/></svg>';

  /* overlay created up front (cheap div); the flagpole page itself is
     fetched lazily — only if the pennant is ever tapped */
  const win = document.createElement('div');
  win.id = 'pennantWin';
  let pennantFrame = null;
  const PENNANT_MARGIN = 12;   // centred frame sits this far off the edges
  function pennantHome() {
    const r = pennantBtn.getBoundingClientRect();
    return { left: r.left + 'px', top: r.top + 'px',
      width: r.width + 'px', height: r.height + 'px' };
  }
  function pennantFull() {
    return { left: PENNANT_MARGIN + 'px', top: PENNANT_MARGIN + 'px',
      width: (innerWidth - PENNANT_MARGIN * 2) + 'px',
      height: (innerHeight - PENNANT_MARGIN * 2) + 'px' };
  }
  function togglePennant(open) {
    if (open === undefined) open = !win.classList.contains('open');
    if (open === win.classList.contains('open')) return;
    if (open) {
      if (!pennantFrame) {
        pennantFrame = document.createElement('iframe');
        pennantFrame.src = PENNANT_URL;
        /* fade the flagpole up once it has loaded AND the rectangle
           has had time to cover the screen */
        pennantFrame.addEventListener('load',
          () => setTimeout(() => win.classList.add('shown'), 1050));
        setTimeout(() => win.classList.add('shown'), 3000);   // fallback
        win.appendChild(pennantFrame);
      } else {
        setTimeout(() => win.classList.add('shown'), 1050);
      }
      Object.assign(win.style, pennantHome());   // start at the icon
      win.classList.add('open');
      pennantBtn.classList.add('open');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        Object.assign(win.style, pennantFull());   // float to centre
      }));
    } else {
      win.classList.remove('shown');
      Object.assign(win.style, pennantHome());   // float back to the icon
      pennantBtn.classList.remove('open');
      setTimeout(() => win.classList.remove('open'), 1150);
    }
  }
  /* keep the centred frame fitted if the window resizes while open */
  window.addEventListener('resize', () => {
    if (win.classList.contains('open')) Object.assign(win.style, pennantFull());
  });
  /* the window can be summoned from outside — a milestone can open it
     outright (uwPennant.open()) or just ping the icon (uw-pennant event) */
  window.uwPennant = {
    open: () => togglePennant(true),
    close: () => togglePennant(false),
  };
  document.addEventListener('uw-pennant', () => {
    pennantBtn.classList.add('ping');
    setTimeout(() => pennantBtn.classList.remove('ping'), 2400);
  });
  pennantBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePennant();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && win.classList.contains('open')) togglePennant(false);
  });

  /* fullscreen is per-page: navigation drops it, so remember the intent
     and re-request on the next page — immediately where the browser
     allows, else on the first touch there. The flag is cleared only by
     choosing "Exit fullscreen" here, not by Esc or by navigating. */
  const FS_KEY = 'nf-fs';
  const fsActive = () =>
    document.fullscreenElement || document.webkitFullscreenElement;

  function requestFS() {
    if (fsActive()) return;
    const el = document.documentElement;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) Promise.resolve(req.call(el)).catch(() => { });
  }

  function toggleFullscreen() {
    const d = document;
    if (fsActive()) {
      sessionStorage.removeItem(FS_KEY);
      (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    } else {
      sessionStorage.setItem(FS_KEY, '1');
      requestFS();
    }
  }

  if (!standalone && sessionStorage.getItem(FS_KEY)) {
    requestFS();
    window.addEventListener('pointerdown', requestFS, { once: true });
  }

  /* the fullscreen row doubles as a state indicator: its label says what
     tapping will do next */
  let fsRow = null;
  function syncFSLabel() {
    if (fsRow) fsRow.textContent =
      (document.fullscreenElement || document.webkitFullscreenElement)
        ? 'Exit fullscreen' : 'Fullscreen';
  }
  document.addEventListener('fullscreenchange', syncFSLabel);
  document.addEventListener('webkitfullscreenchange', syncFSLabel);
  /* any fullscreen entry counts as intent — including the games' own
     enable-tilt buttons — so the flag survives whatever put us there */
  const fsNote = () => { if (fsActive()) sessionStorage.setItem(FS_KEY, '1'); };
  document.addEventListener('fullscreenchange', fsNote);
  document.addEventListener('webkitfullscreenchange', fsNote);

  /* mark the row for the page we're standing on */
  const here = location.pathname.split('/').pop() || 'index.html';

  function addRow(item, parent, sub) {
    if (item.type === 'sep') {
      const s = document.createElement('div');
      s.className = 'sep';
      parent.appendChild(s);
      return;
    }
    let el;
    if (item.href) {
      el = document.createElement('a');
      /* the cache-bust rides the menu (Roger 2026-12-19): a stale page
         outliving its publish is how "still dark" happens — every menu
         visit now fetches the page as-versioned */
      el.href = item.href + (item.href.includes('?') ? '&' : '?') + 'v=' + encodeURIComponent(NAVSTAMP);
    } else {
      el = document.createElement('button');
      el.addEventListener('click', () => {
        if (item.action === 'fullscreen') toggleFullscreen();
        close();
      });
    }
    el.textContent = item.label;
    if (sub) el.className = 'sub';
    if (item.href && item.href.split('?')[0] === here) el.classList.add('cur');
    if (item.action === 'fullscreen') fsRow = el;
    parent.appendChild(el);
    if (item.children) item.children.forEach(c => addRow(c, parent, true));
  }
  ITEMS.forEach(i => addRow(i, panel, false));
  syncFSLabel();

  function close() { panel.classList.add('hidden'); }
  burger.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('hidden');
  });
  document.addEventListener('pointerdown', (e) => {
    if (!panel.classList.contains('hidden')
      && !panel.contains(e.target) && e.target !== burger) close();
  });

  document.body.appendChild(burger);
  /* the pennant is quietly retired from public view (Roger 2026-12-11):
     the idea was lovely but performance display is inappropriate to
     current purpose — the machinery keeps gathering, the record is
     for guidance only, and no good form of communicating it has been
     found yet. The page survives unlinked for our own calibration use */
  if (new URLSearchParams(location.search).has('pennant'))
    document.body.appendChild(pennantBtn);
  document.body.appendChild(panel);
  document.body.appendChild(win);

  /* the quiet version stamp (Roger 2026-12-18): one small date in the
     corner of every screen, so a report of "what am I looking at" is
     never guesswork. The date IS the version — MM-DD since 2026-01-01.
     Routine: bumped on every push that changes anything, and on its
     own as a cache probe — a stale corner date on a fresh deploy
     means the cache is lagging. Legible but quiet: 12px, .55 */
  const stamp = document.createElement('div');
  stamp.textContent = NAVSTAMP;
  stamp.style.cssText = 'position:fixed;left:6px;top:4px;font:12px ' +
    '-apple-system,sans-serif;opacity:.55;z-index:40;pointer-events:none;' +
    'color:inherit';
  document.body.appendChild(stamp);
})();
