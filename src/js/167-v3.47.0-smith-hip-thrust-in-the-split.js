/* =====================================================================
 * PulseTrack 3.47.0: Smith machine hip thrusts instead of glute kickbacks in Ilhaan's 3 Day Split.
 *  The owner: "on ilhaans 3 day split the days that have glute kick back change it to Smith hip thrust". The eight Legs & Calves days
 *  (2, 10, 18, 26, 34, 42, 50, 58) now have Smith Machine Hip Thrusts (3 x 12-15, 60 s rest, no "per leg" note) in the same place.
 *  programs.js has the new days; a copy already on a phone is changed once here, the same way 3.22.0 did the row:
 *   - the exercise is renamed and gets the id programs.js uses (..._dN_smith-machine-hip-thrusts); sets you already ticked move with it;
 *   - a swap you made stays (only what it swaps back to changes); a removed one stays removed; a day that already has the hip thrust
 *     does not get a second one;
 *   - history, records, notes and last-time weights of Glute Kickbacks are not touched.
 *  Runs once (settings.smithHipSplit). Only Ilhaan's 3 Day Split is changed.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const MINE = "my_6day_chest_back_legs_sharms", FROM = "Glute Kickbacks", TO = "Smith Machine Hip Thrusts";
  const idOf = dn => `${MINE}_d${dn}_smith-machine-hip-thrusts`;

  function swap(app) {
    const p = app && app.data && Array.isArray(app.data.programs) ? app.data.programs.find(x => x && x.id === MINE) : null;
    if (!p || !Array.isArray(p.days)) return 0;
    const logs = app.logs || {};
    let n = 0;
    p.days.forEach(d => {
      if (!d || !Array.isArray(d.exercises)) return;
      const dn = d.dayNumber, pre = `${MINE}_d${dn}_`;
      // a ticked set is filed as program_dN_<exercise id>_s<set> (004 getLogKey)
      const moveLogs = (oldId, newId) => {
        if (!oldId || oldId === newId) return;
        const from = pre + oldId + "_s", to = pre + newId + "_s";
        Object.keys(logs).forEach(k => { if (k.startsWith(from)) { const t = to + k.slice(from.length); if (!(t in logs)) logs[t] = logs[k]; delete logs[k]; } });
      };
      const hasTo = d.exercises.some(e => e && e.name === TO && !e.origName);
      d.exercises = d.exercises.filter(e => {
        if (!e) return true;
        if (e.origName === FROM) {   // swapped by you: keep the swap, change what it swaps back to
          e.origName = TO; const old = e.id; e.id = idOf(dn); moveLogs(old, e.id);
          if (e.name === TO) delete e.origName;
          n++; return true;
        }
        if (e.name !== FROM || e.added) return true;
        if (hasTo) { n++; return false; }
        const old = e.id; e.name = TO; e.id = idOf(dn); if (e.notes === "Per leg.") delete e.notes; moveLogs(old, e.id); n++;
        return true;
      });
      (Array.isArray(d.removed) ? d.removed : []).forEach(r => { if (r && r.ex && r.ex.name === FROM) { r.ex.name = TO; r.ex.id = idOf(dn); if (r.ex.notes === "Per leg.") delete r.ex.notes; n++; } });
      (Array.isArray(d.orig) ? d.orig : []).forEach(e => { if (e && e.name === FROM) { e.name = TO; e.id = idOf(dn); if (e.notes === "Per leg.") delete e.notes; n++; } });
    });
    return n;
  }
  function run(app) {
    if (!app || !app.settings || app.settings.smithHipSplit) return 0;
    const n = swap(app);
    app.settings.smithHipSplit = Date.now();
    try { if (n) { WorkoutStorage.setData(app.data); WorkoutStorage.saveLogs(app.logs); } WorkoutStorage.saveSettings(app.settings); } catch (e) { }
    try { if (n && app.activeProgram && app.activeProgram.id === MINE) { app.activeDay = (app.activeProgram.days || []).find(d => app.activeDay && d.dayNumber === app.activeDay.dayNumber) || app.activeDay; app.renderWorkoutView && app.renderWorkoutView(); } } catch (e) { }
    return n;
  }
  PT.smithHipSplit = { run: () => run(window.app), FROM, TO };

  const oInit = proto.initExtras;
  proto.initExtras = function () {
    const r = oInit ? oInit.apply(this, arguments) : undefined;
    setTimeout(() => { try { run(this); } catch (e) { console.error("PulseTrack: Smith hip thrust swap skipped", e); } }, 160);   // after 147
    return r;
  };
})();
