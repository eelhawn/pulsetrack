"""3.48.0 A work day counts as a workout toward the weekly goal and the streak (sick and trip days still just protect it)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('workcounts')
with page() as p:
    p.evaluate('''() => { app.selectProgram(app.data.programs[0], null, true);
      const ws = PT.weekStart(new Date()); const prev = new Date(ws); prev.setDate(prev.getDate() - 7);
      const day = n => { const d = new Date(prev); d.setDate(d.getDate() + n); return PT.ds(d); };
      window.__d = [day(0), day(1), day(2)];
      app.settings.weeklyGoal = 3; app.settings.cardioStreak = false; app.settings.timeOff = [];
      app.sessions = [0, 1].map(i => ({ id: "s" + i, date: window.__d[i], ts: Date.now() - 86400000 * (8 + i), pid: app.activeProgram.id, day: 1, dtitle: "D", dur: 3000, sets: 5, vol: 1000, ex: [] }));
      app.history = app.history || {}; }''')
    base = p.evaluate('() => { const r = app.renderStreak(); return [r.streak]; }')
    c.eq(base, [0], 'two workouts of a 3-workout week: no streak yet')
    p.evaluate('() => { app.settings.timeOff = [{ id: "w1", kind: "work", from: window.__d[2], to: window.__d[2] }]; }')
    r = p.evaluate('() => { const r = app.renderStreak(); return [r.streak, PT.workDays().length]; }')
    c.eq(r, [1, 1], 'two workouts and a work day make the week: 1-week streak')
    p.evaluate('() => { app.settings.timeOff = [{ id: "w1", kind: "sick", from: window.__d[2], to: window.__d[2] }]; }')
    c.eq(p.evaluate('() => app.renderStreak().streak'), 1, 'a sick day still lowers the goal to 2 (streak 1)')
    p.evaluate('() => { app.settings.timeOff = [{ id: "w1", kind: "work", from: window.__d[2], to: window.__d[2] }, { id: "w2", kind: "work", from: PT.ds(new Date(Date.now() + 3 * 86400000)), to: PT.ds(new Date(Date.now() + 3 * 86400000)) }]; }')
    c.eq(p.evaluate('() => PT.workDays().length'), 1, 'a work day in the future does not count yet')
    p.evaluate('() => { app.settings.timeOff = [{ id: "w1", kind: "work", from: PT.ds(), to: PT.ds() }]; app.renderStreak(); }')
    c.ok('workouts and work days' in p.evaluate('() => document.getElementById("home-monthly-streak") ? document.getElementById("home-monthly-streak").innerText : app.dom.homeMonthlyStreak.innerText'), 'Home says workouts and work days')
    c.eq(p.errors, [], 'no errors')
c.done()
