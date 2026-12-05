"""3.35.0 one exercise with or without weight (the owner: "all the exercises that are like example Russian twists and weighted Russian twists
js merge them into one"). The library has no "Weighted Russian Twists" (or the other eleven) any more: the old names are other names of the
plain exercise, which reads the weight box the same way (0 = your body, a number = what you add). Programs say "Chin-Ups" with "Add weight."
in the note; Ilhaan's split says "Decline Sit-Ups" (its note already says to hold a plate). A phone's copy is merged: programs, history, PRs,
last-time weights, notes, favourites and rest times, and logged sets stay. openGym's "Weighted X" joins a plain X the same way."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('oneweighted')
PAIRS = [('Weighted Chest Dips', 'Chest Dips'), ('Weighted Push-Ups', 'Push-Ups'), ('Weighted Pull-Ups', 'Pull-Ups'), ('Weighted Back Extensions', 'Back Extensions'),
         ('Weighted Chin-Ups', 'Chin-Ups'), ('Weighted Triceps Dips', 'Triceps Dips'), ('Weighted Bench Dips', 'Bench Dips'), ('Weighted Crunches', 'Crunches'),
         ('Weighted Plank (Time)', 'Plank'), ('Weighted Russian Twists', 'Russian Twists'), ('Weighted Sit-Ups', 'Sit-Ups'), ('Weighted Decline Sit-Ups', 'Decline Sit-Ups')]
OTHER = [('Medicine Ball Russian Twist', 'Russian Twists'), ('Weighted Dips', 'Triceps Dips'), ('Close-Grip Weighted Dip', 'Triceps Dips'), ('Weighted Sit-ups', 'Sit-Ups'),
         ('Decline Weighted Sit-Up', 'Decline Sit-Ups'), ('Pull Up (Weighted)', 'Pull-Ups'), ('Weighted Hyperextension', 'Back Extensions'), ('Weighted Inverted Row', 'Inverted Rows'),
         ('Weighted Decline Crunch', 'Decline Crunches'), ('Weighted Sissy Squat', 'Sissy Squats')]
MINE = 'my_6day_chest_back_legs_sharms'
CANON = '(ns) => ns.map(n => { const e = PT.exCanon(n); return e ? e.name : null; })'

with page() as p:
    # ---- the library
    names = [a for a, b in PAIRS]
    c.eq(p.evaluate('(ns) => EXERCISE_DATABASE.filter(e => ns.includes(e.name)).map(e => e.name)', names), [], 'none of the twelve "Weighted …" exercises is in the library')
    c.eq(p.evaluate(CANON, names), [b for a, b in PAIRS], 'each old name is the plain exercise')
    c.eq(p.evaluate(CANON, [a for a, b in OTHER]), [b for a, b in OTHER], 'and the names they went by (and openGym\'s weighted ones) too')
    c.eq(p.evaluate('() => PT.exCanon("Weighted Scissor Crunch").name'), 'Weighted Scissor Crunch', 'Weighted Scissor Crunch has no plain twin and stays')
    tips = p.evaluate('(ns) => ns.map(n => PT.exCanon(n).tips.filter(t => /for more load|add weight/i.test(t)).length)', [b for a, b in PAIRS])
    c.eq(tips, [1] * 12, 'every plain one has one tip on adding weight')
    c.eq(p.evaluate('() => ["Russian Twists", "Pull-Ups", "Decline Sit-Ups", "Chest Dips"].map(n => app.setText(n, { w: 25, r: 12, bx: 1 }))'), ['BW+25 × 12'] * 4, 'a number is the weight you add: BW+25 × 12')

    # ---- the programs
    c.eq(p.evaluate('() => BUILTIN_PROGRAMS.flatMap(p => p.days.flatMap(d => d.exercises)).filter(e => PT.oneWeighted.plainOf(e.name)).map(e => e.name)'), [], 'no program uses an old name')
    split = p.evaluate('''(id) => BUILTIN_PROGRAMS.find(p => p.id === id).days.filter(d => /Core & Cardio/.test(d.title)).map(d => [d.exercises[0].name, d.exercises[0].id, d.exercises[0].notes])''', MINE)
    c.eq(sorted(set(x[0] for x in split)), ['Decline Sit-Ups'], "Ilhaan's split: Decline Sit-Ups on every Core & Cardio day (%d)" % len(split))
    c.ok(all(x[1].endswith('_weighted-decline-sit-ups') for x in split), 'with the same ids, so logged sets stay where they are')
    c.ok(all('Hold a plate or dumbbell' in x[2] and 'Add weight' not in x[2] for x in split), 'its note already says to hold a plate (no extra note)')
    arn = p.evaluate('() => BUILTIN_PROGRAMS.find(p => p.id === "arnold_blueprint_8wk").days.find(d => d.dayNumber === 7).exercises.filter(e => e.name === "Chin-Ups").map(e => e.notes || "")')
    c.eq(arn, ['Add weight.', ''], 'a day with both: the weighted one is Chin-Ups with "Add weight.", the other stays plain')
    c.eq(p.evaluate('() => BUILTIN_PROGRAMS.find(p => p.id === "dorian_yates_1987_92_build").days.flatMap(d => d.exercises).filter(e => e.name === "Chin-Ups").map(e => e.notes)')[0], 'Add weight. To failure.', 'the note keeps what it said')

    # ---- a phone's own copy from before
    p.evaluate('''(id) => {
      const pr = app.data.programs.find(x => x.id === id), d = pr.days.find(x => x.dayNumber === 4), ex = d.exercises[0];
      ex.name = "Weighted Decline Sit-Ups"; d.orig = JSON.parse(JSON.stringify(d.exercises));
      app.logs[app.getLogKey(id, 4, ex.id, 0)] = { weight: "25", reps: "50", completed: true }; WorkoutStorage.saveLogs(app.logs);
      const ar = app.data.programs.find(x => x.id === "arnold_blueprint_8wk");
      if (ar) { const e = ar.days.find(x => x.dayNumber === 7).exercises.find(x => x.name === "Chin-Ups"); e.name = "Weighted Chin-Ups"; delete e.notes; }
      const day = PT.ds(new Date(Date.now() - 3 * 86400000)), day2 = PT.ds(new Date(Date.now() - 86400000));
      app.sessions.push({ id: "ow1", date: day, ts: Date.now() - 3 * 86400000, name: "Core", ex: [{ name: "Weighted Russian Twists", sets: [{ w: 25, r: 12, bx: 1, bw: 180 }] }, { name: "Weighted Pull-Ups", sets: [{ w: 45, r: 5, a: 0 }] }], vol: 0, sets: 2, unit: "lb", dur: 1800 });
      app.sessions.push({ id: "ow2", date: day2, ts: Date.now() - 86400000, name: "Core", ex: [{ name: "Russian Twists", sets: [{ w: 0, r: 20 }] }], vol: 0, sets: 1, unit: "lb", dur: 900 });
      app.saveSessions();
      app.lastPerf["Weighted Russian Twists"] = [{ weight: "25", reps: "12" }]; WorkoutStorage.saveLastPerf(app.lastPerf);
      app.exNotes["Weighted Russian Twists"] = "hold the 25 plate"; PT.save(STORAGE_KEY_EXNOTES, app.exNotes);
      app.settings.favEx = ["Russian Twists", "Weighted Russian Twists"]; app.settings.restOverrides = Object.assign({}, app.settings.restOverrides, { "Weighted Russian Twists": 75 });
      WorkoutStorage.saveSettings(app.settings); WorkoutStorage.setData(app.data);
    }''', MINE)
    found = p.evaluate('() => PT.oneWeighted.found()')
    c.eq(sorted(found.items()), [('Weighted Chin-Ups', 'Chin-Ups'), ('Weighted Decline Sit-Ups', 'Decline Sit-Ups'), ('Weighted Pull-Ups', 'Pull-Ups'), ('Weighted Russian Twists', 'Russian Twists')], 'it finds the old names on the phone')
    c.eq(p.evaluate('() => PT.oneWeighted.run()'), 4, 'and merges them')
    d4 = p.evaluate('''(id) => { const d = app.data.programs.find(x => x.id === id).days.find(x => x.dayNumber === 4), ex = d.exercises[0];
      return [ex.name, d.orig[0].name, ex.notes, !!(app.logs[app.getLogKey(id, 4, ex.id, 0)] || {}).completed]; }''', MINE)
    c.eq(d4[:2], ['Decline Sit-Ups', 'Decline Sit-Ups'], "Ilhaan's Day 4 (and the copy Reset goes back to) says Decline Sit-Ups")
    c.ok('Hold a plate' in d4[2] and 'Add weight' not in d4[2] and d4[3], 'its note is as it was and the ticked set is still ticked')
    c.eq(p.evaluate('() => { const ar = app.data.programs.find(x => x.id === "arnold_blueprint_8wk"); return ar ? ar.days.find(x => x.dayNumber === 7).exercises.filter(e => e.name === "Chin-Ups").map(e => e.notes || "") : null; }'), ['Add weight.', ''], 'a moved program exercise gets "Add weight."')
    hist = p.evaluate('''() => [app.sessions.filter(s => s.ex.some(e => e.name === "Russian Twists")).map(s => s.id).sort(), app.sessions.find(s => s.id === "ow1").ex.map(e => e.name),
      app.setText("Russian Twists", app.sessions.find(s => s.id === "ow1").ex[0].sets[0])]''')
    c.eq(hist, [['ow1', 'ow2'], ['Russian Twists', 'Pull-Ups'], 'BW+25 × 12'], 'one history: both workouts under Russian Twists, the weighted set still BW+25 × 12')
    rest = p.evaluate('''() => [Object.keys(app.lastPerf).filter(k => /Russian Twists/.test(k)), app.exNotes["Russian Twists"], app.settings.favEx.filter(n => /Russian/.test(n)),
      app.settings.restOverrides["Russian Twists"], /Weighted (Russian Twists|Pull-Ups|Decline Sit-Ups|Chin-Ups)/.test(JSON.stringify([app.sessions, app.prs, app.prBase, app.lastPerf, app.exNotes, app.data, app.settings.favEx, app.settings.restOverrides]))]''')
    c.eq(rest, [['Russian Twists'], 'hold the 25 plate', ['Russian Twists'], 75, False], 'last time, the note, the favourite and the rest time moved, and no old name is left')
    c.eq(p.evaluate('() => PT.oneWeighted.run()'), 0, 'nothing left to do the second time')
    p.evaluate('() => app.showView("library")'); p.wait_for_timeout(200)
    p.evaluate('() => { const q = document.getElementById("lib-search"); q.value = "russian twist"; q.dispatchEvent(new Event("input", { bubbles: true })); }'); p.wait_for_timeout(300)
    lib = p.evaluate('() => [...document.querySelectorAll("#lib-list .lbx-name")].map(x => x.firstChild.textContent)')
    c.ok('Russian Twists' in lib and 'Weighted Russian Twists' not in lib, 'the library lists Russian Twists once (%s)' % ', '.join(lib[:6]))

    # ---- a backup from before, restored: merged at the next start
    p.evaluate('''() => { app.sessions.push({ id: "ow3", date: PT.ds(), ts: Date.now(), name: "Abs", ex: [{ name: "Weighted Crunches", sets: [{ w: 10, r: 15, bx: 1 }] }], vol: 0, sets: 1, unit: "lb", dur: 600 }); app.saveSessions(); }''')
    p.reload(); p.wait_for_timeout(900)
    c.eq(p.evaluate('() => app.sessions.find(s => s.id === "ow3").ex[0].name'), 'Crunches', 'an old name that comes back (a restored backup) is merged at the next start')
    c.eq(p.evaluate('() => app.sessions.find(s => s.id === "ow1").ex[0].name'), 'Russian Twists', 'and the merge was saved')

    # ---- openGym
    p.evaluate('''() => { app.sessions.push({ id: "ow4", date: PT.ds(), ts: Date.now(), name: "Abs", ex: [{ name: "Weighted Front Plank", sets: [{ w: 25, r: 1, bx: 1 }] }], vol: 0, sets: 1, unit: "lb", dur: 600 }); app.saveSessions(); }''')
    p.reload()
    p.wait_for_function('() => PT.og && PT.og.list().length > 2400', timeout=20000); p.wait_for_timeout(300)
    og = p.evaluate('''() => [PT.oneWeighted.folded().map(x => x.join(" > ")), EXERCISE_DATABASE.filter(e => /^(Weighted Front Plank|Weighted Muscle Up|Weighted Plate Push Up)$/.test(e.name)).length,
      ["Weighted Front Plank", "Weighted Muscle Up", "Weighted Plate Push Up", "Weighted Squat", "Weighted Russian Twist (Legs Up)"].map(n => PT.exCanon(n).name)]''')
    c.ok('Weighted Front Plank > Front Plank' in og[0] and 'Weighted Muscle Up > Muscle Up' in og[0] and 'Weighted Plate Push Up > Push-Ups' in og[0], "openGym's weighted twins join their plain one (%d)" % len(og[0]))
    c.eq(og[1:], [0, ['Front Plank', 'Muscle Up', 'Push-Ups', 'Weighted Squat', 'Weighted Russian Twist (Legs Up)']], 'and leave the list; a squat (a barbell lift) and one with no plain twin stay')
    c.eq(p.evaluate('() => [EXERCISE_DATABASE.filter(e => e.og).length, PT.og.merged()]'), p.evaluate('() => { const n = EXERCISE_DATABASE.filter(e => e.og).length; return [n, n]; }'), 'the openGym count matches the list')
    c.eq(p.evaluate('() => app.sessions.find(s => s.id === "ow4").ex[0].name'), 'Front Plank', 'a workout with an openGym weighted one moves over once openGym has loaded')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
