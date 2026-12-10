"""3.42.2 The exercise picker opens on movements (by muscle); typing gives the normal list."""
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
    n = p.locator('[data-pg="open"]').count()
    c.ok(n >= 60, 'opening the picker shows all the movements (%d)' % n)
    names = p.evaluate('() => [...document.querySelectorAll("[data-pg=open]")].map(b => b.innerText.split("\\n")[0].replace("★ ", ""))')
    c.ok('Bench press (flat)' in names and 'Incline press' in names and 'Decline press' in names and 'Squat' in names, 'flat, incline, decline and squat are all there')
    heads = p.evaluate('() => [...document.querySelectorAll("#ex-list-container p")].map(x => x.innerText)')
    c.ok(heads[:2] == ['CHEST', 'BACK'] or heads[:2] == ['Chest', 'Back'], 'grouped by muscle, chest first: %s' % heads[:3])
    # a muscle chip narrows the groups
    p.locator('[data-pg="cat"]:has-text("Legs")').first.click(); p.wait_for_timeout(250)
    names2 = p.evaluate('() => [...document.querySelectorAll("[data-pg=open]")].map(b => b.innerText.split("\\n")[0].replace("★ ", ""))')
    c.ok('Squat' in names2 and 'Bench press (flat)' not in names2, 'the Legs chip keeps only leg movements')
    p.locator('[data-pg="cat"]:has-text("All")').first.click(); p.wait_for_timeout(250)
    # open Incline press, narrow by equipment
    p.locator('[data-pg="open"]:has-text("Incline press")').first.click(); p.wait_for_timeout(300)
    rows = p.evaluate('() => document.getElementById("ex-list-container").innerText')
    c.ok('Incline Bench Press' in rows, 'the group shows its exercises')
    c.eq(p.locator('[data-pg="back"]').count(), 1, 'there is a way back')
    kits = p.evaluate('() => [...document.querySelectorAll("[data-pg=kit]")].map(b => b.innerText)')
    c.ok(len(kits) >= 3 and kits[0].startswith('All'), 'equipment chips: %s' % kits)
    p.locator('[data-pg="kit"]:has-text("Dumbbell")').first.click(); p.wait_for_timeout(300)
    rows = p.evaluate('() => document.getElementById("ex-list-container").innerText')
    c.ok('Dumbbell' in rows and 'Barbell Incline' not in rows and 'Smith' not in rows, 'the Dumbbell chip keeps only dumbbell ones')
    before = p.evaluate('() => app.activeDay.exercises.length')
    p.locator('#ex-list-container button:has-text("Incline")').first.click(); p.wait_for_timeout(500)
    c.eq(p.evaluate('() => app.activeDay.exercises.length'), before + 1, 'picking an exercise from a group adds it to the day')
    # back goes to the groups again
    p.evaluate(OPEN); p.wait_for_timeout(300)
    c.ok(p.locator('[data-pg="open"]').count() >= 60, 'opening again starts on the groups (not inside the last one)')
    # typing gives the normal list
    p.fill('#ex-search-input', 'bench'); p.wait_for_timeout(400)
    c.eq(p.locator('[data-pg="open"]').count(), 0, 'typing shows no groups')
    c.ok(p.evaluate('() => document.getElementById("ex-list-container").innerText.includes("Barbell Bench Press")'), 'but the exercises that match')
    p.fill('#ex-search-input', ''); p.wait_for_timeout(300)
    c.ok(p.locator('[data-pg="open"]').count() >= 60, 'clearing the search brings the groups back')
    # swap: starts on the muscle of the exercise, with the suggestions on top
    p.evaluate('() => app.openExerciseSelector("swap", 0)'); p.wait_for_timeout(400)
    c.ok(p.locator('[data-pg="open"]').count() >= 3, 'swap shows movements too (%d)' % p.locator('[data-pg="open"]').count())
    c.eq(p.errors, [], 'no errors')
c.done()
