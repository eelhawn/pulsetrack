/* =====================================================================
 * PulseTrack 3.42.0 / 3.42.2: the exercise picker opens on movements.
 *   Open Add Exercise, Swap or Add to Program and you see every movement (Bench press, Incline press, Squat, Curl...) under its muscle,
 *   with how many there are and the equipment each comes in. Tap one, narrow it with the equipment chips (Barbell, Dumbbell, Smith, Cable...), pick.
 *   A "Your recent" row on top gives the last 8 exercises you did, one tap each. As soon as you type, it is the normal list of exercises that match. A star marks a movement that has an exercise from your current program.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype, orig = proto.renderExerciseList;
  if (!orig) return;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const LABEL = {
    bench_press: "Bench press (flat)", incline_press: "Incline press", decline_press: "Decline press", machine_chest_press: "Machine chest press",
    fly_lying: "Chest fly (flat)", fly_incline: "Chest fly (incline)", cable_fly: "Cable fly", push_up: "Push-ups", dip: "Dips", pullover: "Pullover",
    overhead_press: "Overhead press (standing)", overhead_press_seated: "Overhead press (seated)", standing_press: "Standing press",
    lateral_raise: "Lateral raise", front_raise: "Front raise", reverse_fly: "Rear delt fly", upright_row: "Upright row", shrug: "Shrugs", face_pull: "Face pull", y_raise: "Y raise",
    pull_up: "Pull-ups and chin-ups", lat_pulldown: "Lat pulldown", bent_row: "Bent-over row", seated_row: "Seated row", chest_supported_row: "Chest-supported row", inverted_row: "Inverted row", one_arm_row: "One-arm row",
    curl: "Curls", preacher_curl: "Preacher curl", wrist_curl: "Wrist curl", overhead_triceps: "Overhead triceps extension", skull_crusher: "Skull crusher", kickback: "Kickback", bench_dip: "Bench dips",
    squat: "Squat", front_squat: "Front squat", goblet_squat: "Goblet squat", pistol: "Pistol squat", lunge: "Lunge", lateral_lunge: "Side lunge", step_up: "Step-up", leg_press: "Leg press",
    deadlift: "Deadlift", rdl: "Romanian deadlift", single_leg_rdl: "Single-leg RDL", good_morning: "Good morning", leg_curl: "Leg curl", hip_thrust: "Hip thrust", glute_bridge: "Glute bridge",
    hip_extension: "Hip extension", hip_abduction: "Hip abduction", back_extension: "Back extension", calf_raise: "Calf raise",
    crunch: "Crunch", sit_up: "Sit-up", leg_raise: "Leg raise", hanging_leg_raise: "Hanging leg raise", plank: "Plank", side_plank: "Side plank", russian_twist: "Russian twist", woodchop: "Wood chop",
    ab_wheel: "Ab wheel", v_up: "V-up", side_bend: "Side bend", superman: "Superman", clean: "Clean", snatch: "Snatch", swing: "Swing", carry: "Carry", burpee: "Burpee", jump: "Jumps", walk: "Walking", stretch: "Stretch"
  };
  const KIT = { barbell: "Barbell", dumbbell: "Dumbbell", machine: "Machine", smith: "Smith machine", cable: "Cable", none: "Bodyweight", band: "Band", kettlebell: "Kettlebell", landmine: "Landmine", ez: "EZ bar", trx: "Suspension" };
  const label = id => LABEL[id] || (id ? id.replace(/_/g, " ").replace(/^./, c => c.toUpperCase()) : "Other");
  const kitName = k => KIT[k] || (k ? k.replace(/^./, c => c.toUpperCase()) : "Other");
  const info = name => { let c = null; try { c = PT.figure && PT.figure.classify(name); } catch (e) { } return { id: (c && c.id) || "", kit: (c && c.kit) || "none" }; };

  const st = { q: "", drill: null, kit: "", cat: "All" };
  // movements that belong with the one you searched for ("bench" brings flat, incline, decline and the chest-press machine together)
  const RELATED = { bench_press: ["incline_press", "decline_press", "machine_chest_press"], incline_press: ["bench_press", "decline_press", "machine_chest_press"], decline_press: ["bench_press", "incline_press", "machine_chest_press"] };
  const ORDER = ["bench_press", "incline_press", "decline_press", "machine_chest_press"];
  const mine = app => { const s = new Set(); try { ((app.activeProgram && app.activeProgram.days) || []).forEach(d => (d.exercises || []).forEach(e => s.add(e.name))); } catch (e) { } return s; };
  const matchesOf = (q, db) => (q ? db.filter(ex => PT.exMatch(ex, q)) : db).filter(ex => !PT.gymAllows || PT.gymAllows(ex.name));

  function groupsOf(app, q, db) {
    const ms = matchesOf(q, db), by = new Map(), have = mine(app);
    ms.forEach(ex => {
      const i = info(ex.name), g = by.get(i.id) || { id: i.id, n: 0, kits: new Map(), star: 0, cats: new Map() };
      g.n++; g.kits.set(i.kit, (g.kits.get(i.kit) || 0) + 1); if (have.has(ex.name)) g.star++;
      const c = ex.category || "Other"; g.cats.set(c, (g.cats.get(c) || 0) + 1);
      by.set(i.id, g);
    });
    const list = [...by.values()].map(g => { g.cat = [...g.cats.entries()].sort((a, b) => b[1] - a[1])[0][0]; return g; });
    return { total: ms.length, groups: list };
  }

  /** the exercises you did most recently (up to 8), for one-tap adding */
  function recent(app) {
    const seen = new Set(), out = [];
    (app.sessions || []).slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)).forEach(s => (s.ex || []).forEach(e => {
      if (out.length >= 8 || !e || !e.name || seen.has(e.name)) return; seen.add(e.name);
      if (!PT.gymAllows || PT.gymAllows(e.name)) out.push(e.name);
    }));
    return out;
  }
  function viewGroups(app) {
    const box = app.dom.exListContainer, db = (typeof EXERCISE_DATABASE !== "undefined" && Array.isArray(EXERCISE_DATABASE)) ? EXERCISE_DATABASE : [];
    const r = groupsOf(app, "", db), cats = new Map();
    if (app.dom.exSearchInput) app.dom.exSearchInput.placeholder = `Search ${db.length.toLocaleString()} exercises...`;
    try { if (PT.og && PT.og.load && !(PT.og.list && PT.og.list().length) && !st.loading) { st.loading = true; PT.og.load().then(() => { st.loading = false; const m = app.dom.modalExSelector; if (m && !m.classList.contains("hidden") && !app.dom.exSearchInput.value.trim()) app.renderExerciseList(""); }, () => { st.loading = false; }); } } catch (e) { }
    r.groups.forEach(g => { const a = cats.get(g.cat) || []; a.push(g); cats.set(g.cat, a); });
    const PRI = ["Chest", "Back", "Shoulders", "Biceps", "Triceps", "Arms", "Legs", "Glutes", "Core", "Abs"], pr = c => { const i = PRI.indexOf(c); return i < 0 ? 99 : i; };
    const order = [...cats.keys()].sort((a, b) => pr(a) - pr(b) || cats.get(b).reduce((t, g) => t + g.n, 0) - cats.get(a).reduce((t, g) => t + g.n, 0));
    if (st.cat !== "All" && !cats.has(st.cat)) st.cat = "All";
    const chip = (attrs, text, on) => `<button type="button" ${attrs} class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border tap-active whitespace-nowrap ${on ? "bg-emerald-500 border-emerald-500 text-zinc-950" : "bg-zinc-950 border-zinc-800 text-zinc-300"}">${text}</button>`;
    app.dom.exChips.innerHTML = chip('data-pg="cat" data-cat="All"', "All", st.cat === "All") + order.map(c => chip(`data-pg="cat" data-cat="${esc(c)}"`, esc(c), st.cat === c)).join("");
    const row = g => {
      const kits = [...g.kits.entries()].sort((a, b) => b[1] - a[1]).map(k => kitName(k[0])).slice(0, 4).join(" · ");
      return `<button type="button" data-pg="open" data-id="${esc(g.id)}" class="w-full text-left bg-zinc-900 border border-zinc-800 rounded-xl p-3 mb-2 flex items-center justify-between tap-active">
        <span class="min-w-0"><span class="block text-sm font-bold text-white truncate">${g.star ? "★ " : ""}${esc(label(g.id))}</span><span class="block text-[10px] text-zinc-500 mt-0.5 truncate">${esc(kits)}${g.star ? " · you do " + g.star + " of these" : ""}</span></span>
        <span class="text-xs font-bold text-zinc-300 shrink-0 pl-3">${g.n} ›</span></button>`;
    };
    box.innerHTML = "";
    if (app.exerciseModalTarget && app.exerciseModalTarget.action === "swap" && app.exCurrent && typeof app.swapSuggestionsSection === "function") {
      try { const sec = app.swapSuggestionsSection(app.exCurrent, (name, b) => app.handleExerciseSelection(name, b)); if (sec) box.appendChild(sec); } catch (e) { }
    }
    const wrap = document.createElement("div"); wrap.className = "px-1";
    const rec = st.cat === "All" ? recent(app) : [];
    wrap.innerHTML = (rec.length ? `<p class="text-[11px] font-bold uppercase tracking-wide text-zinc-400 pt-1 pb-2">Your recent</p><div class="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">${rec.map(n => `<button type="button" data-pg="recent" data-name="${esc(n)}" class="shrink-0 max-w-[11rem] truncate px-3 py-2 rounded-xl text-xs font-bold bg-zinc-900 border border-zinc-800 text-zinc-100 tap-active">${esc(n)}</button>`).join("")}</div>` : "") + order.filter(c => st.cat === "All" || st.cat === c).map(c =>
      `<p class="text-[11px] font-bold uppercase tracking-wide text-zinc-400 pt-3 pb-2">${esc(c)}</p>` + cats.get(c).sort((a, b) => b.n - a.n).map(row).join("")).join("");
    box.appendChild(wrap);
    box.scrollTop = 0;
  }

  function viewDrill(app, q, args) {
    const kitOk = n => !st.kit || info(n).kit === st.kit, gid = st.drill;
    const prev = PT.gymAllows;
    PT.gymAllows = n => (!prev || prev(n)) && info(n).id === gid && kitOk(n);
    try { orig.apply(app, args); } finally { PT.gymAllows = prev; }
    // the chips: back, then the equipment this movement comes in
    const db = (typeof EXERCISE_DATABASE !== "undefined" && Array.isArray(EXERCISE_DATABASE)) ? EXERCISE_DATABASE : [];
    const inG = matchesOf("", db).filter(ex => info(ex.name).id === gid), kits = new Map();
    inG.forEach(ex => { const k = info(ex.name).kit; kits.set(k, (kits.get(k) || 0) + 1); });
    const chip = (attrs, text, on) => `<button type="button" ${attrs} class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border tap-active whitespace-nowrap ${on ? "bg-emerald-500 border-emerald-500 text-zinc-950" : "bg-zinc-950 border-zinc-800 text-zinc-300"}">${text}</button>`;
    app.dom.exChips.innerHTML = chip('data-pg="back"', "‹ " + esc(label(gid)), false) + chip('data-pg="kit" data-kit=""', "All " + inG.length, !st.kit)
      + [...kits.entries()].sort((a, b) => b[1] - a[1]).map(k => chip(`data-pg="kit" data-kit="${esc(k[0])}"`, esc(kitName(k[0])) + " " + k[1], st.kit === k[0])).join("");
  }

  const oOpen = proto.openExerciseSelector;
  if (oOpen) proto.openExerciseSelector = function () { st.q = ""; st.drill = null; st.kit = ""; st.cat = "All"; const r = oOpen.apply(this, arguments); if (this.exerciseModalTarget && this.exerciseModalTarget.action === "swap" && this.exCat && this.exCat !== "All") { st.cat = this.exCat; this.renderExerciseList(""); } return r; };
  proto.renderExerciseList = function (query) {
    const q = (query || "").trim();
    if (q) { st.drill = null; st.kit = ""; st.q = q; return orig.apply(this, arguments); }   // typing: the normal list of what matches
    st.q = "";
    if (st.drill) { viewDrill(this, "", arguments); return; }
    viewGroups(this);
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-pg]"); if (!b) return;
    const a = window.app; if (!a || !a.dom || !a.dom.exSearchInput) return;
    e.stopPropagation(); e.preventDefault();
    const act = b.dataset.pg;
    if (act === "recent") { a.handleExerciseSelection(b.dataset.name, b); return; }
    if (act === "open") { st.drill = b.dataset.id; st.kit = ""; }
    else if (act === "back") { st.drill = null; st.kit = ""; }
    else if (act === "kit") st.kit = b.dataset.kit || "";
    else if (act === "cat") st.cat = b.dataset.cat || "All";
    a.renderExerciseList(a.dom.exSearchInput.value);
  }, true);
  PT.pickerGroups = { state: st, label, groupsOf };
})();
