"""3.44.0 The picker's Your recent row."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('recent')
with page(w=390, h=844) as p:
    p.wait_for_function('() => !!PT.pickerGroups', timeout=40000)
    p.evaluate('''() => { app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true); app.showView("workout");
      const t = new Date(), f = n => PT.ds(new Date(t.getFullYear(), t.getMonth(), t.getDate() - n));
      app.sessions = [{ id: "a", date: f(0), ts: 5, ex: [{ name: "Barbell Bench Press", sets: [] }, { name: "Barbell Back Squat", sets: [] }] }, { id: "b", date: f(7), ts: 4, ex: [{ name: "Hammer Curls", sets: [] }, { name: "Barbell Bench Press", sets: [] }] }];
      app.openExerciseSelector("add"); }'''); p.wait_for_timeout(300)
    names = p.evaluate('() => [...document.querySelectorAll("[data-pg=recent]")].map(b => b.innerText)')
    c.eq(names, ['Barbell Bench Press', 'Barbell Back Squat', 'Hammer Curls'], 'Your recent: latest first, no repeats')
    p.locator('[data-pg=cat]:has-text("Legs")').first.click(); p.wait_for_timeout(200)
    c.eq(p.locator('[data-pg=recent]').count(), 0, 'a muscle chip hides the recent row')
    p.locator('[data-pg=cat]:has-text("All")').first.click(); p.wait_for_timeout(200)
    before = p.evaluate('() => app.activeDay.exercises.length')
    p.locator('[data-pg=recent]:has-text("Hammer Curls")').first.click(); p.wait_for_timeout(400)
    c.eq(p.evaluate('() => app.activeDay.exercises.length'), before + 1, 'tapping a recent exercise adds it')
    c.eq(p.errors, [], 'no errors')
c.done()
