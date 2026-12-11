"""3.44.0 Workout push: beat-it line, last-set button, pace line, rest PR target, 3-2-1 buzz."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('push')
with page(w=390, h=844) as p:
    p.wait_for_function('() => !!PT.push && !!PT.openGuided && app.restTimer', timeout=40000)
    p.evaluate('''() => { app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true); app.showView("workout");
      const ex = app.activeDay.exercises[0];
      app.sessions = [{ id: "s1", date: "2026-11-01", ts: 1000, pid: app.activeProgram.id, day: app.activeDay.dayNumber, dtitle: "D", dur: 3000, sets: 12, vol: 9000, ex: [{ name: ex.name, sets: [{ w: 40, r: 15 }] }] }];
      app.sessionStartTime = Date.now() - 20 * 60 * 1000; PT.openGuided(); }''')
    p.wait_for_timeout(600)
    p.evaluate('() => { const w = document.getElementById("pt-g-w"), r = document.getElementById("pt-g-r"); w.value = "40"; r.value = "10"; w.dispatchEvent(new Event("input", {bubbles:true})); }')
    p.wait_for_timeout(200)
    t = p.inner_text('#pt-g-beat')
    c.ok('beats your best (40×15)' in t, 'the beat-it line says what beats your best: %s' % t)
    need = p.evaluate('() => PT.push.repsToBeat(app, app.activeDay.exercises[0], 40).reps')
    c.ok(need == 16, '40 needs 16 reps to beat 40×15 (%s)' % need)
    p.evaluate('() => { const r = document.getElementById("pt-g-r"); r.value = "16"; r.dispatchEvent(new Event("input", {bubbles:true})); }'); p.wait_for_timeout(200)
    c.ok(p.evaluate('() => document.getElementById("pt-g-beat").classList.contains("won")') and 'New best' in p.inner_text('#pt-g-beat'), 'and turns gold once the reps on screen beat it')
    # last set
    n = p.evaluate('() => app.activeDay.exercises[0].sets')
    c.ok(n >= 2 and p.locator('#pt-g-lastline').count() == 0 or n < 2, 'the first set is a normal Log button')
    for i in range(n - 1):
        p.evaluate('() => { document.getElementById("pt-g-w").value = "40"; document.getElementById("pt-g-r").value = "10"; }')
        p.click('#pt-g-log'); p.wait_for_timeout(500)
        if i == 0: p.evaluate('() => { app.sessionStartTime = Date.now() - 20 * 60 * 1000; }')
    c.ok('Leave nothing' in p.inner_text('#pt-g-lastline') and p.evaluate('() => document.getElementById("pt-g-log").classList.contains("pt-g-lastset")'), 'the final set says Last set, leave nothing and the button glows')
    p.evaluate('() => PT.push.pace()')
    c.ok(p.locator('#pt-g-pace').count() == 1, 'a pace line shows once a set is done: %s' % (p.inner_text('#pt-g-pace') if p.locator('#pt-g-pace').count() else ''))
    # rest PR line
    p.evaluate('() => { app.restTimer.start(30); }'); p.wait_for_timeout(300)
    r = p.inner_text('#pt-rest-pr')
    c.ok(r.startswith('PR:') and 'reps at' in r, 'the rest timer shows the PR target: %s' % r)
    # 3-2-1 buzz
    buzz = p.evaluate('''() => new Promise(res => { const got = []; const o = app.vibrate; app.vibrate = function (x) { got.push(JSON.stringify(x)); };
      app.restTimer.start(4); setTimeout(() => { app.vibrate = o; res(got); }, 4800); })''')
    c.ok(len(buzz) >= 3, '3-2-1 buzz then a longer one at the end: %s' % buzz)
    c.eq(p.errors, [], 'no errors')
c.done()
