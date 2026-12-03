"""3.31.0 the exercise library, easier on the eyes (the owner: "make tje exercise library better its so hard on the eyes"). It was up to 300
identical boxes (everything past the first 300 only by searching), each with a bold name, "No sessions logged" and a dash. Now: muscle chips
with counts (All, Logged, Chest ...), Your lifts first (strongest first, est. 1RM and last top set, six then Show all), then every exercise
A to Z under letter headings, one quiet line each with the muscle on the right (the equipment once you pick a muscle, your 1RM if logged)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('library')
LIFTS = ["Bench Press", "Lat Pulldown", "Squat", "Dumbbell Incline Press", "Leg Press", "Hammer Curls", "Triceps Pushdown", "Lateral Raises"]
SEED = '''(names) => { const t = Date.now(), W = { "Bench Press": 190, "Lat Pulldown": 150, "Squat": 225, "Dumbbell Incline Press": 70, "Leg Press": 360, "Hammer Curls": 35, "Triceps Pushdown": 60, "Lateral Raises": 25 };
  for (let i = 1; i < 4; i++) app.sessions.push({ id: "l" + i, date: PT.ds(new Date(t - i * 3 * 864e5)), ts: t - i * 3 * 864e5, pid: "x", day: 1, dtitle: "Day", unit: "lb",
    ex: names.map(n => ({ name: n, sets: [{ w: W[n], r: 8, t: "R" }] })), vol: 1, sets: 8, prs: [] });
  app.saveSessions(); app.rebuildPRs(); app.rebuildLastPerfFor(names); app.showView("library"); }'''
ROWS = '() => [...document.querySelectorAll("#lib-list .lbx-grp:not(:first-of-type) [data-lbx], #lib-list .lbx-letter + .lbx-grp [data-lbx]")].length'
LIFTROWS = '() => [...document.querySelectorAll("#lib-list .lbx-lift .lbx-name")].map(x => x.textContent)'
CHIP = '(k) => document.querySelector(`#lbx-chips [data-libcat="${k}"]`).click()'
ROWOF = '''(n) => { const r = [...document.querySelectorAll("#lib-list .lbx-letter + .lbx-grp .lbx-row")].find(b => b.querySelector(".lbx-name").firstChild.textContent === n); return r ? r.innerText.replace(/\\s+/g, " ").trim() : null; }'''

with page(w=360, h=800) as p:
    p.evaluate(SEED, LIFTS); p.wait_for_timeout(500)
    c.ok(p.evaluate('() => { const card = document.getElementById("lib-summary").closest("div"); return getComputedStyle(card).display === "none"; }'), 'the old title card is gone (the top bar says Exercise Library)')
    chips = p.evaluate('() => [...document.querySelectorAll("#lbx-chips [data-libcat]")].map(b => [b.dataset.libcat, b.getAttribute("aria-pressed")])')
    c.eq([x[0] for x in chips[:5]], ['all', 'logged', 'Chest', 'Back', 'Legs'], 'chips: All, Logged, Chest, Back, Legs ...')
    c.eq([x[0] for x in chips if x[1] == 'true'], ['all'], 'All is picked to start')
    c.ok(p.evaluate('() => document.querySelector("#lib-only-data").closest("label").offsetParent === null'), 'the "Only show exercises with logged data" box is now the Logged chip')
    c.ok(p.evaluate('() => document.getElementById("lib-create") && document.getElementById("lib-create").closest(".lbx-count") !== null'), 'Create your own sits next to the count')

    # ---- your lifts
    c.eq(p.evaluate(LIFTROWS), ['Leg Press', 'Squat', 'Bench Press', 'Lat Pulldown', 'Dumbbell Incline Press', 'Triceps Pushdown'], 'Your lifts: strongest first, six of them')
    first = p.evaluate('() => document.querySelector("#lib-list .lbx-lift").innerText.replace(/\\s+/g, " ").trim()')
    c.ok('Last 360×8' in first and 'est. 1RM' in first and 'Legs' in first, 'each shows the est. 1RM, the last top set and the muscle (%s)' % first)
    p.evaluate('() => document.querySelector("[data-lbx-more]").click()'); p.wait_for_timeout(150)
    c.eq(len(p.evaluate(LIFTROWS)), 8, 'Show all 8 opens the rest')

    # ---- A to Z: everything, no 300 cap
    total = p.evaluate('() => app.renderLibraryView() || [...document.querySelectorAll("#lib-list .lbx-letter + .lbx-grp [data-lbx]")].length')
    want = p.evaluate('() => { const s = new Set(EXERCISE_DATABASE.map(e => e.name)); return s.size; }')
    c.ok(total >= want, 'every exercise is listed A to Z (%d rows, %d in the list)' % (total, want))
    letters = p.evaluate('() => [...document.querySelectorAll("#lib-list .lbx-letter")].map(h => h.textContent)')
    c.ok(letters[:3] == ['#', 'A', 'B'] and 'Z' in letters, 'under letter headings (%s ... %s)' % (letters[:3], letters[-1:]))
    late = p.evaluate('() => EXERCISE_DATABASE.map(e => e.name).sort((a, b) => a.localeCompare(b)).filter(n => /^[W-Z]/.test(n))[0]')
    c.ok(p.evaluate(ROWOF, late) is not None, 'one near the end of the alphabet is there without searching (%s)' % late)
    c.eq(p.evaluate(ROWOF, 'Arnold Press'), 'Arnold Press Shoulders', 'a row: the name and the muscle')
    c.eq(p.evaluate(ROWOF, 'Bench Press'), 'Bench Press %s lb' % p.evaluate('() => PT.num(app.prs["Bench Press"], 1)'), 'a lift you logged shows your est. 1RM instead')
    c.ok(not p.evaluate('() => /No sessions logged/.test(document.getElementById("lib-list").innerText)'), 'no "No sessions logged" on every row')

    # ---- a muscle
    p.evaluate(CHIP, 'Chest'); p.wait_for_timeout(200)
    c.eq(p.evaluate(LIFTROWS), ['Bench Press', 'Dumbbell Incline Press'], 'Chest: your chest lifts first')
    cats = p.evaluate('() => [...new Set([...document.querySelectorAll("#lib-list .lbx-letter + .lbx-grp [data-lbx]")].map(b => { const n = b.querySelector(".lbx-name").firstChild.textContent; const e = EXERCISE_DATABASE.find(x => x.name === n) || PT.exCanon(n); return e ? e.category : "?"; }))]')
    c.eq(cats, ['Chest'], 'only chest exercises')
    c.eq(p.evaluate(ROWOF, 'Dumbbell Flyes'), 'Dumbbell Flyes Dumbbell', 'with a muscle picked the row shows the equipment')
    n = p.evaluate('() => document.querySelector("#lbx-chips [data-libcat=Chest] i").textContent')
    c.eq(p.evaluate('() => document.getElementById("lbx-n").textContent'), '%s exercises' % n, 'the count matches the chip (%s)' % n)

    # ---- logged
    p.evaluate(CHIP, 'logged'); p.wait_for_timeout(200)
    c.eq(len(p.evaluate(LIFTROWS)), 8, 'Logged: just your 8 lifts')
    c.ok(p.evaluate('() => document.getElementById("lib-only-data").checked'), 'and it ticks the old box')
    p.evaluate(CHIP, 'all'); p.wait_for_timeout(200)
    c.ok(not p.evaluate('() => document.getElementById("lib-only-data").checked') and len(p.evaluate(LIFTROWS)) == 6, 'All again: the box is cleared, six lifts')

    # ---- search
    p.fill('#lib-search', 'hammer curl'); p.wait_for_timeout(250)
    c.eq(p.evaluate(LIFTROWS), [], 'searching: no Your lifts block (they show in the results)')
    rows = p.evaluate('() => [...document.querySelectorAll("#lib-list [data-lbx] .lbx-name")].map(x => x.firstChild.textContent)')
    c.ok('Hammer Curls' in rows and all('ammer' in r or 'Hammer' in r for r in rows[:3]), 'the results match (%s)' % rows[:4])
    c.ok(p.evaluate('() => document.getElementById("lbx-n").textContent').endswith('for "hammer curl"'), 'the count says what you searched for')
    p.fill('#lib-search', 'zzzqqq'); p.wait_for_timeout(250)
    c.ok('Nothing matches' in p.evaluate('() => document.getElementById("lib-list").innerText'), 'nothing found: says so')
    p.fill('#lib-search', ''); p.wait_for_timeout(250)

    # ---- tapping a row opens the exercise sheet
    p.evaluate('() => { window.__opened = []; const o = app.openExerciseSheet.bind(app); app.openExerciseSheet = (n, ...r) => { window.__opened.push(n); return o(n, ...r); }; }')
    p.evaluate('() => [...document.querySelectorAll("#lib-list .lbx-letter + .lbx-grp .lbx-row")].find(b => b.querySelector(".lbx-name").firstChild.textContent === "Arnold Press").click()')
    p.wait_for_timeout(300)
    c.eq(p.evaluate('() => window.__opened'), ['Arnold Press'], 'tapping a row opens its sheet')
    p.evaluate('() => { const m = document.querySelector("#modal-ex-sheet, #modal-exercise-sheet"); if (m) m.classList.add("hidden"); }')
    c.ok(p.evaluate('() => document.documentElement.scrollWidth <= innerWidth + 1'), 'fits a 360 px screen')
    c.ok(p.evaluate('() => [...document.querySelectorAll("#lib-list .lbx-row")].slice(0, 40).every(b => b.getBoundingClientRect().height >= 44)'), 'rows are at least 44 px tall to tap')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
