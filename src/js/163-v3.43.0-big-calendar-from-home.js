/* =====================================================================
 * PulseTrack 3.43.0: Home → Calendar opens a full-screen calendar.
 *   Before, the Calendar link on the home screen slid out the side menu with a small month. Now it opens a big month that fills the screen: every day is a
 *   large square, days you trained are filled and say which workout (and a +N when you did more than one), today is outlined, the arrows (or a swipe) change month,
 *   Today jumps back, and under the grid are the month's workouts, sets and volume. Tap a trained day to open it in History. The small calendar in the side menu
 *   is still there.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const $ = id => document.getElementById(id), esc = s => PT.esc(s);
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const st = { y: 0, m: 0 };
  let el = null;

  function byDate(a) { const m = {}; (a.sessions || []).forEach(s => { if (s && s.date) (m[s.date] = m[s.date] || []).push(s); }); return m; }
  function ensure() {
    if (el) return el;
    el = document.createElement("div"); el.id = "pt-bigcal"; el.className = "hidden"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Workout calendar");
    document.body.appendChild(el);
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-bc]"); if (!b) return; const a = window.app, k = b.dataset.bc;
      if (k === "close") close();
      else if (k === "prev") step(-1);
      else if (k === "next") step(1);
      else if (k === "today") { const t = new Date(); st.y = t.getFullYear(); st.m = t.getMonth(); draw(); }
      else if (k === "day") { const ds = b.dataset.ds; close(); a.openHistoryForDate(ds); }
    });
    let x0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    el.addEventListener("touchend", e => { if (x0 == null) return; const dx = (e.changedTouches[0] || {}).clientX - x0; x0 = null; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); }, { passive: true });
    document.addEventListener("keydown", e => { if (el && !el.classList.contains("hidden") && e.key === "Escape") close(); });
    return el;
  }
  function step(n) { let m = st.m + n, y = st.y; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } st.m = m; st.y = y; draw(); }
  function draw() {
    const a = window.app; if (!a || !el) return;
    const by = byDate(a), first = new Date(st.y, st.m, 1).getDay(), days = new Date(st.y, st.m + 1, 0).getDate(), t = new Date();
    const isNow = t.getFullYear() === st.y && t.getMonth() === st.m;
    let cells = "", active = 0, workouts = 0, sets = 0, vol = 0;
    for (let i = 0; i < first; i++) cells += `<div></div>`;
    for (let d = 1; d <= days; d++) {
      const ds = `${st.y}-${String(st.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`, ss = by[ds] || [], logged = (a.history && a.history[ds]) > 0;
      const today = isNow && t.getDate() === d;
      if (ss.length) { active++; workouts += ss.length; ss.forEach(s => { sets += s.sets || 0; vol += s.vol || 0; }); } else if (logged) active++;
      const name = ss.length ? String(ss[0].dtitle || ss[0].ptitle || "Workout") : "";
      if (ss.length) cells += `<button type="button" data-bc="day" data-ds="${ds}" class="pt-bc-d on${today ? " today" : ""}" aria-label="${esc(MONTHS[st.m] + " " + d + ": " + ss.map(s => s.dtitle || "Workout").join(", "))}"><b>${d}</b><span>${esc(name)}</span>${ss.length > 1 ? `<i>+${ss.length - 1}</i>` : ""}</button>`;
      else cells += `<div class="pt-bc-d${logged ? " on soft" : ""}${today ? " today" : ""}"><b>${d}</b></div>`;
    }
    const u = a.unit ? a.unit() : "";
    el.innerHTML = `<div class="pt-bc-in">
      <div class="pt-bc-top"><button type="button" data-bc="close" class="pt-bc-x" aria-label="Close calendar">${PT.ico ? PT.ico("x") || "✕" : "✕"}</button><h2>${MONTHS[st.m]} ${st.y}</h2><button type="button" data-bc="today" class="pt-bc-t">Today</button></div>
      <div class="pt-bc-nav"><button type="button" data-bc="prev" aria-label="Previous month">‹</button><span>${active} day${active === 1 ? "" : "s"} trained</span><button type="button" data-bc="next" aria-label="Next month">›</button></div>
      <div class="pt-bc-wk"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
      <div class="pt-bc-grid">${cells}</div>
      <div class="pt-bc-sum"><div><b>${workouts}</b><span>workouts</span></div><div><b>${sets}</b><span>sets</span></div><div><b>${vol >= 1000 ? (Math.round(vol / 100) / 10) + "k" : vol}</b><span>${esc(u || "volume")} lifted</span></div></div>
    </div>`;
  }
  function open() {
    const a = window.app; if (!a) return; ensure();
    const t = new Date(); st.y = t.getFullYear(); st.m = t.getMonth(); draw();
    el.classList.remove("hidden"); document.documentElement.classList.add("pt-bc-open");
    const x = el.querySelector(".pt-bc-x"); if (x) x.focus();
  }
  function close() { if (el) el.classList.add("hidden"); document.documentElement.classList.remove("pt-bc-open"); }
  PT.bigCal = { open, close, step, state: st };

  // the Calendar link on Home (capture phase, so the old "open the side menu" handler never runs)
  document.addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("#pt-week-cal")) return;
    e.stopPropagation(); e.preventDefault(); open();
  }, true);

  const css = document.createElement("style"); css.id = "pt-v3430-css";
  css.textContent = `
    #pt-bigcal { position: fixed; inset: 0; z-index: 60; background: rgb(var(--z950)); color: rgb(var(--z100)); overflow-y: auto; -webkit-overflow-scrolling: touch; }
    #pt-bigcal.hidden { display: none; }
    .pt-bc-in { min-height: 100%; display: flex; flex-direction: column; padding: calc(env(safe-area-inset-top, 0px) + .75rem) .6rem calc(env(safe-area-inset-bottom, 0px) + 1rem); max-width: 40rem; margin: 0 auto; }
    .pt-bc-top { display: grid; grid-template-columns: 2.6rem 1fr auto; align-items: center; gap: .5rem; }
    .pt-bc-top h2 { font-size: 1.35rem; font-weight: 800; text-align: center; letter-spacing: .01em; }
    .pt-bc-x, .pt-bc-nav button { height: 2.6rem; min-width: 2.6rem; border-radius: 999px; font-size: 1.3rem; line-height: 1; display: flex; align-items: center; justify-content: center; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); }
    .pt-bc-x svg { width: 1.1rem; height: 1.1rem; }
    .pt-bc-t { height: 2.6rem; padding: 0 .9rem; border-radius: 999px; font-size: .8rem; font-weight: 800; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); }
    .pt-bc-nav { display: flex; align-items: center; justify-content: space-between; margin: .6rem 0 .5rem; }
    .pt-bc-nav span { font-size: .8rem; font-weight: 700; color: rgb(var(--z400)); }
    .pt-bc-wk { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); text-align: center; font-size: .68rem; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: rgb(var(--z500)); padding-bottom: .35rem; }
    .pt-bc-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .3rem; flex: 1 1 auto; grid-auto-rows: minmax(4.2rem, 1fr); }
    .pt-bc-d { position: relative; border-radius: .7rem; padding: .3rem .25rem; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-start; text-align: left; min-width: 0; overflow: hidden;
      background: rgb(var(--z900) / .6); border: 1px solid rgb(var(--z800) / .7); color: rgb(var(--z400)); }
    .pt-bc-d b { font-size: .85rem; font-weight: 800; font-variant-numeric: tabular-nums; }
    .pt-bc-d span { margin-top: auto; font-size: .56rem; font-weight: 700; line-height: 1.1; max-width: 100%; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; word-break: break-word; }
    .pt-bc-d i { position: absolute; top: .25rem; right: .3rem; font-style: normal; font-size: .58rem; font-weight: 800; }
    .pt-bc-d.on { background: rgb(5 150 105); border-color: rgb(52 211 153 / .6); color: #fff; }
    .pt-bc-d.on.soft { background: rgb(5 150 105 / .35); color: rgb(var(--z100)); }
    .pt-bc-d.today { outline: 2px solid rgb(var(--z100)); outline-offset: -2px; }
    .pt-bc-sum { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; margin-top: .9rem; }
    .pt-bc-sum div { background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); border-radius: .9rem; padding: .6rem .4rem; text-align: center; }
    .pt-bc-sum b { display: block; font-size: 1.25rem; font-weight: 800; font-variant-numeric: tabular-nums; }
    .pt-bc-sum span { font-size: .66rem; font-weight: 700; color: rgb(var(--z400)); }
    html[data-mode="light"] .pt-bc-d.on { background: #047857; }
    html[data-mode="light"] .pt-bc-d.on.soft { background: rgb(4 120 87 / .2); color: rgb(var(--z900)); }
    @media (max-width: 360px) { .pt-bc-d span { font-size: .5rem; } .pt-bc-d b { font-size: .78rem; } }`;
  document.head.appendChild(css);
})();
