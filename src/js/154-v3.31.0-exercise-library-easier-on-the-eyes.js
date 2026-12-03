/* =====================================================================
 * PulseTrack 3.31.0: the exercise library, easier on the eyes.
 *  The owner: "make tje exercise library better its so hard on the eyes". It was 300 identical boxes (648 exercises, so everything
 *  after the first 300 could only be found by searching), each with a bold name, "No sessions logged" and a dash.
 *  Now, like the Programs screen (057):
 *   - Muscle chips under the search: All, Logged, Chest, Back, Legs ... with how many each has (for what you typed). "Logged" is
 *     the old "Only show exercises with logged data" box (#lib-only-data stays, hidden, and follows the chip).
 *   - Your lifts first: the exercises you have logged, strongest first, with the estimated 1RM and your last top set. Six show,
 *     "Show all" opens the rest.
 *   - Then every exercise A to Z under letter headings, in one quiet list per letter: one line each, the name and, on the right, the
 *     muscle (or, once you pick a muscle, the equipment; or your estimated 1RM if you have logged it). Nothing is cut off any more.
 *   - Create your own exercise (010) moves next to the count.
 *  Tapping a row opens the exercise sheet as before (charts, notes, how to do it).
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype, $ = id => document.getElementById(id), esc = s => PT.esc(s);
  const CATS = ["Chest", "Back", "Legs", "Shoulders", "Biceps", "Triceps", "Traps", "Forearms", "Core", "Cardio", "Warm-Up & Mobility"];
  const SHORT = { "Warm-Up & Mobility": "Mobility" };
  const EQ = { barbell: "Barbell", ezbar: "EZ-bar", dumbbell: "Dumbbell", machine: "Machine", cable: "Cable", smith: "Smith", kettlebell: "Kettlebell", band: "Band", bodyweight: "Bodyweight" };
  const TOP = 6;
  let cat = "all", liftsOpen = false, shown = [];

  // every exercise the library lists (as 004 did): the built-in list, names only in a program, and names you have PRs for
  function entries(a) {
    const map = new Map(), hasData = n => !!(a.prs[n] || (a.lastPerf[n] || []).length);
    const sameAs = n => { const c = PT.exCanon ? PT.exCanon(n) : null; return c && c.name !== n ? c : null; };
    (typeof EXERCISE_DATABASE !== "undefined" ? EXERCISE_DATABASE : []).forEach(e => map.set(e.name, { name: e.name, category: e.category || "", aka: e.aka }));
    (a.data.programs || []).forEach(p => (p.days || []).forEach(d => (d.exercises || []).forEach(e => {
      if (!e || !e.name || map.has(e.name)) return;
      const al = sameAs(e.name);
      if (al && !hasData(e.name)) return;     // just another name for something already listed
      map.set(e.name, { name: e.name, category: al ? al.category : "Program", same: al ? al.name : "" });
    })));
    Object.keys(a.prs || {}).forEach(n => { if (!map.has(n)) { const al = sameAs(n); map.set(n, { name: n, category: al ? al.category : "Logged", same: al ? al.name : "" }); } });
    return [...map.values()];
  }
  const logged = (a, n) => !!(a.prs[n] || (a.lastPerf[n] || []).length);
  function lastTop(a, n) {
    const sets = (a.lastPerf[n] || []).filter(x => x && x.tag !== "W"), top = sets.slice().sort((x, y) => (parseFloat(y.weight) || 0) - (parseFloat(x.weight) || 0))[0];
    if (!top) return "";
    return top.min !== undefined ? PT.num(top.min, 1) + " min" : (top.weight || "BW") + "×" + (top.reps || 0);
  }
  const eqOf = n => { try { return EQ[PT.equipKey(n)] || ""; } catch (e) { return ""; } };
  const muscleOf = e => SHORT[e.category] || e.category || "";

  function setup(a) {
    const list = $("lib-list"); if (!list) return null;
    const sec = $("view-library"); if (sec) sec.classList.add("lbx");
    let top = $("lbx-top");
    if (!top) {
      top = document.createElement("div"); top.id = "lbx-top";
      top.innerHTML = `<div class="pgx-chips" id="lbx-chips" role="toolbar" aria-label="Show exercises for"></div><div class="lbx-count"><span id="lbx-n"></span></div>`;
      list.parentNode.insertBefore(top, list);
      const only = $("lib-only-data"), lab = only && only.closest("label"); if (lab) lab.classList.add("lbx-hide");
      top.addEventListener("click", ev => {
        const b = ev.target.closest("[data-libcat]"); if (!b) return;
        cat = b.dataset.libcat; liftsOpen = false; const o = $("lib-only-data"); if (o) o.checked = cat === "logged"; a.renderLibraryView();
        const box = $("lib-list"); if (box) { const y = box.getBoundingClientRect().top + window.scrollY - 140; if (window.scrollY > y) window.scrollTo(0, Math.max(0, y)); }
      });
      list.addEventListener("click", ev => {
        const more = ev.target.closest("[data-lbx-more]");
        if (more) { liftsOpen = !liftsOpen; a.renderLibraryView(); return; }
        const r = ev.target.closest("[data-lbx]"); if (!r) return;
        const n = shown[parseInt(r.dataset.lbx, 10)]; if (n) a.openExerciseSheet(n);
      });
    }
    const mk = $("lib-create"), cnt = top.querySelector(".lbx-count");
    if (mk && cnt && mk.parentNode !== cnt) { mk.className = "lbx-new tap-active"; mk.textContent = "+ Create your own"; cnt.appendChild(mk); }
    return top;
  }

  proto.renderLibraryView = function () {
    const a = this, box = $("lib-list"); if (!box) return;
    setup(a);
    const qEl = $("lib-search"), q = ((qEl && qEl.value) || "").trim().toLowerCase();
    const only = $("lib-only-data");
    if (only && only.checked && cat === "all") cat = "logged";      // the old box was ticked some other way
    if (only) only.checked = cat === "logged";
    const all = entries(a), hit = all.filter(e => !q || PT.exMatch(e, q));
    const inCat = (e, k) => k === "all" || (k === "logged" ? logged(a, e.name) : e.category === k);
    const chips = [["all", "All"], ["logged", "Logged"]].concat(CATS.map(c => [c, SHORT[c] || c]));
    $("lbx-chips").innerHTML = chips.map(([k, l]) => { const n = hit.filter(e => inCat(e, k)).length;
      return `<button type="button" class="pgx-chip tap-active" data-libcat="${esc(k)}" aria-pressed="${k === cat}">${esc(l)} <i>${n}</i></button>`; }).join("");
    const list = hit.filter(e => inCat(e, cat)), byMuscle = CATS.includes(cat), u = a.unit();
    const nLogged = all.filter(e => logged(a, e.name)).length;
    $("lbx-n").textContent = `${list.length} ${list.length === 1 ? "exercise" : "exercises"}` + (q ? ` for "${qEl.value.trim()}"` : nLogged && cat === "all" ? `, ${nLogged} logged` : "");
    const sum = $("lib-summary"); if (sum) sum.textContent = `${all.length} exercises · ${Object.keys(a.prs || {}).length} with PRs · tap one for charts & notes`;
    shown = [];
    const right = e => {
      const pr = a.prs[e.name];
      if (pr) return `<span class="lbx-pr">${esc(PT.num ? PT.num(pr, 1) : pr)} ${esc(u)}</span>`;
      if (logged(a, e.name)) return `<span class="lbx-pr lbx-last">${esc(lastTop(a, e.name))}</span>`;
      const t = byMuscle ? eqOf(e.name) : muscleOf(e);
      return t ? `<span class="lbx-tag">${esc(t)}</span>` : "";
    };
    const row = e => { shown.push(e.name); const i = shown.length - 1;
      return `<button type="button" class="lbx-row" data-lbx="${i}"><span class="lbx-name">${esc(e.name)}${e.same ? `<small>same as ${esc(e.same)}</small>` : ""}</span>${right(e)}</button>`; };
    const lift = e => { shown.push(e.name); const i = shown.length - 1, pr = a.prs[e.name], last = lastTop(a, e.name);
      const sub = [last ? "Last " + last : "", muscleOf(e)].filter(Boolean).join(" · ");
      return `<button type="button" class="lbx-row lbx-lift" data-lbx="${i}"><span class="lbx-main"><span class="lbx-name">${esc(e.name)}</span>${sub ? `<span class="lbx-sub">${esc(sub)}</span>` : ""}</span>`
        + (pr ? `<span class="lbx-1rm"><b>${esc(PT.num ? PT.num(pr, 1) : pr)} ${esc(u)}</b><i>est. 1RM</i></span>` : "") + `</button>`; };
    const mine = list.filter(e => logged(a, e.name)).sort((x, y) => (a.prs[y.name] || 0) - (a.prs[x.name] || 0) || x.name.localeCompare(y.name));
    let html = "";
    if (!list.length) html = `<p class="lbx-empty">${q ? `Nothing matches "${esc(qEl.value.trim())}".` : "Nothing here yet."} ${cat === "logged" ? "Exercises show here once you log them." : "Try fewer letters, or tap Create your own."}</p>`;
    else if (cat === "logged") html = `<div class="lbx-grp">${mine.map(lift).join("")}</div>`;
    else {
      if (mine.length && !q) {
        const many = mine.length > TOP, cut = liftsOpen ? mine : mine.slice(0, TOP);
        html += `<h3 class="lbx-h">Your lifts <span>${mine.length}</span></h3><div class="lbx-grp">${cut.map(lift).join("")}`
          + (many ? `<button type="button" class="lbx-more tap-active" data-lbx-more="1" aria-expanded="${liftsOpen}">${liftsOpen ? "Show fewer" : `Show all ${mine.length}`}</button>` : "") + `</div>`;
      }
      const groups = new Map();
      list.slice().sort((x, y) => x.name.localeCompare(y.name)).forEach(e => { const c = (e.name.trim()[0] || "#").toUpperCase(), k = /[A-Z]/.test(c) ? c : "#"; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(e); });
      groups.forEach((g, k) => { html += `<h3 class="lbx-h lbx-letter">${esc(k)}</h3><div class="lbx-grp">${g.map(row).join("")}</div>`; });
    }
    box.className = "lbx-list";
    box.innerHTML = html;
  };

  const css = document.createElement("style"); css.id = "pt-v3310-css";
  css.textContent = `
    #view-library.lbx { --lbx-gold: 251 191 36; }
    #view-library.lbx > div:has(> #lib-summary) { display: none; }   /* the old title card: the top bar already says Exercise Library */
    .lbx-hide { display: none !important; }
    #lbx-top { display: flex; flex-direction: column; gap: .55rem; }
    .lbx-count { display: flex; align-items: center; justify-content: space-between; gap: .5rem; min-height: 1.9rem; font-size: .74rem; font-weight: 600; color: rgb(var(--z400)); padding: 0 .2rem; }
    #view-library .lbx-new { width: auto; padding: .38rem .7rem; border: 1px solid rgb(var(--z800)); border-radius: 999px; background: rgb(var(--z900)); color: rgb(var(--z200)); font-size: .74rem; font-weight: 700; }
    #lib-list.lbx-list { margin-top: .2rem !important; }
    #lib-list.lbx-list > * + * { margin-top: 0 !important; }
    .lbx-h { display: flex; align-items: baseline; gap: .4rem; font-size: .8rem; font-weight: 800; color: rgb(var(--z300)); padding: 1rem .3rem .4rem; }
    .lbx-h:first-child { padding-top: .2rem; }
    .lbx-h span { font-weight: 600; color: rgb(var(--z400)); }
    .lbx-letter { font-size: .78rem; color: rgb(var(--z400)); padding-top: .85rem; }
    .lbx-grp { border-radius: 1rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); overflow: hidden; content-visibility: auto; contain-intrinsic-size: auto 12rem; }
    .lbx-row { width: 100%; display: flex; align-items: center; gap: .75rem; min-height: 2.85rem; padding: .55rem .9rem; text-align: left; -webkit-tap-highlight-color: transparent; }
    .lbx-row + .lbx-row, .lbx-row + .lbx-more { border-top: 1px solid rgb(var(--z800) / .8); }
    .lbx-row:active, .lbx-more:active { background: rgb(var(--z850, var(--z800))); }
    .lbx-row:focus-visible, .lbx-more:focus-visible { outline: 2px solid rgb(var(--a500)); outline-offset: -2px; }
    .lbx-name { flex: 1; min-width: 0; font-size: .9rem; font-weight: 500; line-height: 1.28; color: rgb(var(--z100)); overflow-wrap: anywhere; }
    .lbx-name small { display: block; font-size: .7rem; font-weight: 500; color: rgb(var(--z400)); }
    .lbx-tag { flex: none; max-width: 42%; font-size: .74rem; font-weight: 500; color: rgb(var(--z400)); text-align: right; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .lbx-pr { flex: none; font-size: .78rem; font-weight: 800; font-variant-numeric: tabular-nums; color: rgb(var(--lbx-gold)); white-space: nowrap; }
    .lbx-pr.lbx-last { color: rgb(var(--z300)); font-weight: 700; }
    .lbx-lift { min-height: 3.4rem; }
    .lbx-lift .lbx-name { font-weight: 650; }
    .lbx-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .15rem; }
    .lbx-sub { font-size: .74rem; font-weight: 500; color: rgb(var(--z400)); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .lbx-1rm { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: .05rem; }
    .lbx-1rm b { font-size: .95rem; font-weight: 900; color: rgb(var(--lbx-gold)); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .lbx-1rm i { font-style: normal; font-size: .66rem; font-weight: 600; color: rgb(var(--z400)); }
    .lbx-more { width: 100%; padding: .7rem .9rem; font-size: .8rem; font-weight: 700; color: rgb(var(--a400)); text-align: center; }
    .lbx-empty { padding: 1.6rem .8rem; text-align: center; font-size: .85rem; line-height: 1.45; color: rgb(var(--z400)); }
    /* light mode: dark gold for the 1RM (as 153), the accent darkened for the Show all link */
    html[data-mode="light"] #view-library.lbx { --lbx-gold: 146 64 14; }
    html[data-mode="light"] .lbx-more { color: color-mix(in srgb, rgb(var(--a600)) 60%, #000); }`;
  document.head.appendChild(css);
})();
