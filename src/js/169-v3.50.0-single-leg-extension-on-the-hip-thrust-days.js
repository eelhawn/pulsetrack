/* =====================================================================
 * PulseTrack 3.50.0: Single-Leg Extension Machine instead of Leg Extension on the hip thrust days of Ilhaan's 3 Day Split.
 *  The owner: "on the day in split that has the smith hip thrusts switch the leg extension for Single-Leg Extension Machine".
 *  The eight days with Smith Machine Hip Thrusts (2, 10, 18, 26, 34, 42, 50, 58) now have Single-Leg Extension Machine (3 x 12-15, 60 s)
 *  where Leg Extension was. The other Leg Extension days (6, 14, ...) are not changed. A copy already on a phone is changed once, like
 *  3.47.0 / 3.49.0: ticked sets move, a swap you made stays, a removed one stays removed, no second copy; history and notes of Leg Extension
 *  are left alone. Runs once (settings.singleLegSplit).
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const MINE = "my_6day_chest_back_legs_sharms", FROM = "Leg Extension", TO = "Single-Leg Extension Machine";
  const idOf = dn => `${MINE}_d${dn}_single-leg-extension-machine`;

  function swap(app) {
    const p = app && app.data && Array.isArray(app.data.programs) ? app.data.programs.find(x => x && x.id === MINE) : null;
    if (!p || !Array.isArray(p.days)) return 0;
    const logs = app.logs || {};
    let n = 0;
    p.days.forEach(d => {
      if (!d || !Array.isArray(d.exercises)) return;
      const HIP = ["Smith Machine Hip Thrusts", "Glute Kickbacks"], isHip = e => e && (HIP.includes(e.name) || HIP.includes(e.origName));
      if (![].concat(d.exercises, (d.removed || []).map(r => r && r.ex), d.orig || []).some(isHip)) return;       // only the days with the hip thrust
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
    if (!app || !app.settings || app.settings.singleLegSplit) return 0;
    const n = swap(app);
    app.settings.singleLegSplit = Date.now();
    try { if (n) { WorkoutStorage.setData(app.data); WorkoutStorage.saveLogs(app.logs); } WorkoutStorage.saveSettings(app.settings); } catch (e) { }
    try { if (n && app.activeProgram && app.activeProgram.id === MINE) { app.activeDay = (app.activeProgram.days || []).find(d => app.activeDay && d.dayNumber === app.activeDay.dayNumber) || app.activeDay; app.renderWorkoutView && app.renderWorkoutView(); } } catch (e) { }
    return n;
  }
  PT.singleLegSplit = { run: () => run(window.app), FROM, TO };

  const oInit = proto.initExtras;
  proto.initExtras = function () {
    const r = oInit ? oInit.apply(this, arguments) : undefined;
    setTimeout(() => { try { run(this); } catch (e) { console.error("PulseTrack: single-leg extension swap skipped", e); } }, 160);   // after 168
    return r;
  };
})();
