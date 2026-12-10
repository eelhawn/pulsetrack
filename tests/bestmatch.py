"""3.42.2 The best-sets box counts past workouts logged under another name of the same exercise, and today's ticked sets."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('bestmatch')
with page(w=390, h=844) as p:
    p.wait_for_function('() => !!PT.bestSets', timeout=40000)
    r = p.evaluate('''() => {
      app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true); app.showView("workout");
      const ex = app.activeDay.exercises[0], canon = PT.exCanon(ex.name), alias = ((canon && canon.aka) || [])[0] || null;
      app.sessions = [{ date: "2026-11-01", ts: 1, ex: [{ name: ex.name, sets: [{ w: 40, r: 15 }] }] }];
      if (alias) app.sessions.push({ date: "2026-11-08", ts: 2, ex: [{ name: alias, sets: [{ w: 45, r: 14 }] }] });
      const before = PT.bestSets(app, ex, 3).map(b => [b.v, !!b.today]);
      for (let i = 0; i < 2; i++) app.logs[app.getLogKey(app.activeProgram.id, app.activeDay.dayNumber, ex.id, i)] = { weight: 50, reps: 14, completed: true, tag: "R" };
      const after = PT.bestSets(app, ex, 3).map(b => [b.v, !!b.today]);
      return { alias, before, after }; }''')
    if r['alias']:
        c.ok(any(b[0] == 66 for b in r['before']), 'a past workout logged under another name counts: %s' % r['before'])
    c.ok(r['after'][0][1] and r['after'][0][0] == 73, "today's ticked sets lead the list: %s" % r['after'])
c.done()
