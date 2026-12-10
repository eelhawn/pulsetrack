/* =====================================================================
 * PulseTrack 3.30.0: your best sets, while you work out.
 *  The owner: "when im working out guided mode and normal mode can u add whats my best set over ever done or like top 3 idk wtv works
 *  make it look nice".
 *   - Your top 3: the best set of each workout you did of this exercise, strongest first. "Best" is the same as for PRs: the estimated
 *     1-rep max (005 e1rm, with your body weight for bodyweight lifts, 007 setE1rm), warm-up sets left out. Sets you ticked today (not
 *     finished yet) count too and say "today"; if today beats them all it says "New best".
 *   - Workout card: a short row under the exercise: Best 🥇 150×8 🥈 145×10 🥉 140×10 (the date is in its label).
 *   - Guided mode: a "Best ever" box with the three and their dates (045 calls PT.bestHtml); on the superset screen just your top one.
 *  Nothing shows for an exercise you have never logged, or one logged in minutes or distance.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const esc = s => PT.esc(s), MEDAL = ["🥇", "🥈", "🥉"];

  // the best set of each workout of this exercise, then today's ticked sets, strongest first
  function bestSets(a, ex, n) {
    if (!a || !ex) return [];
    const name = typeof ex === "string" ? ex : ex.name, out = [], wOf = st => parseFloat(st && st.w) || 0;
    const better = (v, st, b) => !b || v > b.v || (v === b.v && wOf(st) > wOf(b.st));
    (a.sessions || []).forEach(s => {
      let b = null;
      (s.ex || []).forEach(e => {
        if (!e || !(e.name === name || (PT.sameEx && PT.sameEx(e.name, name)))) return;
        (e.sets || []).forEach(st => { if (!st || st.t === "W") return; const v = a.setE1rm(e.name, st, s.date); if (v > 0 && better(v, st, b)) b = { v, st, date: s.date, ts: s.ts || 0 }; });
      });
      if (b) out.push(b);
    });
    if (typeof ex !== "string" && a.activeProgram && a.activeDay) {
      let b = null;
      for (let i = 0; i < Math.max(ex.sets || 0, 30); i++) {
        const e = a.logs[a.getLogKey(a.activeProgram.id, a.activeDay.dayNumber, ex.id, i)];
        if (!e) { if (i >= (ex.sets || 0)) break; continue; }
        if (!e.completed || e.tag === "W") continue;
        const st = a.entryToSet(ex, e), v = a.setE1rm(name, st, PT.ds());
        if (v > 0 && better(v, st, b)) b = { v, st, date: PT.ds(), ts: Date.now(), today: true };
      }
      if (b) out.push(b);
    }
    out.sort((x, y) => y.v - x.v || wOf(y.st) - wOf(x.st) || y.ts - x.ts);
    return out.slice(0, n || 3);
  }
  const setTxt = (a, name, st) => { try { return String(a.setText(name, st)); } catch (e) { return wOfTxt(st); } };
  const wOfTxt = st => (st.w || 0) + " × " + (st.r || 0);
  const dayTxt = (b) => {
    if (b.today) return "today";
    const d = new Date(String(b.date) + "T12:00:00"); if (isNaN(d)) return "";
    const o = { month: "short", day: "numeric" }; if (d.getFullYear() !== new Date().getFullYear()) o.year = "2-digit";
    return d.toLocaleDateString(undefined, o);
  };
  const isNew = list => list.length > 1 && list[0].today;

  // mode: "card" (workout card row), "guided" (Guided mode box), "mini" (superset screen, top one only)
  function bestHtml(a, ex, mode) {
    a = a || window.app;
    try {
      if (!a || !ex || ex.type === "tabata" || (a.exKind && a.exKind(ex).cardio)) return "";
      const list = bestSets(a, ex, 3); if (!list.length) return "";
      const name = ex.name, nw = isNew(list);
      if (mode === "mini") {
        const b = list[0];
        return `<p class="pt-gb-best${b.today ? " today" : ""}" aria-label="Your best set: ${esc(setTxt(a, name, b.st))}, ${esc(dayTxt(b))}">🥇 ${nw ? "New best" : "Best"} ${esc(setTxt(a, name, b.st).replace(/ × /g, "×"))}</p>`;
      }
      if (mode === "guided") {
        return `<div class="pt-gbest${nw ? " new" : ""}" aria-label="Your best sets ever"><p class="pt-gbest-h">${nw ? "🎉 New best today" : "Best ever"}</p><div class="pt-gbest-row">${list.map((b, i) =>
          `<div class="pt-gbest-c g${i + 1}${b.today ? " today" : ""}"><span class="m" aria-hidden="true">${MEDAL[i]}</span><b>${esc(setTxt(a, name, b.st).replace(/ × /g, "×"))}</b><i>${esc(dayTxt(b))}</i></div>`).join("")}</div></div>`;
      }
      return `<div class="pt-best" aria-label="Your best sets"><span class="pt-best-l${nw ? " new" : ""}">${nw ? "New best" : "Best"}</span>${list.map((b, i) =>
        `<span class="pt-best-s g${i + 1}${b.today ? " today" : ""}" title="${esc(dayTxt(b))}" aria-label="Number ${i + 1}: ${esc(setTxt(a, name, b.st))}, ${esc(dayTxt(b))}"><span class="m" aria-hidden="true">${MEDAL[i]}</span>${esc(setTxt(a, name, b.st).replace(/ × /g, "×"))}${b.today ? `<small>today</small>` : ""}</span>`).join("")}</div>`;
    } catch (e) { console.error("PulseTrack best sets", e); return ""; }
  }
  PT.bestSets = bestSets; PT.bestHtml = bestHtml;

  // ---- on the workout cards (under the setup row, or under the name and sets line)
  function decorate(a) {
    const list = (a.dom && a.dom.exercisesList) || document.getElementById("exercises-list-container"); if (!list || !a.activeDay) return;
    list.querySelectorAll("[data-ex-card]").forEach(card => {
      const i = parseInt(card.dataset.exCard, 10), ex = (a.activeDay.exercises || [])[i];
      const old = card.querySelector(":scope > .pt-best, .pt-best"); if (old) old.remove();
      if (!ex) return;
      const html = bestHtml(a, ex, "card"); if (!html) return;
      const tmp = document.createElement("div"); tmp.innerHTML = html; const row = tmp.firstElementChild;
      const head = [...card.children].find(el => !el.classList.contains("pt-fold-bar"));   // a finished card can have its fold bar on top (075)
      const after = card.querySelector(".pt-setup-row") || card.querySelector(".pt-note-line") || head;
      if (after) after.insertAdjacentElement("afterend", row); else card.prepend(row);
    });
  }
  const oRW = proto.renderWorkoutView;
  proto.renderWorkoutView = function () {
    const r = oRW.apply(this, arguments);
    try { decorate(this); } catch (e) { console.error("PulseTrack best sets", e); }
    return r;
  };

  const css = document.createElement("style"); css.id = "pt-v3300-css";
  css.textContent = `
    .pt-best { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem; margin: .1rem 0 .5rem; }
    .pt-best-l { font-size: .7rem; font-weight: 800; color: rgb(var(--z500)); margin-right: .1rem; }
    .pt-best-l.new { color: rgb(52 211 153); }
    .pt-best-s { display: inline-flex; align-items: center; gap: .22rem; padding: .16rem .5rem .16rem .32rem; border-radius: 999px; font-size: .72rem; font-weight: 800;
      font-variant-numeric: tabular-nums; white-space: nowrap; color: rgb(var(--z300)); background: rgb(var(--z800) / .55); border: 1px solid rgb(var(--z700) / .55); }
    .pt-best-s .m { font-size: .8rem; line-height: 1; }
    .pt-gbest-c .m { line-height: 1; }
    .pt-best-s.g1 { color: rgb(251 191 36); background: rgb(251 191 36 / .1); border-color: rgb(251 191 36 / .35); }
    .pt-best-s.today { color: rgb(52 211 153); background: rgb(52 211 153 / .1); border-color: rgb(52 211 153 / .45); }
    .pt-best-s small { font-size: .6rem; font-weight: 700; opacity: .8; margin-left: .1rem; }
    /* 3.32.0: in Guided mode the box sits in one card with Last time (045 .pt-g-info): medal, set and date in a smaller cell */
    .pt-gbest { margin: 0; }
    .pt-g-info .pt-g-last + .pt-gbest { padding-top: .6rem; border-top: 1px solid rgb(var(--z800)); }
    .pt-gbest-h { font-size: .82rem; font-weight: 600; color: rgb(var(--z400)); margin-bottom: .45rem; }
    .pt-gbest.new .pt-gbest-h { color: rgb(52 211 153); }
    .pt-gbest-row { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .4rem; }
    .pt-gbest-c { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: .35rem; row-gap: .05rem; padding: .45rem .5rem; border-radius: .75rem; text-align: left;
      background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); min-width: 0; }
    .pt-gbest-c .m { grid-row: 1 / span 2; font-size: 1.05rem; }
    .pt-gbest-c b { font-size: .88rem; font-weight: 800; line-height: 1.15; color: rgb(var(--z100)); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pt-gbest-c i { font-style: normal; font-size: .68rem; font-weight: 600; color: rgb(var(--z400)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pt-gbest-c.g1 { border-color: rgb(251 191 36 / .4); background: rgb(251 191 36 / .07); }
    .pt-gbest-c.g1 b { color: rgb(251 191 36); }
    .pt-gbest-c.today { border-color: rgb(52 211 153 / .5); background: rgb(52 211 153 / .08); }
    .pt-gbest-c.today b, .pt-gbest-c.today i { color: rgb(52 211 153); }
    .pt-gb-best { font-size: .72rem; font-weight: 800; color: rgb(251 191 36); margin-top: .15rem; font-variant-numeric: tabular-nums; }
    .pt-gb-best.today { color: rgb(52 211 153); }
    /* light mode: the darker golds and greens the app uses there (2.108.0 contrast), 7:1 on white */
    html[data-mode="light"] .pt-best-s.g1, html[data-mode="light"] .pt-gbest-c.g1 b, html[data-mode="light"] .pt-gb-best { color: #92400e; }
    html[data-mode="light"] .pt-best-s.g1, html[data-mode="light"] .pt-gbest-c.g1 { background: rgb(180 83 9 / .08); border-color: rgb(180 83 9 / .35); }
    html[data-mode="light"] .pt-best-s.today, html[data-mode="light"] .pt-gbest-c.today b, html[data-mode="light"] .pt-gbest-c.today i, html[data-mode="light"] .pt-gb-best.today,
    html[data-mode="light"] .pt-best-l.new, html[data-mode="light"] .pt-gbest.new .pt-gbest-h { color: #065f46; }
    html[data-mode="light"] .pt-best-s.today, html[data-mode="light"] .pt-gbest-c.today { background: rgb(4 120 87 / .08); border-color: rgb(4 120 87 / .4); }`;
  document.head.appendChild(css);
})();
