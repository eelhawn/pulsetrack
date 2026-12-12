/* =====================================================================
 * PulseTrack 3.45.0: a tidier Home and workout screen, and a little more feedback.
 *   - Workout: Reduce clutter is on unless you turn it off, and every exercise has a ⋯ button that shows its Bar path, Clips, Warm-up and Taken? buttons.
 *   - Home: the "Back up" reminder is one slim line; a quiet "Backed up 3 days ago · Back up now" line sits at the bottom.
 *   - Home: "Last 4 weeks" shows what went up (the lifts that gained the most, or your volume).
 *   - Finish: the summary adds how this workout compares with the last time you did this day (volume, sets, time).
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const A = () => window.app, $ = id => document.getElementById(id), esc = s => PT.esc(s);
  const proto = ApplicationUI.prototype, DAY = 86400000;
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
  const ds2t = ds => PT.fromDs(ds).getTime();

  /* ------------------------------------------------------------------ workout: the ⋯ on each exercise */
  const open = new Set();
  function cards() {
    const v = $("view-workout"); if (!v) return;
    v.querySelectorAll(".btn-ex-info[data-exindex]").forEach(b => {
      const card = b.closest("[class*='border'][class*='rounded']"); if (!card) return;
      const i = b.dataset.exindex; card.classList.add("pt-xcard");
      if (open.has(i)) card.classList.add("pt-more-open");
      if (card.querySelector(".pt-more-btn")) return;
      const m = document.createElement("button"); m.type = "button"; m.className = "pt-more-btn tap-active"; m.dataset.exindex = i;
      m.setAttribute("aria-label", "More tools for this exercise"); m.setAttribute("aria-expanded", open.has(i) ? "true" : "false"); m.textContent = "⋯";
      b.insertAdjacentElement("afterend", m);
    });
  }
  document.addEventListener("click", e => {
    const m = e.target.closest && e.target.closest(".pt-more-btn"); if (!m) return;
    e.stopPropagation(); e.preventDefault();
    const card = m.closest(".pt-xcard"), i = m.dataset.exindex; if (!card) return;
    const on = card.classList.toggle("pt-more-open"); on ? open.add(i) : open.delete(i); m.setAttribute("aria-expanded", on ? "true" : "false");
  }, true);

  /* ------------------------------------------------------------------ Home: slim backup line, last backup, what changed */
  function ago(ms) { const d = Math.floor((Date.now() - ms) / DAY); return d <= 0 ? "today" : d === 1 ? "yesterday" : d + " days ago"; }
  function slimBackup(a) {
    const b = document.querySelector('#home-banners [data-banner="backup"]'); if (!b) return;
    const t = b.querySelector(".leading-relaxed"); if (t && !t.dataset.slim) { const last = a.settings.lastBackupAt; t.dataset.slim = "1"; t.innerHTML = `<b class="text-white">Back up</b> · last: ${last ? ago(last) : "never"}`; }
    b.classList.add("pt-slim-banner");
  }
  function lastBackup(a) {
    const v = $("view-home"); if (!v) return; let el = $("pt-lastbk");
    const banner = document.querySelector('#home-banners [data-banner="backup"]');
    if (!a.sessions.length || banner) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("p"); el.id = "pt-lastbk"; v.appendChild(el); }
    const last = a.settings.lastBackupAt;
    el.innerHTML = `${last ? "Backed up " + ago(last) : "Not backed up yet"} · <button type="button" class="pt-lastbk-go">Back up now</button>`;
  }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".pt-lastbk-go")) { const a = A(); if (a) a.exportBackup(); } });

  function best1(a, from, to) {
    const m = new Map();
    (a.sessions || []).forEach(s => {
      const t = s.date ? ds2t(s.date) : 0; if (t < from || t >= to) return;
      (s.ex || []).forEach(e => (e.sets || []).forEach(st => {
        if (!st || st.t === "W") return; const w = num(st.w), r = num(st.r); if (!(w > 0) || !(r >= 1)) return;
        const v = w * (1 + r / 30); if (v > (m.get(e.name) || 0)) m.set(e.name, v);
      }));
    });
    return m;
  }
  function changed(a) {
    const home = $("home-week"); if (!home) return; let el = $("pt-changed");
    const now = Date.now(), cur = best1(a, now - 28 * DAY, now + DAY), prev = best1(a, now - 56 * DAY, now - 28 * DAY), gains = [];
    cur.forEach((v, n) => { const p = prev.get(n); if (p && v - p >= (a.unit && a.unit() === "kg" ? 2 : 4)) gains.push([n, v - p]); });
    gains.sort((x, y) => y[1] - x[1]);
    let txt = "";
    if (gains.length) txt = "Last 4 weeks: " + gains.slice(0, 2).map(g => `${g[0]} +${Math.round(g[1])} ${a.unit ? a.unit() : "lb"} (est. 1RM)`).join(" · ");
    else {
      const vol = (f, t) => (a.sessions || []).filter(s => s.date && ds2t(s.date) >= f && ds2t(s.date) < t).reduce((x, s) => x + num(s.vol), 0);
      const c = vol(now - 28 * DAY, now + DAY), p = vol(now - 56 * DAY, now - 28 * DAY);
      if (p > 0 && c > 0) { const pc = Math.round((c / p - 1) * 100); if (Math.abs(pc) >= 5) txt = `Last 4 weeks: volume ${pc > 0 ? "up" : "down"} ${Math.abs(pc)}% on the 4 weeks before`; }
    }
    if (!txt) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("p"); el.id = "pt-changed"; home.insertAdjacentElement("afterend", el); }
    el.textContent = txt;
  }
  const oHome = proto.renderHomeView;
  proto.renderHomeView = function () {
    const r = oHome.apply(this, arguments);
    const go = () => { try { slimBackup(this); lastBackup(this); changed(this); } catch (e) { console.error("PulseTrack tidier home", e); } };
    go(); setTimeout(go, 150);
    return r;
  };

  /* ------------------------------------------------------------------ finish: compared with last time */
  const oFin = proto.finishWorkout;
  if (typeof oFin === "function") proto.finishWorkout = async function () {
    const r = await oFin.apply(this, arguments);
    try { compare(this); } catch (e) { console.error("PulseTrack summary compare", e); }
    return r;
  };
  function compare(a) {
    const L = a.lastSummary, s = L && L.session; const old = $("pt-sum-cmp"); if (old) old.remove();
    if (!s || !s.pid) return;
    const prev = (a.sessions || []).filter(x => x && x.id !== s.id && x.pid === s.pid && x.day === s.day && (x.ts || 0) < (s.ts || Infinity)).sort((x, y) => (y.ts || 0) - (x.ts || 0))[0];
    if (!prev) return;
    const rows = [];
    const row = (lbl, cur, was, fmt, better) => { const d = cur - was; if (!was || d === 0) return; rows.push(`<div><span>${lbl}</span><b class="${(d > 0) === better ? "up" : "down"}">${d > 0 ? "+" : "−"}${fmt(Math.abs(d))}</b></div>`); };
    row("Volume", num(s.vol), num(prev.vol), x => Math.round(x).toLocaleString() + " " + (s.unit || (a.wLabel ? a.wLabel() : "")), true);
    row("Sets", num(s.sets), num(prev.sets), x => String(Math.round(x)), true);
    row("Time", num(s.dur), num(prev.dur), x => Math.max(1, Math.round(x / 60)) + " min", false);
    if (!rows.length) return;
    const box = document.createElement("div"); box.id = "pt-sum-cmp";
    box.innerHTML = `<p>Compared with last time (${esc(PT.fmtDate ? PT.fmtDate(prev.date, { month: "short", day: "numeric" }) : prev.date)})</p>${rows.join("")}`;
    const anchor = $("summary-pr-list"); if (anchor) anchor.insertAdjacentElement("beforebegin", box);
  }

  const oWk = proto.renderWorkoutView;
  proto.renderWorkoutView = function () {
    const r = oWk.apply(this, arguments);
    try { cards(); } catch (e) { console.error("PulseTrack tidier workout", e); }
    return r;
  };
  PT.tidier = { changed: () => changed(A()), compare: () => compare(A()) };

  const css = document.createElement("style"); css.id = "pt-v3450-css";
  css.textContent = `
    .pt-more-btn { display: inline-flex; align-items: center; justify-content: center; vertical-align: top; margin: .25rem 0 0 .35rem; min-width: 2rem; height: 1.6rem; padding: 0 .5rem; border-radius: 999px; font-size: 1rem; font-weight: 800; line-height: 1; letter-spacing: .05em; background: rgb(var(--z800)); border: 1px solid rgb(var(--z700)); color: rgb(var(--z300)); }
    .pt-more-open .pt-more-btn { background: rgb(var(--z700)); color: rgb(var(--z100)); }
    .pt-slim-banner { padding: .4rem .65rem !important; align-items: center !important; font-size: .7rem; }
    #pt-lastbk { margin: .6rem 0 .2rem; text-align: center; font-size: .68rem; color: rgb(var(--z500)); }
    #pt-lastbk button { text-decoration: underline; font-weight: 700; color: rgb(var(--z300)); }
    #pt-changed { margin: -.25rem .25rem .5rem; font-size: .72rem; font-weight: 700; color: rgb(var(--z300)); text-align: center; }
    #pt-sum-cmp { text-align: left; font-size: .75rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); border-radius: .75rem; padding: .6rem .8rem; }
    #pt-sum-cmp p { font-size: .65rem; font-weight: 700; color: rgb(var(--z400)); margin-bottom: .3rem; }
    #pt-sum-cmp div { display: flex; justify-content: space-between; padding: .15rem 0; }
    #pt-sum-cmp b.up { color: #34d399; } #pt-sum-cmp b.down { color: #fb923c; }`;
  document.head.appendChild(css);
})();
