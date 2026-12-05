
/* =====================================================================
 * PulseTrack 2.32.0 (A): the workout itself feels alive.
 *  - Set feedback: "+5 lb vs last time", a pulse on the button, and a PR moment (banner, confetti, sting) right when you set one.
 *  - Sound packs (Soft, Arcade, Off) for set ticks, rest beeps and the PR sting.
 *  - Rest timer: bigger ring and a "Next: exercise, set, weight x reps" line.
 *  - Live session bar: sets done out of planned and a running XP count.
 *  - Guided mode: one exercise at a time, big steppers, one big Log set button.
 *    3.23.0: the weight box shows a grey ghost (your last set today, or this set last time) instead of a filled-in number; typing
 *    replaces it, −/+ start from it, Log uses it while the box is empty (One-tap log on), like the workout cards.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const A = () => window.app;
  const $ = id => document.getElementById(id);
  const esc = s => PT.esc(s);
  const save = () => { try { WorkoutStorage.saveSettings(A().settings); } catch (e) { } };
  const unitTxt = () => (A().unit() === "kg" ? "kg" : "lb");
  // 3.28.0: the weight − / + step is picked from a little row above them (the owner: "make a lil chart with 2.5 5 7.5 and 10 pounds and
  // u click on it and when u click plus it adds that much and minus same thing"). lb: 2.5 5 7.5 10; kg: 1.25 2.5 5 10 (plate steps).
  // Kept per unit in settings.gStep ({ lb: 5, kg: 2.5 } until you pick), the same on the superset screen.
  const STEPS = { lb: [2.5, 5, 7.5, 10], kg: [1.25, 2.5, 5, 10] };
  const stepW = () => { const u = unitTxt(), v = ((A().settings || {}).gStep || {})[u]; return STEPS[u].indexOf(v) >= 0 ? v : (u === "kg" ? 2.5 : 5); };
  // 3.32.0 (the owner: "make this look better", a screenshot of Guided mode): line icons instead of the − + ✕ ◀ ▶ 🔄 characters, which
  // every font draws differently (the minus came out as a thick bar next to a thin plus)
  const ico = d => `<svg class="pt-gi" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  const IC = { check: ico("M5 12.5l4.5 4.5L19 7.5"), minus: ico("M5 12h14"), plus: ico("M12 5v14M5 12h14"), x: ico("M6.5 6.5l11 11M17.5 6.5l-11 11"), prev: ico("M14.5 5.5L8 12l6.5 6.5"),
    next: ico("M9.5 5.5L16 12l-6.5 6.5"), swap: ico("M7.5 4.5L4 8l3.5 3.5M4 8h12.5M16.5 12.5L20 16l-3.5 3.5M20 16H7.5") };
  const topHtml = (label, pct) => `<div class="pt-g-head"><div class="pt-g-top"><button type="button" class="pt-g-x" id="pt-g-close" aria-label="Close guided mode">${IC.x}</button><span class="pt-g-n">${label}</span><span class="pt-g-n pt-g-pct">${pct}%</span></div>
      <div class="pt-g-bar"><span style="width:${pct}%"></span></div></div>`;
  const stepChips = () => { const u = unitTxt(), cur = stepW();
    return `<div class="pt-g-steps" role="group" aria-label="Weight step">${STEPS[u].map(v => `<button type="button" class="pt-g-step${v === cur ? " on" : ""}" data-gstep="${v}" aria-pressed="${v === cur}" aria-label="Step ${v} ${u}">${v}</button>`).join("")}</div>`; };
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
  const fx = a => a.settings.fx !== false;
  const pack = () => (A() && A().settings.pack) || "soft";
  const chip = (attr, label, on) => `<button type="button" ${attr} aria-pressed="${on}" class="pt-opt tap-active">${esc(label)}</button>`;

  /* ============================================================== sound packs */
  function patchSound() {
    if (typeof sound === "undefined" || sound.__pt) return; sound.__pt = 1;
    const sb = sound.shortBeep.bind(sound), cc = sound.completeChime.bind(sound);
    sound.shortBeep = function () {
      const p = pack(); if (p === "off") return;
      if (p === "arcade") { this.playTone(660, "square", 0.06, 0.1); setTimeout(() => this.playTone(990, "square", 0.06, 0.1), 55); if (this.vibrate) this.vibrate(40); return; }
      sb();
    };
    sound.completeChime = function () {
      const p = pack(); if (p === "off") { if (this.vibrate) this.vibrate([120, 80, 150]); return; }
      if (p === "arcade") { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => this.playTone(f, "square", 0.09, 0.1), i * 70)); if (this.vibrate) this.vibrate([120, 80, 150]); return; }
      cc();
    };
    sound.prSting = function () {
      const p = pack(); if (this.vibrate) this.vibrate([80, 40, 80, 40, 160]); if (p === "off") return;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => setTimeout(() => this.playTone(f, p === "arcade" ? "square" : "triangle", 0.2, p === "arcade" ? 0.12 : 0.22), i * 85));
    };
  }

  /* ============================================================== set feedback */
  let flashT = null;
  function flash(text, kind) {
    let el = $("pt-flash");
    if (!el) { el = document.createElement("div"); el.id = "pt-flash"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.className = "pt-flash " + (kind || "up"); el.textContent = text; el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
    clearTimeout(flashT); flashT = setTimeout(() => { if (el.parentNode) el.remove(); }, 1900);
  }
  function prMoment(name, w, r) {
    const b = document.createElement("div"); b.id = "pt-prbanner"; b.setAttribute("role", "status");
    b.innerHTML = `<span class="pt-prmedal">🏅</span><span class="pt-prt">NEW PR</span><span class="pt-prn">${esc(name)}</span><span class="pt-prv">${w ? esc(String(w)) + " " + unitTxt() : ""}${r ? " × " + esc(String(r)) : ""}</span>`;
    document.body.appendChild(b); setTimeout(() => b.remove(), 2300);
    if (PT.confetti) PT.confetti(42);
    try { sound.prSting(); } catch (e) { }
  }
  document.addEventListener("click", e => {
    const a = A(); const btn = e.target.closest && e.target.closest(".btn-check-set");
    if (!a || !btn || btn.dataset.completed === "1") return;
    const key = btn.dataset.key, name = btn.dataset.exname, ent = (a.logs && a.logs[key]) || {};
    const before = (a.prs && a.prs[name]) || 0, w = num(ent.weight), r = num(ent.reps), tag = ent.tag || "R";
    const idx = parseInt(String(key).split("_s").pop(), 10), prev = ((a.lastPerf || {})[name] || [])[idx];
    setTimeout(() => {
      try {
        const b2 = document.querySelector(`.btn-check-set[data-key="${key}"]`); if (b2) { b2.classList.remove("pt-pulse"); void b2.offsetWidth; b2.classList.add("pt-pulse"); }
        if (!fx(a) || tag === "W" || tag === "D") return;
        const after = (a.prs && a.prs[name]) || 0;
        if (before > 0 && after > before) { prMoment(name, w, r); return; }
        if (prev && num(prev.weight) > 0) {
          const dw = Math.round((w - num(prev.weight)) * 100) / 100, dr = r - num(prev.reps);
          if (dw > 0) flash(`+${dw} ${unitTxt()} vs last time`, "up");
          else if (dw === 0 && dr > 0) flash(`+${dr} rep${dr === 1 ? "" : "s"} vs last time`, "up");
          else if (dw === 0 && dr === 0 && w > 0) flash("Matched last time", "same");
        }
      } catch (x) { console.error("PulseTrack set feedback", x); }
    }, 60);
  }, true);

  /* ============================================================== rest timer: next up */
  function planned(a) { const out = []; ((a.activeDay && a.activeDay.exercises) || []).forEach((ex, ei) => { for (let s = 0; s < (ex.sets || 0); s++) out.push({ ex, ei, s, key: a.getLogKey(a.activeProgram.id, a.activeDay.dayNumber, ex.id, s) }); }); return out; }
  function nextUp(a) {
    if (!a || !a.activeDay || !a.activeProgram) return "";
    const list = planned(a); if (!list.length) return "";
    for (const p of list) {
      const e = a.logs[p.key]; if (e && e.completed) continue;
      const prev = (a.lastPerf[p.ex.name] || [])[p.s], w = (e && num(e.weight)) || (prev && num(prev.weight)) || 0, rp = (e && num(e.reps)) || (prev && num(prev.reps)) || 0;
      return `Next: ${p.ex.name} · set ${p.s + 1}${w ? " · " + w + " " + unitTxt() : ""}${rp ? " × " + rp : ""}`;
    }
    return "Last set done. Finish strong";
  }
  PT.nextUp = nextUp;
  function patchRest(a) {
    const rt = a && a.restTimer; if (!rt || rt.__pt) return; rt.__pt = 1;
    const o = rt.updateUI.bind(rt);
    rt.updateUI = function () { o(); try { if (!this.isPaused && (this.remainingSeconds || 0) > 0) { const t = nextUp(A()); if (t) this.subtextEl.innerText = t; } } catch (e) { } };
  }

  /* ============================================================== live session bar */
  let shownXp = 0, tweenRaf = 0;
  function tweenTo(el, to) {
    cancelAnimationFrame(tweenRaf); const from = shownXp, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 500); shownXp = Math.round(from + (to - from) * k); el.textContent = "+" + shownXp + " XP"; if (k < 1) tweenRaf = requestAnimationFrame(step); };
    tweenRaf = requestAnimationFrame(step);
  }
  function sbar(a) {
    const list = a.dom && a.dom.exercisesList; if (!list || !a.activeDay || !a.activeProgram) return;
    const ps = planned(a).filter(p => !(PT.cardioApart && PT.cardioApart(a, p.ex))), done = ps.filter(p => { const e = a.logs[p.key]; return e && e.completed; }).length;   // 2.102.0: cardio rows count as cardio, not sets
    let el = $("pt-sbar");
    if (!ps.length) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("div"); el.id = "pt-sbar"; list.parentElement.insertBefore(el, list); } else if (el.nextElementSibling !== list) list.parentElement.insertBefore(el, list);
    const pct = Math.round(done / ps.length * 100), xp = done ? 50 + 3 * done : 0;
    el.innerHTML = `<div class="pt-sbar-in"><div class="pt-sbar-top"><span class="pt-sbar-t">${done} / ${ps.length} sets</span>${PT.rewardsOff ? "" : `<span class="pt-sbar-x" id="pt-sbar-xp">+${shownXp} XP</span>`}<button type="button" class="pt-gbtn tap-active" id="pt-guided-go">${PT.ico?PT.ico("target"):""} Guided</button></div><div class="pt-bar"><span style="width:${pct}%"></span></div></div>`;
    const xe = $("pt-sbar-xp"); if (xe && xp !== shownXp) tweenTo(xe, xp);   // 3.30.1: no XP with rewards off (131); the owner: "in the workout set total remove the xp thing"
  }
  const oRW = proto.renderWorkoutView;
  proto.renderWorkoutView = function () {
    const r = oRW.apply(this, arguments);
    try { if (!window.app) window.app = this; patchSound(); patchRest(this); sbar(this); ensureGuidedHook(); if (G.open) setTimeout(renderG, 30); } catch (e) { console.error("PulseTrack workout feel", e); }
    return r;
  };

  /* ============================================================== guided mode */
  const G = { open: false, ei: 0, vals: {} };
  function ensureGuidedHook() { const box = $("pt-wk-actions"); if (box && !$("pt-guided-open")) { const b = document.createElement("button"); b.type = "button"; b.id = "pt-guided-open"; b.textContent = "Guided mode"; box.appendChild(b); } }
  function exs(a) { return (a.activeDay && a.activeDay.exercises) || []; }
  const keyOf = (a, ex, s) => a.getLogKey(a.activeProgram.id, a.activeDay.dayNumber, ex.id, s);
  const doneSet = (a, ex, s) => { const e = a.logs[keyOf(a, ex, s)]; return !!(e && e.completed); };
  const firstOpen = (a, ex) => { for (let s = 0; s < (ex.sets || 0); s++) if (!doneSet(a, ex, s)) return s; return -1; };
  /** sets from this number on were added on top of the program's own (ex.origSets is the program's count) */
  const extraFrom = ex => { const n = ex.sets || 0; return ex.origSets !== undefined && n > ex.origSets ? ex.origSets : n; };
  /** remove set s of an exercise; sets logged after it move up one, so nothing that was logged is lost */
  function dropSet(a, ex, s) {
    const n = ex.sets || 0; if (n <= 1 || s < 0 || s >= n) return false;
    for (let i = s; i < n - 1; i++) { const nx = a.logs[keyOf(a, ex, i + 1)]; if (nx) a.logs[keyOf(a, ex, i)] = nx; else delete a.logs[keyOf(a, ex, i)]; }
    delete a.logs[keyOf(a, ex, n - 1)];
    for (let i = s; i < n; i++) delete G.vals[keyOf(a, ex, i)];
    a.changeSets(ex, -1);
    WorkoutStorage.saveLogs(a.logs); WorkoutStorage.setData(a.data);
    return true;
  }
  /** the exercise's own screen redraws (the guided view follows it) */
  const refresh = a => { try { a.renderWorkoutView(); } catch (e) { } renderG(); };
  /** 2.51.0: a superset, tri-set, giant set or circuit is a run of exercises linked with "Superset with next" (the same rule as the A1 / A2 labels).
   *  Guided mode shows the whole run on one screen: a weight and reps for each exercise, and one button that logs the round. A lone exercise gives [i, i]. */
  function blockAt(list, i) { let x = i, y = i; while (x > 0 && list[x - 1] && list[x - 1].link) x--; while (y < list.length - 1 && list[y] && list[y].link) y++; return [x, y]; }
  /** the Log round button sticks above the bottom bar; while the rest timer card is up it sits above that too (the card pops up right after you log a round, and would cover the button) */
  let lobs = null, robs = null, lint = 0;
  // 3.32.1 (the owner: "on iPhone it scrolls in the guided mode page for a while and the bottom bar that says log set moves up"): Log and
  // Prev / Swap / Skip are the overlay's own bottom area (.pt-g-foot) and only the part above it scrolls, so Log never moves. The rest timer
  // card sits right above that area (--pt-g-foot); while it is up the scrolling part gets as much room at its bottom as the card covers.
  function liftLog() {
    const o = $("pt-guided"); if (!o) return;
    const sc = o.querySelector(".pt-g-in"), ft = o.querySelector(".pt-g-foot"), t = $("floating-rest-timer"); if (!sc) return;
    const f = ft ? Math.round(ft.getBoundingClientRect().height) + "px" : "";
    if (f && document.body.style.getPropertyValue("--pt-g-foot") !== f) document.body.style.setProperty("--pt-g-foot", f);   // where the timer card sits
    const bot = sc.getBoundingClientRect().bottom;
    let up = 0;      // while the card is up, the page gets that much more room at the bottom so you can scroll everything above it
    if (t && t.classList.contains("opacity-100") && getComputedStyle(t).display !== "none") { const tt = t.getBoundingClientRect().top; if (tt < bot) up = Math.round(bot - tt + 8); }
    const v = up + "px"; if (o.style.getPropertyValue("--gb-bottom") !== v) o.style.setProperty("--gb-bottom", v);
  }
  function watchTimer() {
    const t = $("floating-rest-timer"); if (!t || lobs || typeof MutationObserver === "undefined") return;
    lobs = new MutationObserver(() => { try { liftLog(); } catch (e) { } }); lobs.observe(t, { attributes: true, attributeFilter: ["class", "style"] });
    if (typeof ResizeObserver !== "undefined") { robs = new ResizeObserver(() => { try { liftLog(); } catch (e) { } }); robs.observe(t); }     // the card grows when its "Next:" line wraps
    lint = setInterval(() => { try { liftLog(); } catch (e) { } }, 150);     // and it moves up when the Finish bar appears after the first set, which none of the above sees
  }
  window.addEventListener("resize", () => { if (G.open) { try { liftLog(); } catch (e) { } } });
  const qf = (k, f) => document.querySelector(`input.input-set-field[data-key="${k}"][data-field="${f}"]`);
  const blockName = (list, b0, b1) => { const t = list.slice(b0, b1 + 1); return t.some(e => e.type === "giantset") ? "Giant set" : t.length === 2 ? "Superset" : t.length === 3 ? "Tri-set" : t.length === 4 ? "Giant set" : "Circuit"; };
  const blockNames = (list, b0, b1) => { const t = list.slice(b0, b1 + 1).map(e => e.name); return t.length > 3 ? t[0] + " + " + (t.length - 1) + " more" : t.join(" + "); };
  /** where each exercise of the group is: its next open set, and whether the weight and reps boxes exist for it (timed ones do not).
   *  The round is the lowest next set among those you can log here; parts are the exercises that take part in it. */
  // 3.29.0: tap a done set (or a done round of a superset) to change it (the owner: "in guided mode be able to click on the set and edit
  // it"). G.edit = { id: the screen's first exercise, s: set/round }; the boxes show what you logged and the button saves it (the set
  // stays done, like changing a ticked set on the workout card). Tap it again, Cancel, or move to another exercise to stop.
  const exId = ex => (ex && (ex.id || ex.name)) || "";
  const edSet = (a, ex) => (G.edit && G.edit.id === exId(ex) && G.edit.s >= 0 && doneSet(a, ex, G.edit.s) ? G.edit.s : -1);
  const edRound = (a, list, b0, b1) => { if (!G.edit || G.edit.id !== exId(list[b0])) return -1; const j = G.edit.s; return list.slice(b0, b1 + 1).some(ex => doneSet(a, ex, j)) ? j : -1; };
  const put = (inp, v) => { inp.value = v; inp.dispatchEvent(new Event("input", { bubbles: true })); inp.dispatchEvent(new Event("change", { bubbles: true })); };
  function roundInfo(a, list, b0, b1, ej) {
    const rows = [];
    for (let i = b0; i <= b1; i++) {
      const ex = list[i], n = ex.sets || 0, s = ej >= 0 ? (doneSet(a, ex, ej) ? ej : -1) : firstOpen(a, ex), k = s >= 0 ? keyOf(a, ex, s) : "";
      rows.push({ i, ex, n, s, k, has: s >= 0 && !!qf(k, "weight") && !!qf(k, "reps") });
    }
    const act = rows.filter(r => r.has), r0 = ej >= 0 ? ej : act.length ? Math.min.apply(null, act.map(r => r.s)) : -1;
    return { rows, r0, parts: act.filter(r => r.s === r0) };
  }
  function addSetG() {
    const a = A(), list = exs(a), ex = list[G.ei]; if (!ex) return;
    const bl = blockAt(list, G.ei);
    for (let i = bl[0]; i <= bl[1]; i++) a.changeSets(list[i], 1);       // a group gets one more round: one more set for each of its exercises
    WorkoutStorage.setData(a.data); refresh(a);
  }
  /** takes off the last set you have not logged yet */
  function removeSetG() {
    const a = A(), list = exs(a), ex = list[G.ei]; if (!ex) return;
    const bl = blockAt(list, G.ei);
    if (bl[1] > bl[0]) {
      let gone = 0;
      for (let j = bl[0]; j <= bl[1]; j++) { const e = list[j]; if ((e.sets || 0) <= 1) continue; let i = (e.sets || 0) - 1; while (i >= 0 && doneSet(a, e, i)) i--; if (i >= 0 && dropSet(a, e, i)) gone++; }
      if (!gone) { a.toast("Every round is logged, or each exercise is down to one set. Uncheck one in the normal view to remove it."); return; }
      refresh(a); return;
    }
    if ((ex.sets || 0) <= 1) { a.toast("An exercise needs at least one set"); return; }
    let i = (ex.sets || 0) - 1; while (i >= 0 && doneSet(a, ex, i)) i--;
    if (i < 0) { a.toast("Every set is logged. Uncheck one in the normal view to remove it."); return; }
    dropSet(a, ex, i); refresh(a);
  }
  /** Skip on an extra set just deletes it (and moves on when the exercise has nothing left to log) */
  function skipExtraG() {
    const a = A(), list = exs(a), ex = list[G.ei]; if (!ex) return;
    const bl = blockAt(list, G.ei);
    if (bl[1] > bl[0]) {      // a group: skip the extra round, one set off each exercise that was in it
      const info = roundInfo(a, list, bl[0], bl[1]);
      if (!info.parts.length || !info.parts.every(p => p.s >= extraFrom(p.ex))) return;
      info.parts.forEach(p => dropSet(a, p.ex, p.s));
      if (list.slice(bl[0], bl[1] + 1).every(e => firstOpen(a, e) < 0) && bl[1] < list.length - 1) G.ei = bl[1] + 1;
      refresh(a); return;
    }
    const s = firstOpen(a, ex); if (s < 0 || s < extraFrom(ex)) return;
    dropSet(a, ex, s);
    if (firstOpen(a, ex) < 0 && G.ei < list.length - 1) G.ei++;
    refresh(a);
  }
  function openGuided() {
    const a = A(); if (!a || !a.activeDay || !exs(a).length) { a && a.toast("Open a workout first"); return; }
    if (a.dom.viewWorkout && a.dom.viewWorkout.classList.contains("hidden")) a.showView("workout");
    G.open = true; G.vals = {}; G.edit = null;
    const list = exs(a); let i = list.findIndex(ex => (ex.sets || 0) > 0 && firstOpen(a, ex) >= 0); G.ei = i >= 0 ? i : 0;
    let o = $("pt-guided"); if (!o) { o = document.createElement("div"); o.id = "pt-guided"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Guided mode"); document.body.appendChild(o); }
    document.body.classList.add("pt-guided-on"); watchTimer(); renderG();
  }
  function closeGuided() { G.open = false; document.body.style.removeProperty("--pt-g-foot"); if (lobs) { lobs.disconnect(); lobs = null; } if (robs) { robs.disconnect(); robs = null; } if (lint) { clearInterval(lint); lint = 0; } const o = $("pt-guided"); if (o) o.remove(); document.body.classList.remove("pt-guided-on"); }
  function startVals(a, ex, s) {
    const k = keyOf(a, ex, s), e = a.logs[k] || {}, prev = (a.lastPerf[ex.name] || [])[s], lastDone = (() => { for (let j = s - 1; j >= 0; j--) { const x = a.logs[keyOf(a, ex, j)]; if (x && x.completed && num(x.weight) > 0) return x; } return null; })();
    const rr = a.parseRepRange ? a.parseRepRange(ex.reps) : null;
    // 3.23.0 (the owner: "make the weight a ghost value in guided mode"): the weight box starts empty with a grey number in it (your last
    // set today, or this set last time), like the workout cards; typing replaces it, −/+ start from it, Log uses it if the box is still empty
    const gw = lastDone ? num(lastDone.weight) : prev ? num(prev.weight) : 0;
    return { w: e.weight !== undefined && e.weight !== "" ? num(e.weight) : "", wg: gw > 0 ? gw : "", r: e.reps !== undefined && e.reps !== "" ? num(e.reps) : lastDone ? num(lastDone.reps) : prev ? num(prev.reps) : rr ? (rr.lo || rr[0] || 8) : 8 };
  }
  function renderG() {
    const a = A(), o = $("pt-guided"); if (!G.open || !o || !a || !a.activeDay) return;
    const list = exs(a), ps = planned(a), done = ps.filter(p => doneSet(a, p.ex, p.s)).length, pct = ps.length ? Math.round(done / ps.length * 100) : 0;
    if (G.ei >= list.length) G.ei = list.length - 1; if (G.ei < 0) G.ei = 0;
    const bl = blockAt(list, G.ei); G.ei = bl[0];            // a superset or giant set is one screen, it starts at its first exercise
    if (G.edit && G.edit.id !== exId(list[bl[0]])) G.edit = null;   // changing a set ends when you move to another exercise
    const ex = list[G.ei], allDone = ps.length > 0 && done === ps.length, isBlock = bl[1] > bl[0];
    if (allDone) { o.innerHTML = `<div class="pt-g-in"><div class="pt-g-head"><div class="pt-g-top"><button type="button" class="pt-g-x" id="pt-g-close" aria-label="Close guided mode">${IC.x}</button><span class="pt-g-n">All sets done</span><span class="pt-g-n pt-g-pct">100%</span></div></div><div class="pt-g-body" style="text-align:center"><div style="font-size:4rem">🎉</div><h2 class="text-2xl font-black text-white">That is the workout</h2><p class="text-sm text-zinc-300">${done} set${done === 1 ? "" : "s"} logged. Nice work.</p><button type="button" class="pt-g-log" id="pt-g-finish">Finish workout</button><button type="button" class="pt-g-ghost" id="pt-g-addset">＋ One more ${isBlock ? "round" : "set"} of ${esc(isBlock ? blockNames(list, bl[0], bl[1]) : ex.name)}</button></div></div>`; return; }
    if (isBlock) { o.innerHTML = blockHtml(a, list, bl[0], bl[1], pct); try { liftLog(); } catch (e) { } return; }
    const ed = edSet(a, ex), n = ex.sets || 0, cur = firstOpen(a, ex), s = ed >= 0 ? ed : cur >= 0 ? cur : n - 1, k = keyOf(a, ex, s);
    const hasW = !!document.querySelector(`input.input-set-field[data-key="${k}"][data-field="weight"]`) && !!document.querySelector(`input.input-set-field[data-key="${k}"][data-field="reps"]`);
    const vv = G.vals[k] || (G.vals[k] = startVals(a, ex, s)), last = (a.lastWorkingSets ? a.lastWorkingSets(ex.name) : []).slice(0, 4);
    const xf = extraFrom(ex), isExtra = ed < 0 && cur >= 0 && cur >= xf;
    const chips = Array.from({ length: n }, (_, i) => { const e = a.logs[keyOf(a, ex, i)] || {}, d = doneSet(a, ex, i); return `<button type="button" data-gset="${i}" aria-label="${d ? "Change set " + (i + 1) : "Set " + (i + 1)}" class="pt-g-chip ${d ? "done" : i === s ? "cur" : ""}${i >= xf ? " extra" : ""}${i === ed ? " edit" : ""}">${d ? "✓ " + (num(e.weight) ? esc(String(e.weight)) + "×" : "") + esc(String(e.reps || "")) : "S" + (i + 1) + (i >= xf ? "+" : "")}</button>`; }).join("");
    const stepper = (id, label, val, step, ph) => `<div class="pt-g-fld"><span>${label.replace(" · ", ' <span class="pt-g-side">· ') + (label.indexOf(" · ") >= 0 ? "</span>" : "")}</span>${id === "w" ? stepChips() : ""}<div><button type="button" class="pt-g-st" data-gs="${id}" data-d="${-step}" aria-label="Less ${label}">${IC.minus}</button><input type="number" inputmode="decimal" id="pt-g-${id}" value="${esc(val)}"${ph !== undefined && ph !== "" ? ` placeholder="${esc(ph)}"` : ""} aria-label="${label}"><button type="button" class="pt-g-st" data-gs="${id}" data-d="${step}" aria-label="More ${label}">${IC.plus}</button></div></div>`;
    const lastH = last.length ? `<p class="pt-g-last"><span>Last time</span><b>${last.map(x => esc(String(x.weight)) + "×" + esc(String(x.reps))).join(", ")}</b></p>` : "", bestH = PT.bestHtml ? PT.bestHtml(a, ex, "guided") : "";
    o.innerHTML = `<div class="pt-g-in pt-g-one">
      ${topHtml("Exercise " + (G.ei + 1) + " of " + list.length, pct)}
      <div class="pt-g-body">
        <h2 class="pt-g-title">${esc(ex.name)}</h2>
        <p class="pt-g-sub">${n} set${n === 1 ? "" : "s"}${ex.reps ? " · target " + esc(String(ex.reps)) : ""} · ${ed >= 0 ? "Changing set " + (s + 1) : cur >= 0 ? "Set " + (s + 1) + " of " + n + (isExtra ? " · extra set" : "") : "all sets done"}</p>
        ${(() => { const su = PT.setupNote ? PT.setupNote(a, ex.name) : ""; return su ? `<p class="pt-g-sub">⚙ ${esc(su)}</p>` : ""; })()}
        ${lastH || bestH ? `<div class="pt-g-info">${lastH}${bestH}</div>` : ""}
        <div class="pt-g-setrow"><div class="pt-g-chips">${chips}</div><div class="pt-g-setctl" role="group" aria-label="Sets"><button type="button" id="pt-g-rmset" aria-label="Remove the last unlogged set">${IC.minus}<span>Set</span></button><button type="button" id="pt-g-addset" aria-label="Add a set">${IC.plus}<span>Set</span></button></div></div>
        ${hasW ? `<div class="pt-g-flds">${stepper("w", "Weight (" + unitTxt() + ")" + (PT.sideTag ? PT.sideTag(ex) : ""), vv.w, stepW(), vv.wg)}${stepper("r", "Reps", vv.r, 1)}</div>` : `<p class="text-sm text-zinc-300 text-center">This one is timed or tracked differently. Log it in the normal view.</p>`}
      </div></div>
      <div class="pt-g-foot"><div class="pt-g-act">${hasW ? `${ed >= 0 ? `<button type="button" class="pt-g-editx" id="pt-g-editx">Cancel</button>` : ""}<button type="button" class="pt-g-log" id="pt-g-log" data-k="${k}">${ed >= 0 ? IC.check + "Save set " + (s + 1) : cur >= 0 ? IC.check + "Log set " + (s + 1) : "Next exercise" + IC.next}</button>` : `<button type="button" class="pt-g-log" id="pt-g-normal">Open in normal view</button>`}</div>
      <div class="pt-g-nav"><button type="button" id="pt-g-prev" ${G.ei === 0 ? "disabled" : ""}>${IC.prev}<span>Prev</span></button><button type="button" id="pt-g-swap">${IC.swap}<span>Swap</span></button>${isExtra ? `<button type="button" id="pt-g-skipset" aria-label="Skip this extra set and remove it">${IC.x}<span>Skip set</span></button>` : `<button type="button" id="pt-g-next" ${G.ei >= list.length - 1 ? "disabled" : ""}><span>Skip</span>${IC.next}</button>`}</div></div>`;
    try { liftLog(); } catch (e) { }
  }
  /** the screen for a superset / tri-set / giant set / circuit: every exercise of the group with its own weight and reps, one button for the round */
  function blockHtml(a, list, b0, b1, pct) {
    const ej = edRound(a, list, b0, b1), info = roundInfo(a, list, b0, b1, ej), rows = info.rows, parts = info.parts, r0 = info.r0, labs = a.supersetLabels ? a.supersetLabels(list) : [];
    const maxN = Math.max.apply(null, rows.map(r => r.n)), blkDone = rows.every(r => r.s < 0);
    const isExtra = ej < 0 && parts.length > 0 && parts.every(p => p.s >= extraFrom(p.ex));
    const chips = Array.from({ length: maxN }, (_, j) => {
      const have = rows.filter(r => j < r.n), d = have.length > 0 && have.every(r => doneSet(a, r.ex, j)), x = have.length > 0 && have.every(r => j >= extraFrom(r.ex));
      const dn = have.some(r => doneSet(a, r.ex, j));
      return `<button type="button" data-gset="${j}" aria-label="${dn ? "Change round " + (j + 1) : "Round " + (j + 1)}" class="pt-g-chip ${d ? "done" : j === r0 ? "cur" : ""}${x ? " extra" : ""}${j === ej ? " edit" : ""}">${d ? "✓ " : ""}R${j + 1}${x ? "+" : ""}</button>`;
    }).join("");
    const fld = (id, i, label, plain, val, step, ph) => `<div class="pt-gb-fld"><span>${label}</span>${id === "w" ? stepChips() : ""}<div><button type="button" class="pt-gb-st" data-gs="${id}" data-ex="${i}" data-d="${-step}" aria-label="Less ${plain} for ${esc(list[i].name)}">${IC.minus}</button><input type="number" inputmode="decimal" id="pt-g-${id}-${i}" value="${esc(val)}"${ph !== undefined && ph !== "" ? ` placeholder="${esc(ph)}"` : ""} aria-label="${plain} for ${esc(list[i].name)}"><button type="button" class="pt-gb-st" data-gs="${id}" data-ex="${i}" data-d="${step}" aria-label="More ${plain} for ${esc(list[i].name)}">${IC.plus}</button></div></div>`;
    const panels = rows.map(r => {
      const ex = r.ex, lb = labs[r.i] || "";
      if (parts.indexOf(r) < 0) {
        const why = ej >= 0 ? "round " + (ej + 1) + " not logged for this one" : r.s < 0 ? "✓ all " + r.n + " set" + (r.n === 1 ? "" : "s") + " done" : !r.has ? "timed or tracked differently, log it in the normal view" : "set " + (r.s + 1) + " is next";
        return `<div class="pt-gb-o"><b class="pt-gb-l">${esc(lb)}</b><span class="pt-gb-n">${esc(ex.name)}</span><i>${why}</i></div>`;
      }
      const vv = G.vals[r.k] || (G.vals[r.k] = startVals(a, ex, r.s)), last = (a.lastWorkingSets ? a.lastWorkingSets(ex.name) : []).slice(0, 4), su = PT.setupNote ? PT.setupNote(a, ex.name) : "";
      return `<section class="pt-gb-p" data-ex="${r.i}"><div class="pt-gb-h"><b class="pt-gb-l">${esc(lb)}</b><span class="pt-gb-n">${esc(ex.name)}</span><button type="button" class="pt-gb-sw" data-gx="swap" data-ex="${r.i}" aria-label="Swap ${esc(ex.name)}">${IC.swap}</button></div>
        <p class="pt-gb-sub">${ej >= 0 ? "Changing set " + (r.s + 1) : "Set " + (r.s + 1) + " of " + r.n}${ex.reps ? " · target " + esc(String(ex.reps)) : ""}${ej < 0 && r.s >= extraFrom(ex) ? " · extra" : ""}</p>
        ${su ? `<p class="pt-gb-sub">⚙ ${esc(su)}</p>` : ""}${last.length ? `<p class="pt-gb-last">Last time: ${last.map(x => esc(String(x.weight)) + "×" + esc(String(x.reps))).join(", ")}</p>` : ""}${PT.bestHtml ? PT.bestHtml(a, ex, "mini") : ""}
        <div class="pt-gb-f">${fld("w", r.i, "Weight (" + unitTxt() + ")" + (PT.sideTag ? PT.sideTag(ex) : ""), "weight", vv.w, stepW(), vv.wg)}${fld("r", r.i, "Reps", "reps", vv.r, 1)}</div></section>`;
    }).join("");
    const act = parts.length
      ? (ej >= 0 ? `<button type="button" class="pt-g-editx" id="pt-g-editx">Cancel</button><button type="button" class="pt-g-log pt-gb-log" id="pt-g-log">${IC.check}Save round ${r0 + 1}</button>` : `<button type="button" class="pt-g-log pt-gb-log" id="pt-g-log">${IC.check}Log round ${r0 + 1}</button>`)
      : blkDone ? `<button type="button" class="pt-g-log pt-gb-log" id="pt-g-log">Next exercise${IC.next}</button>`
      : `<button type="button" class="pt-g-log" id="pt-g-normal">Open in normal view</button>`;
    const note = !parts.length && !blkDone ? `<p class="text-sm text-zinc-300 text-center">Nothing left here that can be logged on this screen. Log it in the normal view.</p>` : "";
    return `<div class="pt-g-in pt-gb-in">
      ${topHtml("Exercises " + (b0 + 1) + "–" + (b1 + 1) + " of " + list.length, pct)}
      <div class="pt-g-body">
        <h2 class="pt-g-title">${blockName(list, b0, b1)}</h2>
        <p class="pt-g-sub">${rows.map(r => esc(labs[r.i] || "")).join(" + ")} · ${ej >= 0 ? "Changing round " + (r0 + 1) : parts.length ? "Round " + (r0 + 1) + " of " + maxN + (isExtra ? " · extra round" : "") : "all rounds done"}</p>
        <p class="pt-g-sub">Back to back, no rest between them. Rest after the last one.</p>
        <div class="pt-g-setrow"><div class="pt-g-chips">${chips}</div><div class="pt-g-setctl" role="group" aria-label="Rounds"><button type="button" id="pt-g-rmset" aria-label="Remove the last unlogged round">${IC.minus}<span>Round</span></button><button type="button" id="pt-g-addset" aria-label="Add a round">${IC.plus}<span>Round</span></button></div></div>
        ${panels}
        ${note}
      </div></div>
      <div class="pt-g-foot"><div class="pt-g-act">${act}</div>
      <div class="pt-g-nav"><button type="button" id="pt-g-prev" ${b0 === 0 ? "disabled" : ""}>${IC.prev}<span>Prev</span></button>${isExtra ? `<button type="button" id="pt-g-skipset" aria-label="Skip this extra round and remove it">${IC.x}<span>Skip round</span></button>` : `<button type="button" id="pt-g-next" ${b1 >= list.length - 1 ? "disabled" : ""}><span>Skip</span>${IC.next}</button>`}</div></div>`;
  }
  /** what a Guided weight box logs: what you typed, or the grey number while the box is empty (One-tap log on) */
  const wOf = inp => !inp ? "" : inp.value !== "" ? inp.value : (PT.opt && PT.opt("oneTap") !== false && isFinite(num(inp.placeholder)) ? inp.placeholder : "");
  /** logs the round: set N of every exercise in the group that is on that round, in order, through the same check buttons as the normal view (so the rest timer, PRs and history all work the same) */
  function logBlock(a, list, b0, b1) {
    const ej = edRound(a, list, b0, b1);
    if (ej >= 0) {                                // changing a done round: put the new numbers in, the sets stay done
      const inf = roundInfo(a, list, b0, b1, ej); let n = 0;
      inf.parts.forEach(p => { const iw = qf(p.k, "weight"), ir = qf(p.k, "reps"), w = $("pt-g-w-" + p.i), r = $("pt-g-r-" + p.i); if (!iw || !ir) return; put(iw, wOf(w)); put(ir, r ? r.value : ""); delete G.vals[p.k]; n++; });
      G.edit = null; if (n) a.toast("Round " + (ej + 1) + " updated"); else a.toast("Use the normal view for this one");
      setTimeout(renderG, 120); return;
    }
    const info = roundInfo(a, list, b0, b1);
    if (!info.parts.length) {
      if (info.rows.every(r => r.s < 0)) { if (b1 < list.length - 1) { G.ei = b1 + 1; renderG(); } return; }
      a.toast("Use the normal view for this one"); return;
    }
    const vals = info.parts.map(p => { const w = $("pt-g-w-" + p.i), r = $("pt-g-r-" + p.i); return { k: p.k, w: wOf(w), r: r ? r.value : "" }; });
    let missed = 0;
    vals.forEach(v => {
      const iw = qf(v.k, "weight"), ir = qf(v.k, "reps"), cb = document.querySelector(`.btn-check-set[data-key="${v.k}"]`);     // looked up each time: logging one set can redraw the others
      if (!iw || !ir || !cb) { missed++; return; }
      iw.value = v.w; iw.dispatchEvent(new Event("input", { bubbles: true })); ir.value = v.r; ir.dispatchEvent(new Event("input", { bubbles: true }));
      cb.click(); delete G.vals[v.k];
    });
    if (missed) a.toast("Log " + (missed === 1 ? "one of them" : missed + " of them") + " in the normal view");
    setTimeout(() => {
      const a2 = A(), l2 = exs(a2); if (!G.open || !a2) return;
      if (l2.slice(b0, b1 + 1).every(e => firstOpen(a2, e) < 0) && b1 < l2.length - 1) G.ei = b1 + 1;
      renderG(); const o = $("pt-guided"); if (o) o.scrollTop = 0;
    }, 120);
  }
  function logG() {
    const a = A(), list = exs(a), ex = list[G.ei]; if (!ex) return;
    const bl = blockAt(list, G.ei); if (bl[1] > bl[0]) { logBlock(a, list, bl[0], bl[1]); return; }
    const ed = edSet(a, ex);
    if (ed >= 0) {                                // changing a done set: put the new numbers in, it stays done
      const k = keyOf(a, ex, ed), iw = qf(k, "weight"), ir = qf(k, "reps"), w = $("pt-g-w"), r = $("pt-g-r");
      if (!iw || !ir) { a.toast("Use the normal view for this one"); return; }
      put(iw, wOf(w)); put(ir, r ? r.value : ""); delete G.vals[k]; G.edit = null;
      a.toast("Set " + (ed + 1) + " updated"); setTimeout(renderG, 120); return;
    }
    const s = firstOpen(a, ex); if (s < 0) { if (G.ei < list.length - 1) { G.ei++; renderG(); } return; }
    const k = keyOf(a, ex, s), w = $("pt-g-w"), r = $("pt-g-r"); const vw = wOf(w), vr = r ? r.value : "";
    const iw = document.querySelector(`input.input-set-field[data-key="${k}"][data-field="weight"]`), ir = document.querySelector(`input.input-set-field[data-key="${k}"][data-field="reps"]`), cb = document.querySelector(`.btn-check-set[data-key="${k}"]`);
    if (!iw || !ir || !cb) { a.toast("Use the normal view for this one"); return; }
    iw.value = vw; iw.dispatchEvent(new Event("input", { bubbles: true })); ir.value = vr; ir.dispatchEvent(new Event("input", { bubbles: true }));
    cb.click(); delete G.vals[k];
    setTimeout(() => { const nx = firstOpen(A(), ex); if (nx < 0 && G.ei < list.length - 1) G.ei++; renderG(); }, 120);
  }
  document.addEventListener("click", e => {
    const a = A(); if (!a || !e.target.closest) return; const t = id => e.target.closest("#" + id);
    if (t("pt-guided-go") || t("pt-guided-open")) { openGuided(); return; }
    if (!G.open) return;
    const pick = e.target.closest("[data-gstep]");
    if (pick) {                                   // a weight step: − / + now go by that much (every weight box on the screen)
      const v = parseFloat(pick.dataset.gstep), u = unitTxt();
      if (STEPS[u].indexOf(v) >= 0) {
        a.settings.gStep = Object.assign({}, a.settings.gStep, { [u]: v }); try { WorkoutStorage.saveSettings(a.settings); } catch (er) { }
        document.querySelectorAll('#pt-guided [data-gs="w"]').forEach(b => { const up = parseFloat(b.dataset.d) > 0; b.dataset.d = String(up ? v : -v); });
        document.querySelectorAll("#pt-guided [data-gstep]").forEach(b => { const on = parseFloat(b.dataset.gstep) === v; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
      }
      return;
    }
    const gset = e.target.closest("[data-gset]");
    if (gset) {                                   // a set (round) chip: a done one opens it for changing, tapping it again or an open one goes back
      const j = parseInt(gset.dataset.gset, 10), list = exs(a), bl = blockAt(list, G.ei), ex0 = list[bl[0]];
      const isDone = ex0 && list.slice(bl[0], bl[1] + 1).some(x => doneSet(a, x, j));
      G.edit = isDone && !(G.edit && G.edit.id === exId(ex0) && G.edit.s === j) ? { id: exId(ex0), s: j } : null;
      renderG(); return;
    }
    if (t("pt-g-editx")) { G.edit = null; renderG(); return; }
    if (t("pt-g-close")) { closeGuided(); return; }
    if (t("pt-g-finish")) { closeGuided(); const f = $("btn-finish-workout"); if (f) f.click(); return; }
    if (t("pt-g-log")) { logG(); return; }
    if (t("pt-g-normal")) { closeGuided(); return; }
    if (t("pt-g-prev")) { G.ei = Math.max(0, G.ei - 1); renderG(); return; }
    if (t("pt-g-addset")) { addSetG(); return; }
    if (t("pt-g-rmset")) { removeSetG(); return; }
    if (t("pt-g-skipset")) { skipExtraG(); return; }
    if (t("pt-g-next")) {
      const list = exs(a), bl = blockAt(list, G.ei);   // leaving an exercise (or a whole superset): unlogged extra sets would only sit there unchecked, so they go
      let gone = false;
      for (let j = bl[0]; j <= bl[1]; j++) { const ex = list[j]; if (ex) { let i = (ex.sets || 0) - 1; while (i >= extraFrom(ex) && i > 0 && !doneSet(a, ex, i)) { if (!dropSet(a, ex, i)) break; gone = true; i--; } } }
      if (gone) { try { a.renderWorkoutView(); } catch (e) { } }
      G.ei = Math.min(list.length - 1, bl[1] + 1); renderG(); return;
    }
    if (t("pt-g-swap")) { const i = G.ei; closeGuided(); a.openExerciseSelector("swap", i); return; }
    const sw = e.target.closest("[data-gx=\"swap\"]");
    if (sw) { const i = parseInt(sw.dataset.ex, 10); if (i >= 0) { closeGuided(); a.openExerciseSelector("swap", i); } return; }
    const st = e.target.closest("[data-gs]");
    if (st) {                                   // a stepper; inside a superset each exercise has its own (data-ex is its place in the day)
      const ix = st.dataset.ex !== undefined ? parseInt(st.dataset.ex, 10) : G.ei, inp = $("pt-g-" + st.dataset.gs + (st.dataset.ex !== undefined ? "-" + st.dataset.ex : "")), d = parseFloat(st.dataset.d) || 0;
      if (inp) { const cur = inp.value !== "" ? num(inp.value) : isFinite(num(inp.placeholder)) ? num(inp.placeholder) : 0, v = Math.max(0, Math.round(((isFinite(cur) ? cur : 0) + d) * 100) / 100); inp.value = v; const ex = exs(a)[ix], s = ex ? firstOpen(a, ex) : -1; if (ex && s >= 0) { const vv = G.vals[keyOf(a, ex, s)]; if (vv) vv[st.dataset.gs] = v; } }
    }
  });
  document.addEventListener("input", e => {
    if (!G.open || !e.target.id || e.target.id.indexOf("pt-g-") !== 0) return;
    const m = /^pt-g-([wr])(?:-(\d+))?$/.exec(e.target.id); if (!m) return;      // pt-g-w / pt-g-r, or pt-g-w-3 (the weight of the 4th exercise in a superset)
    const a = A(), ex = exs(a)[m[2] !== undefined ? +m[2] : G.ei], s = ex ? firstOpen(a, ex) : -1; if (s < 0) return;
    const vv = G.vals[keyOf(a, ex, s)]; if (vv) vv[m[1]] = e.target.value === "" ? "" : num(e.target.value);
  });
  PT.openGuided = openGuided; PT.closeGuided = closeGuided;

  /* ============================================================== Settings */
  function drawSettings() {
    const a = A(); if (!a) return; let box = $("pt-feel-set");
    if (!box) { const ref = $("pt-inj-set") || $("pt-sched-set") || $("pt-hiddenex") || $("pt-gym-row") || $("pt-textsize"); if (!ref) return; box = document.createElement("div"); box.id = "pt-feel-set"; box.className = "mt-3"; ref.insertAdjacentElement("afterend", box); }
    box.innerHTML = `<span class="block text-xs font-bold text-zinc-100">Workout feel</span><span class="block text-[11px] text-zinc-400 mb-1.5">Set feedback, PR moments and sound style.</span>
      <div class="flex flex-wrap gap-1.5 mb-1.5">${chip('data-fx="on"', "Set feedback on", fx(a))}${chip('data-fx="off"', "Off", !fx(a))}</div>
      <div class="flex flex-wrap gap-1.5">${chip('data-pack="soft"', "Soft", pack() === "soft")}${chip('data-pack="arcade"', "Arcade", pack() === "arcade")}${chip('data-pack="off"', "Silent", pack() === "off")}<button type="button" class="pt-opt tap-active" id="pt-pack-test">▶ Test</button></div>`;
  }
  const oEx = proto.renderSettingsExtras;
  proto.renderSettingsExtras = async function () { const r = oEx ? await oEx.apply(this, arguments) : undefined; try { drawSettings(); } catch (e) { console.error(e); } return r; };
  document.addEventListener("click", e => {
    const a = A(); if (!a || !e.target.closest) return;
    const f = e.target.closest("[data-fx]"); if (f) { a.settings.fx = f.dataset.fx === "on"; save(); drawSettings(); return; }
    const p = e.target.closest("[data-pack]"); if (p) { a.settings.pack = p.dataset.pack; save(); drawSettings(); try { sound.shortBeep(); setTimeout(() => sound.prSting(), 250); } catch (x) { } return; }
    if (e.target.closest("#pt-pack-test")) { try { patchSound(); sound.shortBeep(); setTimeout(() => sound.completeChime(), 250); setTimeout(() => sound.prSting(), 800); } catch (x) { } }
  });

  /* ============================================================== styles */
  const css = document.createElement("style"); css.id = "pt-v232a-css";
  css.textContent = `
    #floating-rest-timer .w-11 { width: 3.6rem !important; height: 3.6rem !important; }
    #rest-timer-display { font-size: .95rem !important; }
    #rest-timer-subtext { max-width: 10.5rem; line-height: 1.25; }
    #pt-sbar { margin-bottom: .6rem; }
    .pt-sbar-in { background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); border-radius: .9rem; padding: .55rem .75rem; }
    .pt-sbar-top { display: flex; align-items: center; gap: .6rem; margin-bottom: .4rem; }
    .pt-sbar-t { font-size: .72rem; font-weight: 800; color: #fff; }
    .pt-sbar-x { font-size: .72rem; font-weight: 800; color: rgb(251 191 36); margin-right: auto; font-variant-numeric: tabular-nums; }
    .pt-gbtn { font-size: .72rem; font-weight: 800; padding: .3rem .65rem; border-radius: .6rem; background: rgb(var(--a600)); color: #fff; }
    .pt-pulse { animation: pt-pulse .55s ease-out; }
    @keyframes pt-pulse { 0% { transform: scale(1); box-shadow: 0 0 0 0 rgb(52 211 153 / .7); } 40% { transform: scale(1.25); } 100% { transform: scale(1); box-shadow: 0 0 0 14px rgb(52 211 153 / 0); } }
    .pt-flash { position: fixed; left: 50%; top: calc(env(safe-area-inset-top, 0px) + 4.6rem); transform: translateX(-50%); z-index: 90; padding: .5rem 1rem; border-radius: 9999px; font-size: .85rem; font-weight: 800; color: #052e16; background: #34d399; box-shadow: 0 8px 24px rgb(0 0 0 / .4); pointer-events: none; animation: pt-flash 1.9s ease-out forwards; white-space: nowrap; }
    .pt-flash.same { background: rgb(var(--z700)); color: #fff; }
    @keyframes pt-flash { 0% { opacity: 0; transform: translate(-50%, -10px) scale(.9); } 12% { opacity: 1; transform: translate(-50%, 0) scale(1.05); } 20% { transform: translate(-50%, 0) scale(1); } 80% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -6px); } }
    #pt-prbanner { position: fixed; left: 50%; top: 32%; transform: translate(-50%, -50%); z-index: 92; display: flex; flex-direction: column; align-items: center; gap: .15rem; padding: 1.1rem 1.8rem; border-radius: 1.4rem; background: linear-gradient(160deg, #422006, #18181b); border: 1px solid #f59e0b; box-shadow: 0 0 40px rgb(245 158 11 / .55); pointer-events: none; animation: pt-prb 2.3s ease-out forwards; text-align: center; }
    .pt-prmedal { font-size: 3rem; line-height: 1; animation: pt-medalin .6s cubic-bezier(.2,1.5,.4,1) both; }
    .pt-prt { font-size: .7rem; font-weight: 900; letter-spacing: .22em; color: #fbbf24; }
    .pt-prn { font-size: 1.05rem; font-weight: 900; color: #fff; max-width: 14rem; }
    .pt-prv { font-size: .85rem; font-weight: 700; color: #fde68a; }
    @keyframes pt-prb { 0% { opacity: 0; transform: translate(-50%, -40%) scale(.7); } 12% { opacity: 1; transform: translate(-50%, -50%) scale(1.06); } 20% { transform: translate(-50%, -50%) scale(1); } 80% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -56%) scale(1); } }
    /* 3.32.0 Guided mode tidied (the owner: "make this look better"): the top stays put, Last time and Best ever share one card, the
       sets and Set − / + share one row, weight and reps sit in one card with the 2.5 / 5 / 7.5 / 10 steps on the Weight line, the − / +
       buttons are as tall as the boxes, and every icon is a line icon. Sizes and colours, not bold, carry the order (looks with a thin
       font have one weight). */
    /* 3.32.1: the overlay is a column: the scrolling part (.pt-g-in, with the top stuck to it) and the bottom bar (.pt-g-nav) under
       it. Nothing inside is position: fixed, so it cannot drift on its own (iOS 26), and module 152 places the whole overlay over the
       part of the screen you can see when an iPhone gets that wrong. */
    #pt-guided { position: fixed; inset: 0; z-index: 35; display: flex; flex-direction: column; overflow: hidden; background: rgb(var(--z950)); }
    .pt-g-in { flex: 1 1 auto; min-height: 0; width: 100%; max-width: 32rem; margin: 0 auto; display: flex; flex-direction: column; padding: 0 1rem .75rem;
      overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
    .pt-g-in > .pt-g-body { flex: 1 0 auto; }
    body.pt-guided-on { overflow: hidden; }   /* the workout behind does not scroll with your finger */
    .pt-gi { width: 1.15em; height: 1.15em; flex: none; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    .pt-g-head { position: sticky; top: 0; z-index: 3; margin: 0 -1rem; padding: calc(env(safe-area-inset-top, 0px) + .55rem) 1rem .6rem; background: rgb(var(--z950)); }
    .pt-g-top { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr) 2.5rem; align-items: center; gap: .5rem; }
    .pt-g-x { width: 2.5rem; height: 2.5rem; display: grid; place-items: center; border-radius: 999px; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); }
    .pt-g-x .pt-gi { width: 1.1rem; height: 1.1rem; }
    .pt-g-n { font-size: .8rem; font-weight: 700; color: rgb(var(--z300)); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pt-g-n.pt-g-pct { text-align: right; color: rgb(var(--z400)); font-variant-numeric: tabular-nums; }
    .pt-g-bar { height: .3rem; border-radius: 9999px; background: rgb(var(--z800)); overflow: hidden; margin-top: .6rem; }
    .pt-g-bar span { display: block; height: 100%; background: rgb(var(--a500)); transition: width .3s; }
    .pt-g-body { flex: 1; display: flex; flex-direction: column; gap: .75rem; padding-top: .4rem; }
    .pt-g-title { font-size: 1.55rem; font-weight: 800; color: rgb(var(--z50)); line-height: 1.12; overflow-wrap: anywhere; }
    .pt-g-title + .pt-g-sub { margin-top: -.4rem; }
    .pt-g-sub { font-size: .82rem; color: rgb(var(--z400)); font-weight: 600; }
    .pt-g-info { display: flex; flex-direction: column; gap: .6rem; padding: .7rem .8rem; border-radius: 1rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); }
    .pt-g-last { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; font-size: .82rem; }
    .pt-g-last span { flex: none; color: rgb(var(--z400)); font-weight: 600; }
    .pt-g-last b { min-width: 0; text-align: right; color: rgb(var(--z100)); font-weight: 700; font-variant-numeric: tabular-nums; }
    .pt-g-setrow { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; }
    .pt-g-chips { display: flex; flex-wrap: wrap; gap: .4rem; flex: 1 1 auto; }
    .pt-g-chip { height: 2.25rem; padding: 0 .75rem; border-radius: .7rem; font-size: .8rem; font-weight: 700; background: rgb(var(--z900)); color: rgb(var(--z400)); border: 1px solid rgb(var(--z800)); }
    .pt-g-chip.done { color: rgb(52 211 153); border-color: rgb(52 211 153 / .35); background: rgb(52 211 153 / .08); }
    .pt-g-chip.cur { color: rgb(var(--z50)); border-color: rgb(var(--a500)); background: rgb(var(--a500) / .12); }
    .pt-g-chip.extra { border-style: dashed; }
    button.pt-g-chip { cursor: pointer; font-variant-numeric: tabular-nums; }
    .pt-g-chip.edit { color: rgb(var(--z50)); border-color: rgb(var(--a500)); background: rgb(var(--a500) / .18); }
    .pt-g-editx { display: block; margin: .55rem auto 0; padding: .45rem 1rem; font-size: .82rem; font-weight: 700; color: rgb(var(--z400)); border-radius: .7rem; }
    .pt-g-ghost { margin-top: .75rem; }
    .pt-g-setctl { display: flex; margin-left: auto; border-radius: .7rem; border: 1px solid rgb(var(--z800)); background: rgb(var(--z900)); overflow: hidden; }
    .pt-g-setctl button { display: inline-flex; align-items: center; gap: .3rem; height: 2.25rem; padding: 0 .7rem; font-size: .8rem; font-weight: 700; color: rgb(var(--z300)); }
    .pt-g-setctl button + button { border-left: 1px solid rgb(var(--z800)); }
    .pt-g-setctl .pt-gi { width: 1rem; height: 1rem; }
    .pt-g-ghost { padding: .4rem .85rem; border-radius: .7rem; font-size: .78rem; font-weight: 800; background: rgb(var(--z900)); color: rgb(var(--z300)); border: 1px solid rgb(var(--z800)); margin-top: .75rem; }
    .pt-g-flds { display: grid; grid-template-columns: 1fr; gap: .8rem; padding: .8rem; border-radius: 1.25rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); }
    .pt-g-fld { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .5rem; }
    .pt-g-fld > span { min-width: 0; font-size: .8rem; font-weight: 600; color: rgb(var(--z400)); }
    .pt-g-fld > div:last-child { grid-column: 1 / -1; display: flex; align-items: stretch; gap: .5rem; height: 3.75rem; }
    .pt-g-fld > .pt-g-steps { display: flex; gap: 2px; padding: 2px; border-radius: .7rem; background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); }
    .pt-g-fld .pt-g-step { min-width: 2.4rem; height: 1.85rem; padding: 0 .4rem; border-radius: .55rem; font-size: .78rem; font-weight: 700; background: transparent; color: rgb(var(--z400)); border: 0; font-variant-numeric: tabular-nums; }
    .pt-g-fld .pt-g-step.on { color: rgb(var(--z50)); background: rgb(var(--a500) / .2); box-shadow: inset 0 0 0 1px rgb(var(--a500) / .75); }
    .pt-gb-fld > .pt-g-steps { display: flex; gap: 2px; padding: 2px; margin-bottom: .45rem; border-radius: .6rem; background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); }
    .pt-gb-fld .pt-g-step { min-width: 0; flex: 1 1 0; height: 1.6rem; padding: 0 .1rem; border-radius: .45rem; font-size: .7rem; font-weight: 700; background: transparent; color: rgb(var(--z400)); border: 0; font-variant-numeric: tabular-nums; }
    .pt-gb-fld .pt-g-step.on { color: rgb(var(--z50)); background: rgb(var(--a500) / .2); box-shadow: inset 0 0 0 1px rgb(var(--a500) / .75); }
    .pt-gb-f:has(.pt-g-steps) { align-items: end; }   /* the weight's − / + stay level with the reps' (the step row sits above weight only) */
    .pt-g-fld input { flex: 1 1 0; width: 0; min-width: 0; height: 100%; text-align: center; font-size: 2.3rem; font-weight: 800; color: rgb(var(--z50)); background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); border-radius: .95rem; padding: 0 .5rem; font-variant-numeric: tabular-nums; }
    .pt-g-st { flex: none; width: 4rem; height: 100%; display: grid; place-items: center; border-radius: .95rem; background: rgb(var(--z800)); color: rgb(var(--z50)); }
    .pt-g-st .pt-gi { width: 1.45rem; height: 1.45rem; stroke-width: 2.4; }
    .pt-g-fld input::placeholder, .pt-gb-fld input::placeholder { color: rgb(var(--z500)); opacity: 1; }
    .pt-g-log { width: 100%; min-height: 3.5rem; display: inline-flex; align-items: center; justify-content: center; gap: .45rem; padding: .85rem; border-radius: 1.1rem; background: rgb(var(--a600)); color: #fff; font-size: 1.1rem; font-weight: 800; }
    .pt-gb-p { display: flex; flex-direction: column; gap: .3rem; padding: .7rem .75rem .8rem; border-radius: 1rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); border-left: 3px solid rgb(147 51 234); }
    .pt-gb-h, .pt-gb-o { display: flex; align-items: center; gap: .5rem; }
    .pt-gb-l { flex: none; font-size: .68rem; font-weight: 900; letter-spacing: .04em; padding: .18rem .45rem; border-radius: .45rem; background: rgb(147 51 234); color: #fff; }
    .pt-gb-n { flex: 1 1 auto; min-width: 0; font-size: 1.05rem; font-weight: 900; line-height: 1.2; color: rgb(var(--z50)); overflow-wrap: anywhere; }
    .pt-gb-sw { flex: none; width: 2.2rem; height: 2.2rem; border-radius: .6rem; background: rgb(var(--z800)); font-size: .9rem; }
    .pt-gb-sub { font-size: .74rem; font-weight: 600; color: rgb(var(--z400)); }
    .pt-gb-last { font-size: .74rem; font-weight: 700; color: rgb(var(--a400)); }
    .pt-gb-f { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; margin-top: .2rem; }
    .pt-gb-fld > span { display: block; font-size: .62rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: rgb(var(--z500)); margin-bottom: .25rem; }
    .pt-gb-fld > div { display: flex; align-items: center; gap: .3rem; }
    .pt-gb-fld input { flex: 1 1 0; width: 0; min-width: 0; text-align: center; font-size: 1.45rem; font-weight: 900; color: rgb(var(--z50)); background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); border-radius: .8rem; padding: .35rem .1rem; font-variant-numeric: tabular-nums; }
    .pt-gb-st { flex: none; width: 2.5rem; height: 2.9rem; border-radius: .8rem; background: rgb(var(--z800)); color: rgb(var(--z50)); font-size: 1.4rem; font-weight: 800; }
    .pt-gb-o { padding: .45rem .7rem; border-radius: .8rem; background: rgb(var(--z900)); border: 1px dashed rgb(var(--z800)); opacity: .75; }
    .pt-gb-o .pt-gb-n { font-size: .85rem; font-weight: 800; }
    .pt-gb-o i { flex: none; font-style: normal; font-size: .68rem; font-weight: 700; color: rgb(var(--z400)); text-align: right; max-width: 9rem; }
    .pt-gb-in, .pt-g-in.pt-g-one { padding-bottom: calc(var(--gb-bottom, 0px) + .75rem); }   /* only grows while the rest timer card covers the bottom */
    .pt-g-side { white-space: nowrap; }
    .pt-g-foot { flex: none; position: relative; z-index: 1; width: 100%; max-width: 32rem; margin: 0 auto; display: flex; flex-direction: column; gap: .5rem;
      padding: .55rem 1rem calc(.6rem + env(safe-area-inset-bottom, 0px)); background: rgb(var(--z950)); border-top: 1px solid rgb(var(--z900)); }
    .pt-g-act { display: flex; gap: .5rem; }
    .pt-g-act .pt-g-log { flex: 1 1 auto; }
    .pt-g-act .pt-g-editx { flex: none; margin: 0; padding: 0 1.1rem; border-radius: 1.1rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); font-size: .9rem; font-weight: 700; }
    .pt-g-nav { display: flex; gap: .5rem; }
    .pt-g-nav button { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: .35rem; height: 3rem; border-radius: .9rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); font-size: .85rem; font-weight: 700; }
    .pt-g-nav .pt-gi { width: 1.1rem; height: 1.1rem; }
    .pt-g-log .pt-gi { width: 1.3rem; height: 1.3rem; stroke-width: 2.6; }
    .pt-gb-sw { display: grid; place-items: center; color: rgb(var(--z200)); }
    .pt-gb-sw .pt-gi { width: 1.05rem; height: 1.05rem; }
    .pt-gb-st { display: grid; place-items: center; }
    .pt-gb-st .pt-gi { width: 1.2rem; height: 1.2rem; stroke-width: 2.4; }
    .pt-g-nav button:disabled { opacity: .35; }
    body.pt-guided-on #floating-rest-timer { bottom: calc(var(--pt-g-foot, 8rem) + .35rem) !important; }   /* right above Log and the bottom bar, the iPhone's home bar included */
    /* a short screen (a small iPhone, or Safari with its bars): a little tighter so more fits without scrolling */
    @media (max-height: 720px) {
      .pt-g-title { font-size: 1.3rem; }
      .pt-g-body { gap: .6rem; }
      .pt-g-info { padding: .55rem .7rem; gap: .45rem; }
      .pt-g-flds { padding: .65rem; gap: .6rem; }
      .pt-g-fld > div:last-child { height: 3.3rem; }
      .pt-g-fld input { font-size: 2rem; }
      .pt-g-log { min-height: 3.1rem; padding: .6rem; }
      .pt-g-nav button { height: 2.6rem; }
    }
    body.pt-guided-on #finish-bar { display: none !important; }
    @media (prefers-reduced-motion: reduce) { .pt-pulse, .pt-flash, #pt-prbanner, .pt-prmedal { animation: none !important; } }
  `;
  document.head.appendChild(css);
  setTimeout(() => { try { patchSound(); patchRest(A()); } catch (e) { } }, 1200);
})();
  