/* progress.js — the visit record + shared chip vocabulary (Roger 2026-11-18).
   Pages call:

     UW.boot(page)            — once, after chipRow exists: injects the
                                vocabulary CSS.
     UW.completed(page, [ts]) — at a finished round: records the table(s)
                                on this page.
     UW.paint(row, page)      — re-apply vocabulary after chips re-render.

   Chip class: .uw-made = faint ring in the table's hue (done this
   visit). The suggest/far vocabulary went with the assists
   (2026-12-29 — no suggestions, the user self-selects).

   The record is session-only. */
(function () {
  const SCHOOL = [2, 5, 10, 3, 4, 6, 8, 9, 7, 11, 12];
  const memory = { pages: {} };

  /* ---------- public ---------- */
  window.UW = {
    boot(page) {
      injectCSS();
    },
    completed(page, ts) {
      const p = memory.pages[page] || (memory.pages[page] = {});
      (Array.isArray(ts) ? ts : [ts]).forEach(t => { p[t] = (p[t] || 0) + 1; });
    },
    done(page) { return Object.keys(memory.pages[page] || {}).map(Number); },
    /* every table this visit has completed ANYWHERE (optionally
       excluding one page) — tilt ball's ladder reads this so a child
       doesn't re-prove what another screen already saw (2026-12-18) */
    doneAcross(except) {
      const out = new Set();
      for (const page of Object.keys(memory.pages)) {
        if (page === except) continue;
        for (const t of Object.keys(memory.pages[page])) out.add(Number(t));
      }
      return [...out];
    },
    paint(row, page) {
      const btns = [...row.children];
      const done = new Set(UW.done(page));
      btns.forEach((b, i) => {
        const t = i + 2;
        const m = done.has(t);
        b.classList.toggle('uw-made', m);
        b.style.setProperty('--uw-made', m ?
          'hsla(' + ((t * 31 + 200) % 360) + ',60%,55%,.55)' : '');
      });
    },
  };

  let cssDone = false;
  function injectCSS() {
    if (cssDone) return; cssDone = true;
    const s = document.createElement('style');
    s.textContent = `
      #chipRow button.uw-made { box-shadow: inset 0 0 0 2px var(--uw-made, rgba(140,255,180,.5)); }
      #chipRow button.uw-cap { opacity: .42; }
    `;
    document.head.appendChild(s);
  }
})();
