"""3.43.0 Home -> Calendar opens a full-screen calendar, not the side menu."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('bigcal')
for w in (390, 360):
    with page(w=w, h=800) as p:
        p.wait_for_function('() => !!PT.bigCal', timeout=40000)
        p.evaluate('''() => { const t = new Date(), f = n => PT.ds(new Date(t.getFullYear(), t.getMonth(), n));
          app.sessions = [{ id: "a", date: f(1), ts: 1, dtitle: "Chest", sets: 10, vol: 5000, ex: [] }, { id: "b", date: f(2), ts: 2, dtitle: "Legs", sets: 12, vol: 7000, ex: [] }, { id: "c", date: f(2), ts: 3, dtitle: "Cardio", sets: 0, vol: 0, ex: [] }];
          app.history = {}; app.sessions.forEach(s => app.history[s.date] = 1); app.showView("home"); }''')
        p.wait_for_timeout(400)
        p.click('#pt-week-cal'); p.wait_for_timeout(300)
        c.ok(p.evaluate('() => !document.getElementById("pt-bigcal").classList.contains("hidden")'), '%dpx: Calendar opens the big calendar' % w)
        c.ok(p.evaluate('() => document.getElementById("side-drawer").className.includes("-translate-x-full")'), '%dpx: and the side menu stays shut' % w)
        r = p.evaluate('() => { const b = document.getElementById("pt-bigcal").getBoundingClientRect(); return [b.width, b.height, innerWidth, innerHeight]; }')
        c.ok(r[0] >= r[2] - 1 and r[1] >= r[3] - 1, '%dpx: it fills the screen' % w)
        c.eq(p.locator('#pt-bigcal .pt-bc-d.on').count(), 2, '%dpx: the two days trained are filled' % w)
        c.ok('+1' in p.locator('#pt-bigcal .pt-bc-d.on').nth(1).inner_text(), '%dpx: a second workout the same day says +1' % w)
        c.ok('Chest' in p.locator('#pt-bigcal .pt-bc-d.on').first.inner_text(), '%dpx: a trained day names its workout' % w)
        c.ok(p.evaluate('() => document.documentElement.scrollWidth <= innerWidth + 1'), '%dpx: no sideways scroll' % w)
        lab = p.inner_text('#pt-bigcal h2'); p.click('[data-bc=next]'); p.wait_for_timeout(150)
        c.ok(p.inner_text('#pt-bigcal h2') != lab, '%dpx: the arrow changes the month' % w)
        p.click('[data-bc=today]'); p.wait_for_timeout(150)
        c.eq(p.inner_text('#pt-bigcal h2'), lab, '%dpx: Today comes back' % w)
        p.locator('#pt-bigcal .pt-bc-d.on').first.click(); p.wait_for_timeout(400)
        c.ok(p.evaluate('() => document.getElementById("pt-bigcal").classList.contains("hidden") && !document.getElementById("view-history").classList.contains("hidden")'), '%dpx: tapping a trained day opens it in History' % w)
        p.evaluate('() => { app.showView("home"); }'); p.wait_for_timeout(300)
        p.click('#pt-week-cal'); p.wait_for_timeout(200); p.click('[data-bc=close]')
        c.ok(p.evaluate('() => document.getElementById("pt-bigcal").classList.contains("hidden")'), '%dpx: the X closes it' % w)
        c.eq(p.errors, [], '%dpx: no errors' % w)
c.done()
