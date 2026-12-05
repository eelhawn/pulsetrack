"""3.41.0 RPE (off until switched on), the plate picture, and the optional evening look."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('rpe')
with page(w=390, h=844) as p:
    p.wait_for_function('() => typeof PT !== "undefined" && !!PT.rpe && !!PT.platePic && !!app', timeout=40000)
    p.wait_for_timeout(600)
    p.evaluate('app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true)')
    p.evaluate('app.showView("workout")'); p.wait_for_timeout(600)
    c.eq(p.evaluate('() => !!app.settings.rpe'), False, 'RPE is off by default')
    c.eq(p.evaluate('() => document.querySelectorAll(".pt-rpe").length'), 0, 'no effort box until it is switched on')
    p.evaluate('() => PT.rpe.set(true)'); p.wait_for_timeout(300)
    n = p.evaluate('() => document.querySelectorAll("#view-workout .pt-rpe").length')
    c.ok(n > 4, 'switching it on puts an effort box on each set (%d)' % n)
    sel = p.locator('#view-workout .pt-rpe').first
    key = sel.get_attribute('data-key')
    sel.select_option('8'); p.wait_for_timeout(200)
    c.eq(p.evaluate('k => app.logs[k] && app.logs[k].rpe', key), '8', 'the choice is saved with the set')
    c.eq(p.evaluate('k => { const l = app.logs[k], ex = app.activeDay.exercises[0]; return app.entryToSet(ex, l).rpe }', key), '8', 'and it goes into the saved workout')
    c.ok(p.evaluate('() => app.setText("Bench Press", { w: "100", r: "5", rpe: "8" })').endswith('@8'), 'History shows it as @8')
    c.ok(not p.evaluate('() => app.setText("Bench Press", { w: "100", r: "5" })').endswith('@8'), 'sets without it look as before')
    p.evaluate('() => PT.rpe.set(false)'); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => document.querySelectorAll(".pt-rpe").length'), 0, 'switching it off removes the boxes')
    c.eq(p.evaluate('k => app.logs[k].rpe', key), '8', 'and keeps what was logged')
    # ---- the plate picture
    p.evaluate('() => app.openPlateCalc()'); p.wait_for_timeout(500)
    p.evaluate('() => { const i = document.getElementById("plate-target-input"); i.value = "225"; i.dispatchEvent(new Event("input", { bubbles: true })); }'); p.wait_for_timeout(500)
    r = p.evaluate('() => document.querySelectorAll("#pt-plate-pic svg rect").length')
    c.ok(r >= 4, 'the calculator draws the bar with plates on it (%d shapes)' % r)
    p.evaluate('() => { const i = document.getElementById("plate-target-input"); i.value = "135"; i.dispatchEvent(new Event("input", { bubbles: true })); }'); p.wait_for_timeout(500)
    r2 = p.evaluate('() => document.querySelectorAll("#pt-plate-pic svg rect").length')
    c.ok(0 < r2 < r, 'a lighter bar draws fewer plates (%d)' % r2)
    # ---- the evening look
    sl = lambda cfg, t: p.evaluate('([cfg, t]) => PT.look.slotNow(cfg, t)', [cfg, t])
    two = {'dayAt': '07:00', 'nightAt': '19:30'}
    three = dict(two, evening='studio-ember', eveningAt='17:30')
    c.eq(sl(two, 18 * 60), 'day', 'two looks: 18:00 is day')
    c.eq(sl(three, 12 * 60), 'day', 'three looks: noon is day')
    c.eq(sl(three, 18 * 60), 'evening', 'three looks: 18:00 is evening')
    c.eq(sl(three, 20 * 60), 'night', 'three looks: 20:00 is night')
    c.eq(sl(three, 3 * 60), 'night', 'three looks: 03:00 is still night')
    c.eq(sl(dict(three, evening=''), 18 * 60), 'day', 'an empty evening look is ignored')
c.done()
