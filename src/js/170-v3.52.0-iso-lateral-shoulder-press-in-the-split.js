/* =====================================================================
 * PulseTrack 3.52.0: Iso-Lateral Plate-Loaded Shoulder Press (Hammer Strength) instead of Machine Shoulder Press in Ilhaan's 3 Day Split.
 *  The owner: "on the days that have machine shoulder press, check the exercise library, it's like an iso lateral shoulder press, hammer
 *  strength, whatever. Just change it to that one." Days 11, 27, 43 and 59 now have it (3 x 6-8, 120 s rest) where Machine Shoulder Press was;
 *  the dumbbell shoulder press days are not touched. A copy already on a phone is changed once, like 3.47.0 / 3.49.0 / 3.50.0: ticked sets move,
 *  a swap you made stays, a removed one stays removed, no second copy; history and notes of Machine Shoulder Press are left alone.
 *  Runs once (settings.isoShoulderSplit).
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const MINE = "my_6day_chest_back_legs_sharms", FROM = "Machine Shoulder Press", TO = "Iso-Lateral Plate-Loaded Shoulder Press (Hammer Strength)";
  const idOf = dn => `${MINE}_d${dn}_iso-lateral-plate-loaded-shoulder-press-hammer-strength`;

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
    if (!app || !app.settings || app.settings.isoShoulderSplit) return 0;
    const n = swap(app);
    app.settings.isoShoulderSplit = Date.now();
    try { if (n) { WorkoutStorage.setData(app.data); WorkoutStorage.saveLogs(app.logs); } WorkoutStorage.saveSettings(app.settings); } catch (e) { }
    try { if (n && app.activeProgram && app.activeProgram.id === MINE) { app.activeDay = (app.activeProgram.days || []).find(d => app.activeDay && d.dayNumber === app.activeDay.dayNumber) || app.activeDay; app.renderWorkoutView && app.renderWorkoutView(); } } catch (e) { }
    return n;
  }
  PT.isoShoulderSplit = { run: () => run(window.app), FROM, TO };

  const oInit = proto.initExtras;
  proto.initExtras = function () {
    const r = oInit ? oInit.apply(this, arguments) : undefined;
    setTimeout(() => { try { run(this); } catch (e) { console.error("PulseTrack: iso-lateral shoulder press swap skipped", e); } }, 160);   // after 169
    return r;
  };
})();
