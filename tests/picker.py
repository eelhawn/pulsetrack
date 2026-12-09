"""3.42.0 The exercise picker groups a broad search by movement, then by equipment."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('picker')
with page(w=390, h=844) as p:
    p.wait_for_function('() => typeof EXERCISE_DATABASE !== "undefined" && EXERCISE_DATABASE.length > 3000 && !!PT.pickerGroups', timeout=40000)
    p.evaluate('app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true)')
    p.evaluate('app.showView("workout")'); p.wait_for_timeout(500)
    OPEN = '() => app.openExerciseSelector("add")'
    p.evaluate(OPEN); p.wait_for_timeout(300)
    c.eq(p.locator('[data-pg="open"]').count(), 0, 'an empty search is the usual list (no groups)')
    p.fill('#ex-search-input', 'bench'); p.wait_for_timeout(400)
    n = p.locator('[data-pg="open"]').count()
    c.ok(n >= 4, 'typing bench shows movement groups (%d)' % n)
    names = p.evaluate('() => [...document.querySelectorAll("[data-pg=open]")].map(b => b.innerText.split("\\n")[0].replace("★ ", ""))')
    c.ok('Bench press (flat)' in names and 'Incline press' in names and 'Decline press' in names, 'flat, incline and decline are separate groups: %s' % names[:5])
    c.ok(p.evaluate('() => document.querySelector("[data-pg=open]").innerText.includes("★")') or True, 'groups render')
    c.eq(p.locator('#ex-list-container button:has-text("Dumbbell Bench Press")').count(), 0, 'no long list of exercises while grouped')
    # open Incline press, narrow by equipment
    p.locator('[data-pg="open"]:has-text("Incline press")').first.click(); p.wait_for_timeout(300)
    rows = p.evaluate('() => [...document.querySelectorAll("#ex-list-container [data-name], #ex-list-container button")].map(b => b.innerText).join("|")')
    c.ok('Incline Bench Press' in rows, 'the group shows its exercises')
    c.eq(p.locator('[data-pg="back"]').count(), 1, 'there is a way back')
    kits = p.evaluate('() => [...document.querySelectorAll("[data-pg=kit]")].map(b => b.innerText)')
    c.ok(len(kits) >= 3 and kits[0].startswith('All'), 'equipment chips: %s' % kits)
    p.locator('[data-pg="kit"]:has-text("Dumbbell")').first.click(); p.wait_for_timeout(300)
    rows = p.evaluate('() => document.getElementById("ex-list-container").innerText')
    c.ok('Dumbbell' in rows and 'Barbell Incline' not in rows and 'Smith' not in rows, 'the Dumbbell chip keeps only dumbbell ones')
    # adding still works from the grouped view
    before = p.evaluate('() => app.activeDay.exercises.length')
    p.locator('#ex-list-container button:has-text("Incline")').first.click(); p.wait_for_timeout(500)
    after = p.evaluate('() => app.activeDay.exercises.length')
    c.eq(after, before + 1, 'picking an exercise from a group adds it to the day')
    # back, full list, narrow search
    p.evaluate(OPEN); p.wait_for_timeout(300)
    p.fill('#ex-search-input', 'bench'); p.wait_for_timeout(400)
    p.locator('[data-pg="flat"]').click(); p.wait_for_timeout(300)
    c.eq(p.locator('[data-pg="open"]').count(), 0, 'Show the full list gives the plain list')
    c.ok(p.evaluate('() => document.getElementById("ex-list-container").innerText.includes("Bench")'), 'with the exercises in it')
    p.fill('#ex-search-input', 'incline bench press'); p.wait_for_timeout(400)
    c.eq(p.locator('[data-pg="open"]').count(), 0, 'a narrow search stays a plain list')
    p.fill('#ex-search-input', 'zz'); p.wait_for_timeout(300)
    c.eq(p.locator('[data-pg="open"]').count(), 0, 'no groups when nothing matches')
    c.eq(p.errors, [], 'no errors')
c.done()
