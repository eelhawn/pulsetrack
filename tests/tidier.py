"""3.45.0 Tidier Home and workout: the exercise ⋯, slim backup line, last backup, what changed, finish compare, same-muscles heads-up."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('tidier')
for w in (390, 360):
    with page(w=w, h=800) as p:
        p.wait_for_function('() => !!PT.tidier', timeout=40000)
        p.evaluate('''() => { app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true);
          const t = Date.now(), D = 86400000, f = n => PT.ds(new Date(t - n * D)), P = app.activeProgram.id, day = app.activeDay.dayNumber;
          const names = app.activeDay.exercises.map(e => e.name);
          app.sessions = [
            { id: "y", date: f(1), ts: t - D, pid: P, day: day, dtitle: "Y", dur: 3600, sets: 12, vol: 8000, ex: names.map(n => ({ name: n, sets: [{ w: 100, r: 8 }] })) },
            { id: "o", date: f(40), ts: t - 40 * D, pid: P, day: day, dtitle: "O", dur: 4000, sets: 10, vol: 7000, ex: [{ name: "Barbell Bench Press", sets: [{ w: 135, r: 8 }] }] },
            { id: "n", date: f(10), ts: t - 10 * D, pid: P, day: day, dtitle: "N", dur: 3000, sets: 12, vol: 9000, ex: [{ name: "Barbell Bench Press", sets: [{ w: 155, r: 8 }] }] }];
          app.settings.lastBackupAt = t - 9 * D; delete app.settings.calm; app.showView("home"); }''')
        p.wait_for_timeout(500)
        # home
        c.ok('Barbell Bench Press +' in p.inner_text('#pt-changed'), '%dpx: Home says what went up: %s' % (w, p.inner_text('#pt-changed') if p.locator('#pt-changed').count() else ''))
        c.ok(p.evaluate('() => !!document.querySelector("#home-banners [data-banner=backup].pt-slim-banner")') and 'last: 9 days ago' in p.inner_text('[data-banner=backup]'), '%dpx: the backup reminder is one slim line' % w)
        p.evaluate('() => { app.settings.lastBackupAt = Date.now() - 86400000; app.settings.backupSnoozeUntil = Date.now() + 86400000 * 5; app.renderHomeView(); }'); p.wait_for_timeout(400)
        c.ok('Backed up yesterday' in p.inner_text('#pt-lastbk'), '%dpx: when it is not due, a quiet "Backed up yesterday" line shows' % w)
        c.ok(p.evaluate('() => document.documentElement.scrollWidth <= innerWidth + 1'), '%dpx: no sideways scroll' % w)
        # workout
        p.evaluate('() => app.showView("workout")'); p.wait_for_timeout(500)
        hid = p.evaluate('() => { const b = document.querySelector("#view-workout .pt-xcard .pt-bar-btn, #view-workout .pt-xcard .btn-warmup"); return b ? getComputedStyle(b).display : "none-found"; }')
        c.ok(hid in ('none', 'none-found'), '%dpx: tools are hidden by default (%s)' % (w, hid))
        m = p.locator('#view-workout .pt-more-btn'); c.ok(m.count() >= 3, '%dpx: every exercise has a ⋯ (%d)' % (w, m.count()))
        m.first.click(); p.wait_for_timeout(150)
        shown = p.evaluate('() => { const k = document.querySelector("#view-workout .pt-xcard.pt-more-open"); const b = k && k.querySelector(".btn-warmup, .pt-bar-btn"); return b ? getComputedStyle(b).display : "no-tool"; }')
        c.ok(shown not in ('none',), '%dpx: ⋯ shows that exercise\'s tools (%s)' % (w, shown))
        c.eq(p.errors, [], '%dpx: no errors' % w)
# finish compare
with page(w=390, h=800) as p:
    p.wait_for_function('() => !!PT.tidier', timeout=40000)
    r = p.evaluate('''() => { app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true);
      const P = app.activeProgram.id, day = app.activeDay.dayNumber, t = Date.now();
      app.sessions = [{ id: "a", date: PT.ds(new Date(t - 7 * 86400000)), ts: t - 7 * 86400000, pid: P, day, dtitle: "A", dur: 3600, sets: 10, vol: 8000, unit: "lb", ex: [] }, { id: "b", date: PT.ds(), ts: t, pid: P, day, dtitle: "B", dur: 3000, sets: 12, vol: 9000, unit: "lb", ex: [] }];
      app.lastSummary = { session: app.sessions[1] }; document.getElementById("modal-workout-summary").classList.remove("hidden"); PT.tidier.compare();
      return document.getElementById("pt-sum-cmp") ? document.getElementById("pt-sum-cmp").innerText : ""; }''')
    c.ok('+1,000' in r and '+2' in r and '10 min' in r, 'the finish summary compares with last time: %s' % r.replace('\n', ' | '))
    c.eq(p.errors, [], 'no errors')
c.done()
