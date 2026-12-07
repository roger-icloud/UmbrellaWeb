/* palette.js — the site's two coats (Roger 2026-12-05).
   One PAL object; a page reads PAL.sky, PAL.rope … instead of colour
   literals, so a second scheme costs a swap block, not a rewrite.
   DAYLIGHT is the house register (default); ?dark keeps the old
   night for comparison. Flag and table colours come from
   tableColour(t): true Cuisenaire rods in daylight — their black 7
   and brown 8 only read on a pale ground — while dark keeps the
   drifted rainbow it needs. Rods stop at ten, so 11 teal and
   12 violet are house extras.
   Include like nav.js:  <script src="palette.js?v=1"></script>
   and bump ?v= on every change (Cloudflare caches ~10 min). */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const DARK = q.has('dark') && !q.has('light');

  const PAL = { mode: DARK ? 'dark' : 'light' };
  Object.assign(PAL, {
    page: '#101418', sky: '#0d141a', ground: '#16211c',
    horizon: '#243528', pole: '#5a6f80', poleIn: '#7a8fa0',
    peg: '#5a6f80', rim: '#6b7d8c', hub: '#46545f', spoke: '#8ea0ae',
    ring: '#8ea0ae', iron: '#3a4450', ironCap: '#4d5a68',
    rope: '#b89a6a', man: '#5df2bb', carry: 'rgba(53,199,149,.8)',
    tray: 'rgba(22,33,28,1)', trayText: '#5f6e7c',
    halo: 'rgba(255,255,255,', breath: 'rgba(190,215,225,',
    dust: 'rgba(190,200,180,', cloud: 'rgba(200,215,228,.16)',
    blade: '#7fb2a5', anchor: 'rgba(53,199,149,',
    btn: 'rgba(20,28,36,.5)', btnEdge: '#3a4a58',
    snow: '#dde7f2', snowSh: '#b8c8dc', snowHi: '#eef4fa',
    tree: '#22303c', treeSnow: 'rgba(221,231,242,.8)',
    chip: '#22303c', chipEdge: 'rgba(127,178,165,.5)', chipInk: '#dde7f2',
    slopeLine: 'rgba(184,200,220,.35)', dash: 'rgba(34,48,60,',
    ink: '#cfd8e4', inkSoft: '#8fa8b8',
    inkMid: '#aab8c4', surf: '#1a2430', surfEdge: '#2c3e50',
    surfHi: '#243244', veil: 'rgba(16,20,24,.94)',
    headChip: 'rgba(16,20,24,.55)',
    litEdge: '#3d5f84', litGlow: 'rgba(77,163,255,.08)',
    bookBg: 'rgba(20,26,33,.85)', bookEdge: '#2a3540',
    tipEdge: '#3a4a58',
    quietBtn: 'rgba(40,64,88,.95)', targetFill: '#1d3a4f',
  });
  if (!DARK) Object.assign(PAL, {
    page: '#f2f2f0', sky: '#d8e7f2', ground: '#c4d6ae',
    horizon: '#7f9b6f', pole: '#6e7a85', poleIn: '#4f5a64',
    peg: '#7d8a94', rim: '#8b9aa6', hub: '#5f6e7a', spoke: '#cbd4da',
    ring: '#7d8b96', iron: '#4c5661', ironCap: '#5f6c78',
    rope: '#8f7346', man: '#34c759', carry: 'rgba(52,199,89,.85)',
    tray: 'rgba(233,229,221,1)', trayText: '#6e675a',
    halo: 'rgba(60,72,82,', breath: 'rgba(120,150,170,',
    dust: 'rgba(140,125,95,', cloud: 'rgba(255,255,255,.85)',
    blade: '#4f9382', anchor: 'rgba(47,174,85,',
    btn: 'rgba(255,255,255,.6)', btnEdge: '#c9c2b2',
    snow: '#f7fafc', snowSh: '#c3d3e0', snowHi: '#ffffff',
    tree: '#33503f', treeSnow: 'rgba(255,255,255,.9)',
    chip: '#ffffff', chipEdge: 'rgba(90,110,125,.45)', chipInk: '#26313c',
    slopeLine: 'rgba(120,150,175,.30)', dash: 'rgba(90,110,125,',
    ink: '#26313c', inkSoft: '#5f6e7a',
    inkMid: '#4d5a66', surf: '#ffffff', surfEdge: '#ddd6c8',
    surfHi: '#ffffff', veil: 'rgba(242,242,240,.94)',
    headChip: 'rgba(255,255,255,.65)',
    litEdge: '#4a7cb0', litGlow: 'rgba(74,124,176,.10)',
    bookBg: 'rgba(255,255,255,.85)', bookEdge: '#ddd6c8',
    tipEdge: '#ddd6c8',
    quietBtn: '#ffffff', targetFill: '#e3eefb',
  });

  /* Cuisenaire rods, 1–10, plus house extras 11 teal / 12 violet.
     Each entry: [cloth light, cloth dark, edge, numeral ink] — the
     flag's gradient stops, outline and the numeral that can still be
     read on it. */
  const RODS = [
    null,
    ['hsl(0,0%,100%)',  'hsl(0,0%,90%)',   'hsl(210,20%,22%)', 'rgba(30,38,46,.95)'],
    ['hsl(355,78%,50%)', 'hsl(355,70%,38%)', 'hsl(355,65%,26%)', '#ffffff'],
    ['hsl(84,58%,50%)',  'hsl(84,55%,38%)',  'hsl(84,48%,26%)',  'rgba(30,38,46,.95)'],
    ['hsl(330,62%,56%)', 'hsl(330,55%,42%)', 'hsl(330,50%,30%)', '#ffffff'],
    ['hsl(48,95%,52%)',  'hsl(44,88%,40%)',  'hsl(40,75%,28%)',  'rgba(30,38,46,.95)'],
    ['hsl(152,72%,26%)', 'hsl(152,68%,18%)', 'hsl(152,60%,12%)', '#ffffff'],
    ['hsl(0,0%,30%)',    'hsl(0,0%,18%)',   'hsl(0,0%,6%)',    '#ffffff'],
    ['hsl(27,52%,32%)',  'hsl(26,48%,23%)',  'hsl(25,45%,15%)',  '#ffffff'],
    ['hsl(212,78%,38%)', 'hsl(212,72%,28%)', 'hsl(212,65%,19%)', '#ffffff'],
    ['hsl(32,95%,50%)',  'hsl(28,90%,38%)',  'hsl(24,80%,27%)',  'rgba(30,38,46,.95)'],
    ['hsl(178,60%,34%)', 'hsl(178,55%,25%)', 'hsl(178,50%,17%)', '#ffffff'],
    ['hsl(268,52%,50%)', 'hsl(268,46%,37%)', 'hsl(268,42%,25%)', '#ffffff'],
  ];
  window.tableColour = function (t) {
    const i = Math.max(1, Math.min(12, t | 0));
    /* dark mode keeps the drifted rainbow throughout; daylight uses
       true rods for 1–10 — and, per Roger 2026-12-07, the rainbow
       for 11 and 12 as well (rods stop at ten). Dark-mode 7 is the
       exception: the rod's dark grey cloth, edged light grey */
    if (DARK && i === 7)
      return { a: 'hsl(0,0%,30%)', b: 'hsl(0,0%,18%)',
               edge: 'hsl(0,0%,72%)', ink: '#ffffff' };
    if (DARK || i >= 11) {
      const h = (i * 31 + 200) % 360;
      return {
        a: 'hsl(' + h + ',62%,56%)', b: 'hsl(' + h + ',55%,42%)',
        edge: 'hsl(' + h + ',45%,30%)', ink: 'rgba(255,255,255,.95)',
      };
    }
    const r = RODS[i];
    return { a: r[0], b: r[1], edge: r[2], ink: r[3] };
  };
  /* a namespaced copy — pages with their own legacy tableColour()
     overwrite the bare global (snake-puzzle does), so anything shared
     (anim.js) must read the rod shades here instead */
  PAL.tableColour = window.tableColour;

  /* DOM pages (index, intro, rationale…) read CSS custom properties
     instead of canvas literals — every PAL key becomes --pal-<key>
     on the root, set the moment this script runs so there is no
     flash of the wrong coat */
  for (const k in PAL)
    if (typeof PAL[k] === 'string')
      document.documentElement.style.setProperty('--pal-' + k, PAL[k]);

  function paintChrome() {
    document.documentElement.style.background = PAL.page;
    if (document.body) document.body.style.background = PAL.page;
    const mt = document.querySelector('meta[name=theme-color]');
    if (mt) mt.content = PAL.page;
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', paintChrome);
  else paintChrome();

  window.PAL = PAL;
})();
