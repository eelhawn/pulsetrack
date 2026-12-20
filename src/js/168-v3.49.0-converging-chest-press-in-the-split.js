/* =====================================================================
 * PulseTrack 3.49.0: the Converging Chest Press Machine (Selectorized) in Ilhaan's 3 Day Split.
 *  The owner (with a photo of the exercise): "for my split change machine chest press to the photo I added and every day that has
 *  machine chest press change to that machine, so reset it". Days 9, 25, 41 and 57 had Machine Chest Press; they now have Converging
 *  Chest Press Machine (Selectorized) (3 x 8-10, 90 s rest), in the same place. A copy already on a phone is changed once, like 3.47.0:
 *   - renamed with the id programs.js uses (..._dN_converging-chest-press-machine-selectorized); sets ticked on it move with it;
 *   - a swap you made stays (what it swaps back to changes); a removed one stays removed; no second copy on a day that has it;
 *   - history, records, notes and last-time weights of Machine Chest Press are not touched: those were another machine.
 *  Runs once (settings.convergingSplit). Only Ilhaan's 3 Day Split is changed.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const MINE = "my_6day_chest_back_legs_sharms", FROM = "Machine Chest Press", TO = "Converging Chest Press Machine (Selectorized)";
  const idOf = dn => `${MINE}_d${dn}_converging-chest-press-machine-selectorized`;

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
        const old = e.id; e.name = TO; e.id = idOf(dn); moveLogs(old, e.id); n++;
        return true;
      });
      (Array.isArray(d.removed) ? d.removed : []).forEach(r => { if (r && r.ex && r.ex.name === FROM) { r.ex.name = TO; r.ex.id = idOf(dn); n++; } });
      (Array.isArray(d.orig) ? d.orig : []).forEach(e => { if (e && e.name === FROM) { e.name = TO; e.id = idOf(dn); n++; } });
    });
    return n;
  }
  function run(app) {
    if (!app || !app.settings || app.settings.convergingSplit) return 0;
    const n = swap(app);
    app.settings.convergingSplit = Date.now();
    try { if (n) { WorkoutStorage.setData(app.data); WorkoutStorage.saveLogs(app.logs); } WorkoutStorage.saveSettings(app.settings); } catch (e) { }
    try { if (n && app.activeProgram && app.activeProgram.id === MINE) { app.activeDay = (app.activeProgram.days || []).find(d => app.activeDay && d.dayNumber === app.activeDay.dayNumber) || app.activeDay; app.renderWorkoutView && app.renderWorkoutView(); } } catch (e) { }
    return n;
  }
  PT.convergingSplit = { run: () => run(window.app), FROM, TO };

  const oInit = proto.initExtras;
  proto.initExtras = function () {
    const r = oInit ? oInit.apply(this, arguments) : undefined;
    setTimeout(() => { try { run(this); } catch (e) { console.error("PulseTrack: converging chest press swap skipped", e); } }, 160);   // after 167
    return r;
  };
})();
