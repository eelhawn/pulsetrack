/* =====================================================================
 * PulseTrack 3.46.0: calmer rest timer, finish summary and fresh install.
 * (From a fresh-eyes review of the whole app.)
 *  - Rest timer: one slim strip, called "Rest"; only on the workout screen (and Guided); the workout leaves room under
 *    the last set while it runs, so it never covers the next set.
 *  - Finish summary: says "Saved" (no trophy); one comparison (the old "lifts up" box is hidden); Do again, Stretch and
 *    Guided mobility sit under a "More" line; Done stays at the bottom of the card.
 *  - Progress: Deload and Plateau cards wait until there are 3 saved workouts.
 *  - Bigger tap areas for swap, delete, move, -15 / +15 and the exercise ⋯ button; Gym mode units no longer wrap.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const $ = id => document.getElementById(id);
  const A = () => window.app;
  const proto = ApplicationUI.prototype;

  /* which screen is showing, as a body attribute (CSS hooks) */
  const oShow = proto.showView;
  proto.showView = function (name) {
    const r = oShow.apply(this, arguments);
    try { document.body.dataset.ptView = String(name || ""); fresh(this); } catch (e) { }
    return r;
  };
  function fresh(a) { document.body.classList.toggle("pt-fresh", !((a || A() || {}).sessions || []).length || (((a || A()).sessions || []).length < 3)); }

  /* rest timer: tell the workout when it is on screen so the last set can scroll clear of it */
  function watchRest() {
    const t = $("floating-rest-timer"); if (!t || typeof MutationObserver === "undefined") return;
    const sync = () => {
      const on = !t.classList.contains("opacity-0") && !t.classList.contains("translate-y-32");
      document.body.classList.toggle("pt-rest-on", on);
      const h = t.querySelector("h4"); if (h && h.textContent !== "Rest") h.textContent = "Rest";
    };
    new MutationObserver(sync).observe(t, { attributes: true, attributeFilter: ["class"] }); sync();
  }

  /* finish summary */
  function tidySummary() {
    const m = $("modal-workout-summary"); if (!m || m.classList.contains("hidden")) return;
    const h = m.querySelector("h3"); if (h && h.textContent.trim() === "Workout Complete!") h.textContent = "Saved";
    const card = m.querySelector(".max-w-sm"); const trophy = card && card.firstElementChild;
    if (trophy && /🏆/.test(trophy.textContent) && !trophy.classList.contains("hidden")) trophy.classList.add("hidden");
    const ids = ["pt-summary-again", "pt-summary-stretch", "pt-summary-mob"];
    const extra = ids.map($).filter(Boolean); if (!extra.length || !card) return;
    let d = $("pt-sum-more");
    if (!d) {
      d = document.createElement("details"); d.id = "pt-sum-more"; d.innerHTML = "<summary>More</summary><div></div>";
      const done = $("btn-close-summary"); const row = done && done.parentElement; if (!row) return;
      row.insertAdjacentElement("beforebegin", d);
    }
    const box = d.querySelector("div");
    extra.forEach(b => { if (b.parentElement !== box) box.appendChild(b); });
  }
  const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(() => { try { tidySummary(); } catch (e) { } }) : null;
  function watchSummary() { const m = $("modal-workout-summary"); if (m && mo) mo.observe(m, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true }); }

  const start = () => { try { watchRest(); watchSummary(); fresh(A()); document.body.dataset.ptView = document.body.dataset.ptView || "home"; } catch (e) { } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  const css = document.createElement("style"); css.id = "pt-v3460-css";
  css.textContent = `
    /* rest timer: slim strip, only where it is useful */
    body #floating-rest-timer { padding: .3rem .55rem !important; border-radius: .9rem !important; }
    body #floating-rest-timer .w-11 { width: 2.7rem !important; height: 2.7rem !important; }
    body #floating-rest-timer #rest-timer-display { font-size: .62rem !important; letter-spacing: -.02em; }
    body #floating-rest-timer #rest-timer-subtext { display: none; }
    body #floating-rest-timer h4 { font-size: .8rem; }
    body #floating-rest-timer #btn-timer-sub15, body #floating-rest-timer #btn-timer-add15 { min-width: 2.5rem; min-height: 2.4rem; }
    body #floating-rest-timer #btn-timer-toggle, body #floating-rest-timer #btn-timer-dismiss { min-width: 2.4rem; min-height: 2.4rem; }
    body:not([data-pt-view="workout"]):not(.pt-guided-on) #floating-rest-timer { display: none !important; }
    body.pt-rest-on[data-pt-view="workout"] #view-workout { padding-bottom: 4.2rem; }
    /* finish summary */
    #modal-workout-summary #pt-summary-vs { display: none !important; }
    #pt-sum-more { text-align: left; }
    #pt-sum-more > summary { cursor: pointer; list-style: none; text-align: center; font-size: .75rem; font-weight: 700; color: rgb(var(--z400)); padding: .4rem 0; }
    #pt-sum-more > summary::-webkit-details-marker { display: none; }
    #pt-sum-more > div { display: grid; gap: .5rem; margin-top: .4rem; }
    #modal-workout-summary .max-w-sm > .flex.gap-2:last-child { position: sticky; bottom: -1.5rem; background: rgb(var(--z900, 24 24 27)); padding-top: .5rem; }
    /* nothing to check yet on a fresh install */
    body.pt-fresh #view-progress #pt-plateau-card, body.pt-fresh #view-progress details.pt-pcfold, body.pt-fresh #view-progress div:has(> .pt-dl-head), body.pt-fresh #view-progress .pt-dl-head { display: none !important; }
    /* tap areas */
    #view-workout .btn-mv, #view-workout .btn-cues, #view-workout .btn-rest-ex, #view-workout .btn-note-ex, #view-workout .pt-drop, #view-workout .btn-cycle-tag, #view-workout .btn-rest-edit, #view-workout .btn-ex-info { position: relative; }
    #view-workout .btn-mv::after, #view-workout .btn-cues::after, #view-workout .btn-rest-ex::after, #view-workout .btn-note-ex::after, #view-workout .pt-drop::after, #view-workout .btn-cycle-tag::after, #view-workout .btn-rest-edit::after { content: ""; position: absolute; inset: -.5rem -.35rem; }
    #view-workout .btn-mv-up::after { inset: -.5rem -.35rem -.1rem; } #view-workout .btn-mv-down::after { inset: -.1rem -.35rem -.5rem; }
    /* Gym mode: units stay on one line */
    body.pt-gym #view-workout .set-row span { white-space: nowrap; }
    body.pt-gym #view-workout .set-row .input-set-field { min-width: 0; }
    body.pt-gym #view-workout .set-row .input-set-field + span, body.pt-gym #view-workout .set-row .text-xs { font-size: .7rem; }
  `;
  document.head.appendChild(css);
})();
