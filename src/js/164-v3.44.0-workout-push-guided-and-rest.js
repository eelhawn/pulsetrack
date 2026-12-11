/* =====================================================================
 * PulseTrack 3.44.0: things that push you during a workout.
 *   Guided mode:
 *   - "Beat it" line under the weight and reps: how many reps at this weight beat your best set ever. It turns gold when the numbers on screen already do.
 *   - Last set of an exercise: a gold "Last set. Leave nothing." line sits above the Log button, which glows and buzzes harder.
 *   - Pace line under the progress bar: ahead of or behind your last time on this day (sets by now, against how fast that workout went).
 *   Rest timer:
 *   - "PR: 14+ reps at 45" under the countdown, for the set you are about to do (Guided or the normal view).
 *   - The last three seconds buzz 3-2-1, and the end buzzes longer (follows the vibration setting).
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof PT === "undefined") return;
  const A = () => window.app, $ = id => document.getElementById(id), esc = s => PT.esc(s);

  /* ------------------------------------------------------------------ what beats your best */
  const num = v => { const n = parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) ? n : 0; };
  function e1(a, ex, w, r) { try { return a.setE1rm(ex.name, a.entryToSet(ex, { weight: w, reps: r, completed: true }), PT.ds()) || 0; } catch (e) { return 0; } }
  function topSet(a, ex) { try { const l = PT.bestSets(a, ex, 3); return l && l[0] ? l[0] : null; } catch (e) { return null; } }
  function setWR(st) { return [num(st && (st.w != null ? st.w : st.weight)), num(st && (st.r != null ? st.r : st.reps))]; }
  /** fewest reps at weight w that make a better set than the best one (0 when there is no history or it can't be reached) */
  function repsToBeat(a, ex, w) {
    const top = topSet(a, ex); if (!top || !(w > 0) || !(top.v > 0)) return null;
    for (let r = 1; r <= 60; r++) if (e1(a, ex, w, r) > top.v) return { reps: r, top };
    return null;
  }
  const exByName = n => { const a = A(); return a && a.activeDay ? (a.activeDay.exercises || []).find(e => e.name === n) : null; };
  PT.push = { repsToBeat };
  setTimeout(() => { PT.push.pace = paceLine; }, 0);

  /* ------------------------------------------------------------------ Guided mode */
  function beatLine() {
    const o = $("pt-guided"), a = A(); if (!o || !a || !a.activeDay) return;
    const flds = o.querySelector(".pt-g-flds"), tt = o.querySelector(".pt-g-title"), old = $("pt-g-beat");
    if (!flds || !tt || !$("pt-g-w") || !$("pt-g-r")) { if (old) old.remove(); return; }
    const ex = exByName(tt.textContent.trim()); if (!ex) { if (old) old.remove(); return; }
    const w = num($("pt-g-w").value), r = num($("pt-g-r").value), hit = repsToBeat(a, ex, w);
    let el = old; if (!el) { el = document.createElement("p"); el.id = "pt-g-beat"; flds.insertAdjacentElement("afterend", el); }
    if (!hit) { el.className = "pt-g-beat hide"; el.textContent = ""; return; }
    const [bw, br] = setWR(hit.top.st), u = a.unit ? a.unit() : "";
    const won = r >= hit.reps;
    el.className = "pt-g-beat" + (won ? " won" : "");
    el.textContent = won ? `New best: ${w}×${r} beats ${bw}×${br}` : `${hit.reps} rep${hit.reps === 1 ? "" : "s"} at ${w}${u ? " " + u : ""} beats your best (${bw}×${br})`;
  }
  function lastSet() {
    const o = $("pt-guided"), b = $("pt-g-log"); if (!o || !b || b.dataset.pushed) return;
    const sub = o.querySelector(".pt-g-sub"), m = sub && /Set (\d+) of (\d+)/.exec(sub.textContent);
    if (!m || m[1] !== m[2] || +m[2] < 2 || /Changing|extra/.test(sub.textContent)) return;
    b.dataset.pushed = "1"; b.classList.add("pt-g-lastset");
    if (!$("pt-g-lastline")) { const p = document.createElement("p"); p.id = "pt-g-lastline"; p.textContent = "Last set. Leave nothing."; b.insertAdjacentElement("beforebegin", p); }
  }
  /** the workout so far against the last time you did this day */
  function paceLine() {
    const o = $("pt-guided"), a = A(); if (!o || !a || !a.activeDay || !a.activeProgram || !a.sessionStartTime) return;
    const head = o.querySelector(".pt-g-head"), old = $("pt-g-pace"); if (!head) return;
    const prev = (a.sessions || []).filter(s => s && s.pid === a.activeProgram.id && s.day === a.activeDay.dayNumber && s.dur > 300 && s.sets > 0).sort((x, y) => (y.ts || 0) - (x.ts || 0))[0];
    const el0 = Math.floor((Date.now() - a.sessionStartTime) / 1000);
    let done = 0; (a.activeDay.exercises || []).forEach(ex => { for (let i = 0; i < (ex.sets || 0); i++) { const e = a.logs[a.getLogKey(a.activeProgram.id, a.activeDay.dayNumber, ex.id, i)]; if (e && e.completed && e.tag !== "W") done++; } });
    if (!prev || el0 < 300 || done < 1) { if (old) old.remove(); return; }
    const expect = prev.sets * Math.min(1, el0 / prev.dur), diff = Math.round(done - expect);
    const txt = diff >= 1 ? `Ahead of last time by ${diff} set${diff === 1 ? "" : "s"}` : diff <= -1 ? `Behind last time by ${-diff} set${diff === -1 ? "" : "s"}` : "On pace with last time";
    let el = old; if (!el) { el = document.createElement("p"); el.id = "pt-g-pace"; head.appendChild(el); }
    el.className = "pt-g-pace " + (diff >= 1 ? "up" : diff <= -1 ? "down" : "even"); el.textContent = txt;
  }
  let busy = false;
  function decorate() { if (busy) return; busy = true; try { beatLine(); lastSet(); paceLine(); } catch (e) { console.error("PulseTrack push", e); } busy = false; }
  function watch() {
    const o = $("pt-guided"); if (!o || o.dataset.pushWatch) return; o.dataset.pushWatch = "1";
    new MutationObserver(() => { if (!busy) decorate(); }).observe(o, { childList: true, subtree: false });
    ["input", "click", "change"].forEach(t => o.addEventListener(t, e => {
      if (t === "click" && e.target.closest && e.target.closest("#pt-g-log.pt-g-lastset") && A() && A().vibrate) A().vibrate([40, 70, 130]);
      setTimeout(beatLine, 0);
    }, true));
    decorate();
  }
  setInterval(() => { watch(); const o = $("pt-guided"); if (o && o.children.length) paceLine(); }, 20000);
  new MutationObserver(() => watch()).observe(document.body, { childList: true });
  watch();

  /* ------------------------------------------------------------------ rest timer: PR target and 3-2-1 buzz */
  /** the set you are about to do: Guided's current weight, otherwise the first set not ticked off */
  function nextTarget(a) {
    const g = $("pt-g-w"), tt = document.querySelector("#pt-guided .pt-g-title");
    if (g && tt) { const ex = exByName(tt.textContent.trim()); if (ex) return { ex, w: num(g.value) }; }
    if (!a.activeDay || !a.activeProgram) return null;
    for (const ex of a.activeDay.exercises || []) {
      let lastW = 0;
      for (let i = 0; i < (ex.sets || 0); i++) {
        const k = a.getLogKey(a.activeProgram.id, a.activeDay.dayNumber, ex.id, i), e = a.logs[k];
        if (e && e.completed) { lastW = num(e.weight) || lastW; continue; }
        const inp = document.querySelector(`input.input-set-field[data-key="${k}"][data-field="weight"]`);
        return { ex, w: num(inp && inp.value) || num(e && e.weight) || lastW };
      }
    }
    return null;
  }
  function restPr() {
    const a = A(), host = $("rest-timer-subtext"); if (!a || !host) return;
    let el = $("pt-rest-pr");
    if (!a.restTimer || !a.restTimer.running) { if (el) el.textContent = ""; return; }
    const t = nextTarget(a), hit = t && repsToBeat(a, t.ex, t.w);
    if (!el) { el = document.createElement("p"); el.id = "pt-rest-pr"; host.insertAdjacentElement("afterend", el); }
    el.textContent = hit ? `PR: ${hit.reps}+ rep${hit.reps === 1 ? "" : "s"} at ${t.w}` : "";
  }
  function hookRest() {
    const a = A(); if (!a || !a.restTimer) return false; const rt = a.restTimer; if (rt.__push) return true; rt.__push = true;
    const oTick = rt.tick, oFinish = rt.finish, oStart = rt.start;
    rt.tick = function () {
      const r = oTick.apply(this, arguments);
      try {
        const rem = this.remainingSeconds;
        if (this.running && !this.isPaused && rem >= 1 && rem <= 3 && this.__buzz !== rem) { this.__buzz = rem; a.vibrate(rem === 1 ? [90] : [40]); }
      } catch (e) { }
      return r;
    };
    rt.finish = function () { try { a.vibrate([120, 70, 120, 70, 260]); } catch (e) { } return oFinish.apply(this, arguments); };
    rt.start = function () { this.__buzz = null; const r = oStart.apply(this, arguments); setTimeout(restPr, 60); return r; };
    return true;
  }
  const iv = setInterval(() => { if (hookRest()) clearInterval(iv); }, 500);

  const css = document.createElement("style"); css.id = "pt-v3440-css";
  css.textContent = `
    .pt-g-beat { margin: .15rem 0 0; text-align: center; font-size: .8rem; font-weight: 800; color: rgb(var(--z300)); }
    .pt-g-beat.hide { display: none; }
    .pt-g-beat.won { color: #facc15; }
    .pt-g-pace { margin: .35rem 0 0; text-align: center; font-size: .72rem; font-weight: 800; letter-spacing: .02em; }
    .pt-g-pace.up { color: #34d399; } .pt-g-pace.down { color: #fb923c; } .pt-g-pace.even { color: rgb(var(--z400)); }
    #pt-g-lastline { margin: 0 0 .45rem; text-align: center; font-size: .78rem; font-weight: 800; letter-spacing: .03em; color: #facc15; }
    .pt-g-log.pt-g-lastset { box-shadow: 0 0 0 2px rgb(var(--a500) / .55), 0 0 22px rgb(var(--a500) / .35); }
    #pt-rest-pr { margin: .1rem 0 0; font-size: .7rem; font-weight: 800; color: #facc15; }
    #pt-rest-pr:empty { display: none; }`;
  document.head.appendChild(css);
})();
