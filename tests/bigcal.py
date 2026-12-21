"""3.43.0 Home -> Calendar opens a full-screen calendar, not the side menu."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('bigcal')
for w in (390, 360):
    with page(w=w, h=800) as p:
        p.wait_for_function('() => !!PT.bigCal', timeout=40000)
        p.evaluate('() => app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true)')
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
        p.locator('#pt-bigcal .pt-bc-d.on').first.click(); p.wait_for_timeout(300)
        c.ok('Chest' in p.inner_text('.pt-bc-sheet'), '%dpx: tapping a trained day shows a sheet with that day' % w)
        p.click('[data-bc=hist]'); p.wait_for_timeout(400)
        c.ok(p.evaluate('() => document.getElementById("pt-bigcal").classList.contains("hidden") && !document.getElementById("view-history").classList.contains("hidden")'), '%dpx: and Open in History goes there' % w)
        p.evaluate('() => { app.showView("home"); }'); p.wait_for_timeout(300)
        p.click('#pt-week-cal'); p.wait_for_timeout(200); p.click('[data-bc=close]')
        c.ok(p.evaluate('() => document.getElementById("pt-bigcal").classList.contains("hidden")'), '%dpx: the X closes it' % w)
        p.click('#pt-week-cal'); p.wait_for_timeout(200)
        c.ok(p.locator('#pt-bigcal .pt-bc-d.plan').count() >= 1, '%dpx: days still to come show the plan (%d)' % (w, p.locator('#pt-bigcal .pt-bc-d.plan').count())) if p.evaluate('() => { const t = new Date(); return t.getDate() < 25; }') else None
        # work day: mark a day to come, the plan skips it
        pl0 = p.evaluate('() => [...document.querySelectorAll("#pt-bigcal .pt-bc-d.plan")].map(b => b.dataset.ds)')
        if pl0:
            first = pl0[0]; title0 = p.evaluate('(d) => document.querySelector(`#pt-bigcal [data-ds="${d}"] span`).innerText', first)
            p.locator('#pt-bigcal [data-ds="%s"]' % first).click(); p.wait_for_timeout(200)
            p.click('#pt-daysheet [data-kind=work]'); p.wait_for_timeout(250)
            c.ok(p.evaluate('(d) => document.querySelector(`#pt-bigcal [data-ds="${d}"]`).classList.contains("off")', first), '%dpx: a day marked as work shows as Work' % w)
            pl1 = p.evaluate('() => [...document.querySelectorAll("#pt-bigcal .pt-bc-d.plan")].map(b => b.dataset.ds)')
            c.ok(first not in pl1 and p.evaluate('(d) => document.querySelector(`#pt-bigcal [data-ds="${d}"] span`).innerText', pl1[0]) == title0, '%dpx: the plan skips it and moves the next workout forward' % w)
            p.locator('#pt-bigcal [data-ds="%s"]' % first).click(); p.wait_for_timeout(200); p.click('#pt-daysheet [data-bc=off]'); p.wait_for_timeout(250)
            c.ok(not p.evaluate('(d) => document.querySelector(`#pt-bigcal [data-ds="${d}"]`).classList.contains("off")', first), '%dpx: Remove work day puts it back' % w)
        c.ok(p.evaluate('() => (app.settings.timeOff || []).length === 0'), '%dpx: removing it clears the streak list again' % w)
        p.click('[data-bc=badges]'); p.wait_for_timeout(200)
        c.ok(p.evaluate('() => document.getElementById("pt-bigcal").classList.contains("hidden") && !document.getElementById("view-progress").classList.contains("hidden") && app._progTab === "badges"'), '%dpx: the Badges button jumps to your badges' % w)
        c.eq(p.errors, [], '%dpx: no errors' % w)
with page(w=390, h=800) as p:
    p.wait_for_function('() => !!PT.dayOff', timeout=40000)
    p.evaluate('() => { app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true); app.sessions = []; app.showView("home"); }'); p.wait_for_timeout(500)
    p.locator('#home-week .pt-wd.pt-today').first.click(); p.wait_for_timeout(300)
    c.ok(p.locator('#pt-daysheet [data-kind=work]').count() == 1, 'tapping a day in This week opens the day sheet')
    p.click('#pt-daysheet [data-kind=sick]'); p.wait_for_timeout(300)
    c.ok(p.evaluate('() => app.settings.timeOff.some(o => o.kind === "sick" && o.from === PT.ds())') and '🤒' in p.inner_text('#home-week .pt-wd.pt-today'), 'a sick day is marked and shows on the Home strip')
    p.locator('#home-week .pt-wd.pt-today').first.click(); p.wait_for_timeout(300); p.click('#pt-daysheet [data-kind=""]'); p.wait_for_timeout(300)
    c.ok(p.evaluate('() => app.settings.timeOff.length === 0'), 'and Remove puts it back')
    # an old 3.44.0 work day moves to the streak list
    p.evaluate('() => { app.settings.offDays = { "2030-01-02": "Work" }; PT.dayOff.sheet("2030-01-03"); }'); p.wait_for_timeout(200)
    c.ok(p.evaluate('() => app.settings.timeOff.some(o => o.kind === "work" && o.from === "2030-01-02") && !app.settings.offDays'), 'work days saved by 3.44.0 are moved over')
    c.eq(p.errors, [], 'no errors')
c.done()
