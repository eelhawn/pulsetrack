/* =====================================================================
 * PulseTrack 3.35.0: one exercise, with or without weight.
 *  The owner: "all the exercises that are like example Russian twists and weighted Russian twists js merge them into one".
 *  Russian Twists and Weighted Russian Twists are one exercise now, under the plain name, and the same for Chest Dips, Push-Ups, Pull-Ups,
 *  Back Extensions, Chin-Ups, Triceps Dips, Bench Dips, Crunches, Plank, Sit-Ups and Decline Sit-Ups. Both already read the weight box the
 *  same way (0 = just your body, a number = the weight you add, shown as BW+25 × 12), so no number changes meaning.
 *   - exercises.js: the "Weighted …" entries are gone; their names (and the names they went by) are other names of the plain one, so
 *     search, imports and anything typed find the plain one. Each plain one has a form tip on how to add weight.
 *   - programs.js: "Weighted Chin-Ups" in a program is "Chin-Ups", with "Add weight." in its note unless the note already says what to hold.
 *   - openGym (loaded in the background): a "Weighted X" whose X reads the box the same way (in either list) joins X too, e.g. Weighted
 *     Front Plank joins Front Plank and Weighted Hyperextension joins Back Extensions. A "Weighted X" with no plain X stays.
 *   - The phone's own copy: saved programs (and swapped or removed exercises), saved workouts, PRs, notes, last-time weights, favourites
 *     and rest times move to the plain name the way Settings → Clean Up Exercise Names does it (PT.cleanup.apply), so two histories become
 *     one. A program exercise that moved gets the same "Add weight." note. Logged sets stay where they are (they are kept by the exercise's
 *     id, which does not change). It looks each start and once openGym has loaded, so a backup restored later is merged too.
 *  Weighted Scissor Crunch has no plain twin and stays as it is.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const A = () => window.app;
  const DB = () => (typeof EXERCISE_DATABASE !== "undefined" && Array.isArray(EXERCISE_DATABASE)) ? EXERCISE_DATABASE : [];
  const lower = s => String(s || "").toLowerCase();
  const WORD = /\bweighted\b/i;
  /** the plain exercises the weighted ones joined (openGym's own pairs are added when it loads) */
  const TARGETS = new Set(["Chest Dips", "Push-Ups", "Pull-Ups", "Back Extensions", "Chin-Ups", "Triceps Dips", "Bench Dips", "Crunches", "Plank",
    "Russian Twists", "Sit-Ups", "Decline Sit-Ups", "Inverted Rows", "Decline Crunches", "Sissy Squats"]);
  /** a note that already says how the weight is added */
  const CUE = /\b(plate|dumbbells?|belt|vest|weighted|add(ed)? weight|kettlebell|medicine ball)\b|\b\d+\s*(lb|kg)\b|resistance/i;
  const canon = n => { try { return PT.exCanon ? PT.exCanon(n) : null; } catch (e) { return null; } };
  /** reads the weight box as your body plus what you add */
  const bodyLoaded = name => {
    try { const a = A(); return !!((a && a.exKind && a.exKind({ name }).bw) || (PT.isBwMove && PT.isBwMove(name))); } catch (e) { return false; }
  };
  /** the plain name an old "Weighted …" name now belongs to, or null */
  function plainOf(n) {
    if (typeof n !== "string" || !WORD.test(n)) return null;
    const e = canon(n);
    return e && e.name && e.name !== n && TARGETS.has(e.name) ? e.name : null;
  }

  /** every exercise in the saved programs: cb(exercise) */
  function eachEx(data, cb) {
    ((data && data.programs) || []).forEach(p => (p && p.days || []).forEach(d => {
      if (!d) return;
      (d.exercises || []).forEach(e => e && typeof e === "object" && cb(e));
      (d.orig || []).forEach(e => e && typeof e === "object" && cb(e));
      (d.removed || []).forEach(r => r && r.ex && typeof r.ex === "object" && cb(r.ex));
    }));
  }

  /** the old names in the phone's data: { old: plain } */
  function found(a) {
    const map = {}, done = new Set();
    const see = n => { if (typeof n !== "string" || done.has(n)) return; done.add(n); const t = plainOf(n); if (t) map[n] = t; };
    eachEx(a.data, e => { see(e.name); see(e.origName); });
    (a.sessions || []).forEach(s => (s && s.ex || []).forEach(e => e && see(e.name)));
    [a.prBase, a.prs, a.lastPerf, a.exNotes].forEach(o => Object.keys(o || {}).forEach(see));
    const st = a.settings || {};
    (Array.isArray(st.favEx) ? st.favEx : []).forEach(see);
    ["restOverrides", "bwModes", "sideModes"].forEach(k => { if (st[k] && typeof st[k] === "object") Object.keys(st[k]).forEach(see); });
    return map;
  }

  function refresh(a) {
    try {
      ["renderHomeView", "renderDaysView", "renderWorkoutView", "renderLibraryView", "renderHistoryView", "renderProgressView"].forEach(f => {
        if (typeof a[f] !== "function") return;
        const el = document.getElementById("view-" + f.replace(/^render|View$/g, "").toLowerCase());
        if (el && !el.classList.contains("hidden")) a[f]();
      });
    } catch (e) { }
  }

  /** moves every old name in the phone's data to the plain one; returns how many names moved */
  let busy = false;
  function run(a) {
    a = a || A();
    if (!a || busy || !a.data || !PT.cleanup || typeof PT.cleanup.apply !== "function") return 0;
    let map;
    try { map = found(a); } catch (e) { console.error("PulseTrack: weighted exercises not merged", e); return 0; }
    const n = Object.keys(map).length; if (!n) return 0;
    busy = true;
    try {
      const moving = []; eachEx(a.data, e => { if (map[e.name]) moving.push(e); });
      PT.cleanup.apply(map);                 // makes its safety copy first and throws before changing anything if the phone is full
      moving.forEach(e => { const t = typeof e.notes === "string" ? e.notes : ""; if (!CUE.test(t)) e.notes = "Add weight." + (t ? " " + t : ""); });
      if (moving.length) WorkoutStorage.setData(a.data);
    } catch (e) { console.error("PulseTrack: weighted exercises not merged", e); return 0; }
    finally { busy = false; }
    refresh(a);
    return n;
  }

  /* ---------------------------------------------------------------- openGym's weighted twins */
  const folded = [];
  function foldOg() {
    const d = DB(), pairs = [];
    d.forEach(e => {
      if (!e || !e.og || !WORD.test(e.name)) return;
      // "Weighted Plate Push Up" and "Weighted Push Up With Vest" are push-ups too
      const rest = e.name.replace(/\s*\(\s*weighted\s*\)\s*/i, " ").replace(/\bweighted\s+(plate\s+)?/i, "").replace(/\s+with (a )?(vest|plate)$/i, "").replace(/\s+/g, " ").trim();
      if (!rest || lower(rest) === lower(e.name)) return;
      const t = canon(rest);
      if (!t || t === e || !t.name || WORD.test(t.name) || !bodyLoaded(t.name)) return;
      pairs.push([e, t]);
    });
    if (!pairs.length) return 0;
    const drop = new Set(pairs.map(x => x[0]));
    for (let i = d.length - 1; i >= 0; i--) if (drop.has(d[i])) d.splice(i, 1);
    pairs.forEach(([e, t]) => {
      if (!Array.isArray(t.aka)) t.aka = [];
      if (!t.aka.some(x => lower(x) === lower(e.name))) t.aka.push(e.name);
      TARGETS.add(t.name); folded.push([e.name, t.name]);
    });
    PT._catMap = null; PT._bwList = null;
    return pairs.length;
  }
  // openGym says it's ready right after it joins the list, before anything draws it
  document.addEventListener("pt-opengym-ready", () => {
    try { foldOg(); } catch (e) { console.error("PulseTrack: openGym weighted twins", e); }
    try { run(A()); } catch (e) { console.error("PulseTrack: weighted exercises not merged", e); }
  });
  // how many openGym exercises joined the list: the ones that joined their plain twin don't count
  if (PT.og && typeof PT.og.merged === "function") { const oM = PT.og.merged; PT.og.merged = () => oM() - folded.length; }

  PT.oneWeighted = { run: () => run(A()), found: () => found(A()), plainOf, folded: () => folded.slice(), targets: () => [...TARGETS] };

  const oInit = proto.initExtras;
  proto.initExtras = function () {
    const r = oInit ? oInit.apply(this, arguments) : undefined;
    setTimeout(() => { try { run(this); } catch (e) { console.error("PulseTrack: weighted exercises not merged", e); } }, 230);   // after 124 (210)
    return r;
  };
})();
