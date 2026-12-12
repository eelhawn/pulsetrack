/* =====================================================================
 * PulseTrack 3.43.0: Home → Calendar opens a full-screen calendar.
 *   Before, the Calendar link on the home screen slid out the side menu with a small month. Now it opens a big month that fills the screen: every day is a
 *   large square, days you trained are filled and say which workout (and a +N when you did more than one), today is outlined, the arrows (or a swipe) change month,
 *   Today jumps back, and under the grid are the month's workouts, sets and volume. Tap a trained day to open it in History. The small calendar in the side menu
 *   is still there.
 *   3.44.0: days still to come show what the plan says (dashed, with the workout), tapping a day opens a small sheet with that day's lifts before History,
 *   a day you did not train can be marked as a **work day** (or any day off) from that sheet: it shows as Work on the calendar, the plan skips it and moves the
 *   next workouts forward, and marking today also skips today's workout (the same Skip as on Home, so Up next moves on; History and streak are untouched).
 *   A Badges button jumps to your badges on the Progress page.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const $ = id => document.getElementById(id), esc = s => PT.esc(s);
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const st = { y: 0, m: 0 };
  let el = null;

  function byDate(a) { const m = {}; (a.sessions || []).forEach(s => { if (s && s.date) (m[s.date] = m[s.date] || []).push(s); }); return m; }
  let actFn = null;
  function ensure() {
    if (el) return el;
    el = document.createElement("div"); el.id = "pt-bigcal"; el.className = "hidden"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Workout calendar");
    document.body.appendChild(el);
    el.addEventListener("click", e => { const b = e.target.closest("[data-bc]"); if (b) act(b); });
    actFn = act;
    function act(b) {
      const a = window.app, k = b.dataset.bc;
      if (k === "close") close();
      else if (k === "prev") step(-1);
      else if (k === "next") step(1);
      else if (k === "today") { const t = new Date(); st.y = t.getFullYear(); st.m = t.getMonth(); draw(); }
      else if (k === "day") sheet(b.dataset.ds);
      else if (k === "off") {
        const ds = b.dataset.ds, kind = b.dataset.kind || "";
        setOff(a, ds, kind); closeSheet(); if (!el.classList.contains("hidden")) draw(); try { a.renderHomeView(); } catch (x) { }
        if (kind === "work" && ds === PT.ds() && a.activeProgram && a.activeDay && a.canSkipDay && a.canSkipDay(a.activeProgram, a.activeDay)) { close(); a.skipDay(a.activeProgram, a.activeDay); }
      }
      else if (k === "sheetx") closeSheet();
      else if (k === "hist") { const ds = b.dataset.ds; close(); a.openHistoryForDate(ds); }
      else if (k === "badges") { close(); a._progTab = "badges"; a.showView("progress"); }
    }
    let x0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    el.addEventListener("touchend", e => { if (x0 == null) return; const dx = (e.changedTouches[0] || {}).clientX - x0; x0 = null; if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1); }, { passive: true });
    document.addEventListener("keydown", e => { if (el && !el.classList.contains("hidden") && e.key === "Escape") close(); });
    return el;
  }
  /** the days still to come, from the active program and the weekdays chosen for "Add to my calendar" (an estimate, not a promise) */
  /** days off live in the streak rules' list (Settings.timeOff: sick, trip and, since 3.45.0, work), so they protect the streak too */
  const offList = a => (Array.isArray(a.settings.timeOff) ? a.settings.timeOff : []);
  const offOn = (a, ds) => offList(a).find(o => o && o.from <= ds && ds <= o.to) || null;
  const KIND = { sick: ["🤒", "Sick"], trip: ["🏝", "Trip"], work: ["💼", "Work"] };
  function setOff(a, ds, kind) {
    const keep = offList(a).filter(o => !(o && o.from === ds && o.to === ds));
    a.settings.timeOff = kind ? keep.concat([{ id: PT.uid(), kind, from: ds, to: ds }]) : keep;
    try { WorkoutStorage.saveSettings(a.settings); } catch (e) { }
  }
  /** 3.44.0 kept work days in settings.offDays; move them to the streak list once */
  function migrate(a) {
    const old = a && a.settings && a.settings.offDays; if (!old || typeof old !== "object") return;
    Object.keys(old).forEach(ds => { if (!offOn(a, ds)) a.settings.timeOff = offList(a).concat([{ id: PT.uid(), kind: "work", from: ds, to: ds }]); });
    delete a.settings.offDays; try { WorkoutStorage.saveSettings(a.settings); } catch (e) { }
  }
  function planned(a) {
    const out = {}; try {
      const C = PT.calendar, prog = a.activeProgram; if (!C || !prog) return out;
      const o = Object.assign({}, C.defaults(prog)); o.weeks = Math.max(+o.weeks || 1, 12);
      const pl = C.plan(prog, o), evs = pl.evs || [], idx = a.activeDay ? evs.findIndex(e => e.day && e.day.dayNumber === a.activeDay.dayNumber) : -1, nowDs = PT.ds();
      let j = 0;
      evs.forEach(e => { const ds = PT.ds(e.date); if (ds < nowDs || out[ds] || offOn(a, ds)) return; const t = evs[(j++ + Math.max(0, idx)) % evs.length]; out[ds] = { title: t.title || (t.day && t.day.title) || "Workout", week: t.week }; });
    } catch (e) { }
    return out;
  }
  function sheet(ds) {
    const a = window.app, ss = byDate(a)[ds] || [], pl = planned(a)[ds], d = PT.fromDs(ds); migrate(a);
    const nice = d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }), u = a.unit ? a.unit() : "";
    const top = e => { let b = null; (e.sets || []).forEach(s => { if (s.t === "W") return; const w = parseFloat(s.w) || 0, r = parseFloat(s.r) || 0; if (!b || w > b[0] || (w === b[0] && r > b[1])) b = [w, r]; }); return b ? (b[0] ? b[0] + "×" + b[1] : b[1] + " reps") : ""; };
    const body = ss.length ? ss.map(s => `<div class="pt-bc-s"><h4>${esc(s.dtitle || "Workout")}</h4><p>${esc(s.ptitle || "")}${s.sets ? " · " + s.sets + " sets" : ""}${s.vol ? " · " + (s.vol >= 1000 ? (Math.round(s.vol / 100) / 10) + "k" : s.vol) + " " + esc(s.unit || u) : ""}${s.dur ? " · " + Math.round(s.dur / 60) + " min" : ""}${(s.prs || []).length ? " · " + s.prs.length + " PR" + (s.prs.length > 1 ? "s" : "") : ""}</p>
        <ul>${(s.ex || []).slice(0, 8).map(e => `<li><span>${esc(e.name)}</span><b>${esc(top(e))}</b></li>`).join("")}${(s.ex || []).length > 8 ? `<li><span>+${s.ex.length - 8} more</span></li>` : ""}</ul></div>`).join("")
      : pl ? `<div class="pt-bc-s"><h4>${esc(pl.title)}</h4><p>Planned${pl.week ? " · week " + pl.week : ""}. Based on your program and the weekdays in Add to my calendar.</p></div>` : `<div class="pt-bc-s"><p>Sets were logged this day, but no finished workout was saved.</p></div>`;
    let sh = $("pt-daysheet"); if (sh) sh.remove();
    sh = document.createElement("div"); sh.id = "pt-daysheet"; sh.className = "pt-bc-sheet";
    const cur = offOn(a, ds), none = !ss.length;
    const offUi = !none ? "" : cur ? `<button type="button" data-bc="off" data-ds="${ds}" data-kind="" class="pt-bc-go off">Remove ${esc((KIND[cur.kind] || KIND.trip)[1].toLowerCase())} day</button>`
      : `<div class="pt-bc-kinds">${["work", "sick", "trip"].map(k => `<button type="button" data-bc="off" data-ds="${ds}" data-kind="${k}" class="pt-bc-go off">${KIND[k][0]} ${KIND[k][1]} day</button>`).join("")}</div><p class="pt-bc-hint">${ds === PT.ds() ? "Today's workout is skipped and Up next moves on. " : "The plan skips this day. "}Your streak is safe and nothing is added to History.</p>`;
    sh.innerHTML = `<div class="pt-bc-card" role="dialog" aria-label="${esc(nice)}"><div class="pt-bc-ch"><h3>${esc(nice)}${cur ? " · " + esc(KIND[cur.kind] ? KIND[cur.kind][1] : "Day off") : ""}</h3><button type="button" data-bc="sheetx" aria-label="Close">✕</button></div>${body}${ss.length ? `<button type="button" data-bc="hist" data-ds="${ds}" class="pt-bc-go">Open in History</button>` : ""}${offUi}</div>`;
    document.body.appendChild(sh);
  }
  PT.dayOff = { sheet: ds => sheet(ds), set: setOff };
  function step(n) { let m = st.m + n, y = st.y; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } st.m = m; st.y = y; draw(); }
  function draw() {
    const a = window.app; if (!a || !el) return;
    const by = byDate(a), first = new Date(st.y, st.m, 1).getDay(), days = new Date(st.y, st.m + 1, 0).getDate(), t = new Date();
    const isNow = t.getFullYear() === st.y && t.getMonth() === st.m;
    migrate(a); const plan = planned(a);
    let cells = "", active = 0, workouts = 0, sets = 0, vol = 0;
    for (let i = 0; i < first; i++) cells += `<div></div>`;
    for (let d = 1; d <= days; d++) {
      const ds = `${st.y}-${String(st.m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`, ss = by[ds] || [], logged = (a.history && a.history[ds]) > 0;
      const today = isNow && t.getDate() === d;
      if (ss.length) { active++; workouts += ss.length; ss.forEach(s => { sets += s.sets || 0; vol += s.vol || 0; }); } else if (logged) active++;
      const name = ss.length ? String(ss[0].dtitle || ss[0].ptitle || "Workout") : "";
      if (ss.length) cells += `<button type="button" data-bc="day" data-ds="${ds}" class="pt-bc-d on${today ? " today" : ""}" aria-label="${esc(MONTHS[st.m] + " " + d + ": " + ss.map(s => s.dtitle || "Workout").join(", "))}"><b>${d}</b><span>${esc(name)}</span>${ss.length > 1 ? `<i>+${ss.length - 1}</i>` : ""}</button>`;
      else if (!logged && offOn(a, ds)) { const k = KIND[offOn(a, ds).kind] || KIND.trip; cells += `<button type="button" data-bc="day" data-ds="${ds}" class="pt-bc-d off${today ? " today" : ""}" aria-label="${esc(MONTHS[st.m] + " " + d + ": " + k[1].toLowerCase() + " day")}"><b>${d}</b><span>${k[0]} ${k[1]}</span></button>`; }
      else if (!logged && plan[ds]) cells += `<button type="button" data-bc="day" data-ds="${ds}" class="pt-bc-d plan${today ? " today" : ""}" aria-label="${esc(MONTHS[st.m] + " " + d + ": planned " + plan[ds].title)}"><b>${d}</b><span>${esc(plan[ds].title)}</span></button>`;
      else cells += `<div class="pt-bc-d${logged ? " on soft" : ""}${today ? " today" : ""}"><b>${d}</b></div>`;
    }
    const u = a.unit ? a.unit() : "";
    el.innerHTML = `<div class="pt-bc-in">
      <div class="pt-bc-top"><button type="button" data-bc="close" class="pt-bc-x" aria-label="Close calendar">${PT.ico ? PT.ico("x") || "✕" : "✕"}</button><h2>${MONTHS[st.m]} ${st.y}</h2><button type="button" data-bc="today" class="pt-bc-t">Today</button></div>
      <div class="pt-bc-nav"><button type="button" data-bc="prev" aria-label="Previous month">‹</button><span>${active} day${active === 1 ? "" : "s"} trained</span><button type="button" data-bc="next" aria-label="Next month">›</button></div>
      <div class="pt-bc-wk"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
      <div class="pt-bc-grid">${cells}</div>
      <div class="pt-bc-sum"><div><b>${workouts}</b><span>workouts</span></div><div><b>${sets}</b><span>sets</span></div><div><b>${vol >= 1000 ? (Math.round(vol / 100) / 10) + "k" : vol}</b><span>${esc(u || "volume")} lifted</span></div></div>
      ${typeof PT.badges === "function" ? (() => { let n = 0, t = 0; try { const l = PT.badges(a); t = l.length; n = l.filter(b => b.got).length; } catch (e) { } return t ? `<button type="button" data-bc="badges" class="pt-bc-badges">${PT.ico ? PT.ico("trophy") : ""}<span>Badges · ${n} of ${t}</span></button>` : ""; })() : ""}
    </div>`;
  }
  function open() {
    const a = window.app; if (!a) return; ensure();
    const t = new Date(); st.y = t.getFullYear(); st.m = t.getMonth(); draw();
    el.classList.remove("hidden"); document.documentElement.classList.add("pt-bc-open");
    const x = el.querySelector(".pt-bc-x"); if (x) x.focus();
  }
  function closeSheet() { const sh = $("pt-daysheet"); if (sh) sh.remove(); }
  function close() { closeSheet(); if (el) el.classList.add("hidden"); document.documentElement.classList.remove("pt-bc-open"); }
  // a day in Home's This week: nothing logged that day → the same sheet (work, sick or trip day)
  document.addEventListener("click", e => {
    const wd = e.target.closest && e.target.closest("#home-week .pt-wd"); if (!wd) return;
    const a = window.app, ds = wd.dataset.ds; if (!a || !ds) return;
    if (a.sessions.some(s => s.date === ds)) return;
    let card = false; try { card = PT.cardio && PT.cardio.data().logs.some(l => l.date === ds); } catch (x) { }
    if (card) return;
    e.stopPropagation(); e.preventDefault(); sheet(ds);
  }, true);
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#pt-daysheet [data-bc]"); if (b) { ensure(); if (actFn) actFn(b); } });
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
    .pt-bc-d.off { background: rgb(59 130 246 / .18); border-color: rgb(96 165 250 / .5); color: rgb(var(--z100)); }
    .pt-bc-kinds { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; }
    .pt-bc-kinds .pt-bc-go { font-size: .8rem; padding: 0 .2rem; }
    .pt-bc-go.off { background: rgb(var(--z800)); color: rgb(var(--z100)); }
    .pt-bc-hint { margin: .5rem .2rem 0; font-size: .7rem; color: rgb(var(--z400)); }
    .pt-bc-d.plan { background: transparent; border: 1.5px dashed rgb(var(--a500) / .6); color: rgb(var(--z200)); }
    .pt-bc-badges { margin-top: .7rem; display: flex; align-items: center; justify-content: center; gap: .5rem; min-height: 2.8rem; border-radius: .9rem; font-size: .85rem; font-weight: 800; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: #facc15; }
    .pt-bc-badges svg { width: 1.2rem; height: 1.2rem; }
    .pt-bc-sheet { position: fixed; inset: 0; z-index: 80; background: rgb(0 0 0 / .6); display: flex; align-items: flex-end; justify-content: center; }
    .pt-bc-card { width: 100%; max-width: 40rem; max-height: 78vh; overflow-y: auto; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); border-radius: 1.3rem 1.3rem 0 0; padding: 1rem 1rem calc(env(safe-area-inset-bottom, 0px) + 1rem); }
    .pt-bc-ch { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-bottom: .6rem; }
    .pt-bc-ch h3 { font-size: 1.05rem; font-weight: 800; }
    .pt-bc-ch button { height: 2.2rem; width: 2.2rem; border-radius: 999px; background: rgb(var(--z800)); color: rgb(var(--z200)); }
    .pt-bc-s { margin-bottom: .8rem; } .pt-bc-s h4 { font-size: .95rem; font-weight: 800; } .pt-bc-s p { font-size: .75rem; color: rgb(var(--z400)); margin: .1rem 0 .4rem; }
    .pt-bc-s li { display: flex; justify-content: space-between; gap: .6rem; font-size: .8rem; padding: .25rem 0; border-top: 1px solid rgb(var(--z800)); } .pt-bc-s li b { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .pt-bc-go { width: 100%; min-height: 2.9rem; border-radius: .9rem; font-weight: 800; background: rgb(5 150 105); color: #fff; }
    html[data-mode="light"] .pt-bc-d.on { background: #047857; }
    html[data-mode="light"] .pt-bc-d.on.soft { background: rgb(4 120 87 / .2); color: rgb(var(--z900)); }
    @media (max-width: 360px) { .pt-bc-d span { font-size: .5rem; } .pt-bc-d b { font-size: .78rem; } }`;
  document.head.appendChild(css);
})();
