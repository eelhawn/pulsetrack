/* =====================================================================
 * PulseTrack 3.42.0: the exercise picker groups a broad search by movement.
 *   Type "bench" in Add Exercise, Swap or Add to Program and, instead of one long list, you get a few groups: Bench press (flat), Incline press,
 *   Decline press, Chest fly and so on, each with how many there are and which equipment they use. Tap a group, narrow it with the equipment
 *   chips (Barbell, Dumbbell, Smith machine, Cable...), and pick. The rows you pick from are the usual ones, so adding and swapping work as before.
 *   - Only when a search matches 10 or more exercises in 2 or more movements. A narrow search ("incline bench press") stays a plain list, and an
 *     empty search keeps the muscle chips.
 *   - "Show the full list" is always there.
 *   - A star marks the groups that have an exercise from your current program.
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

  const st = { q: "", drill: null, kit: "", flat: "" };
  const mine = app => { const s = new Set(); try { ((app.activeProgram && app.activeProgram.days) || []).forEach(d => (d.exercises || []).forEach(e => s.add(e.name))); } catch (e) { } return s; };
  const matchesOf = (q, db) => (q ? db.filter(ex => PT.exMatch(ex, q)) : db).filter(ex => !PT.gymAllows || PT.gymAllows(ex.name));

  function groupsOf(app, q, db) {
    const ms = matchesOf(q, db), by = new Map(), have = mine(app), words = q.toLowerCase().split(/\s+/).filter(Boolean);
    ms.forEach(ex => {
      const i = info(ex.name), g = by.get(i.id) || { id: i.id, n: 0, kits: new Map(), star: 0 };
      g.n++; g.kits.set(i.kit, (g.kits.get(i.kit) || 0) + 1); if (have.has(ex.name)) g.star++;
      by.set(i.id, g);
    });
    const list = [...by.values()].sort((a, b) => {
      const sa = words.filter(w => label(a.id).toLowerCase().includes(w)).length, sb = words.filter(w => label(b.id).toLowerCase().includes(w)).length;
      return sb - sa || b.n - a.n;
    });
    return { total: ms.length, groups: list };
  }
  const wants = (app, q, db) => {
    if (!q || q.length < 2 || st.flat === q) return null;
    const r = groupsOf(app, q, db);
    return r.total >= 10 && r.groups.length >= 2 ? r : null;
  };

  function viewGroups(app, q, r) {
    const box = app.dom.exListContainer;
    app.dom.exChips.innerHTML = `<button type="button" data-pg="flat" class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border tap-active bg-zinc-950 border-zinc-800 text-zinc-300 whitespace-nowrap">Show the full list (${r.total})</button>`;
    box.innerHTML = `<p class="text-[11px] text-zinc-400 px-1 pb-2">${r.total} exercises for "${esc(q)}" in ${r.groups.length} movements. Pick a movement, then the equipment.</p>` + r.groups.map(g => {
      const kits = [...g.kits.entries()].sort((a, b) => b[1] - a[1]).map(k => kitName(k[0])).slice(0, 4).join(" · ");
      return `<button type="button" data-pg="open" data-id="${esc(g.id)}" class="w-full text-left bg-zinc-900 border border-zinc-800 rounded-xl p-3 mb-2 flex items-center justify-between tap-active">
        <span class="min-w-0"><span class="block text-sm font-bold text-white truncate">${g.star ? "★ " : ""}${esc(label(g.id))}</span><span class="block text-[10px] text-zinc-500 mt-0.5 truncate">${esc(kits)}${g.star ? " · you do " + g.star + " of these" : ""}</span></span>
        <span class="text-xs font-bold text-zinc-300 shrink-0 pl-3">${g.n} ›</span></button>`;
    }).join("");
    box.scrollTop = 0;
  }

  function viewDrill(app, q, args) {
    const kitOk = n => !st.kit || info(n).kit === st.kit, gid = st.drill;
    const prev = PT.gymAllows;
    PT.gymAllows = n => (!prev || prev(n)) && info(n).id === gid && kitOk(n);
    try { orig.apply(app, args); } finally { PT.gymAllows = prev; }
    // the chips: back, then the equipment this movement comes in
    const db = (typeof EXERCISE_DATABASE !== "undefined" && Array.isArray(EXERCISE_DATABASE)) ? EXERCISE_DATABASE : [];
    const inG = matchesOf(q, db).filter(ex => info(ex.name).id === gid), kits = new Map();
    inG.forEach(ex => { const k = info(ex.name).kit; kits.set(k, (kits.get(k) || 0) + 1); });
    const chip = (attrs, text, on) => `<button type="button" ${attrs} class="shrink-0 px-3 py-1.5 rounded-full text-xs font-bold border tap-active whitespace-nowrap ${on ? "bg-emerald-500 border-emerald-500 text-zinc-950" : "bg-zinc-950 border-zinc-800 text-zinc-300"}">${text}</button>`;
    app.dom.exChips.innerHTML = chip('data-pg="back"', "‹ " + esc(label(gid)), false) + chip('data-pg="kit" data-kit=""', "All " + inG.length, !st.kit)
      + [...kits.entries()].sort((a, b) => b[1] - a[1]).map(k => chip(`data-pg="kit" data-kit="${esc(k[0])}"`, esc(kitName(k[0])) + " " + k[1], st.kit === k[0])).join("");
  }

  proto.renderExerciseList = function (query) {
    const q = (query || "").trim(), db = (typeof EXERCISE_DATABASE !== "undefined" && Array.isArray(EXERCISE_DATABASE)) ? EXERCISE_DATABASE : [];
    if (q !== st.q) { st.q = q; st.drill = null; st.kit = ""; st.flat = ""; }
    if (st.drill) { viewDrill(this, q, arguments); return; }
    const r = wants(this, q, db);
    if (!r) return orig.apply(this, arguments);
    viewGroups(this, q, r);
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-pg]"); if (!b) return;
    const a = window.app; if (!a || !a.dom || !a.dom.exSearchInput) return;
    e.stopPropagation(); e.preventDefault();
    const act = b.dataset.pg;
    if (act === "open") { st.drill = b.dataset.id; st.kit = ""; }
    else if (act === "back") { st.drill = null; st.kit = ""; }
    else if (act === "kit") st.kit = b.dataset.kit || "";
    else if (act === "flat") { st.flat = st.q; st.drill = null; }
    a.renderExerciseList(a.dom.exSearchInput.value);
  }, true);
  PT.pickerGroups = { state: st, label, groupsOf };
})();
