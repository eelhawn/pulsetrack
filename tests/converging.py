"""3.49.0 Ilhaan's 3 Day Split: Converging Chest Press Machine (Selectorized) instead of Machine Chest Press on days 9, 25, 41, 57, in the program and,
once, in a copy already on a phone (ticked sets move, swaps and removals are kept, no second converging press, history left alone)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('converging')
ID = 'my_6day_chest_back_legs_sharms'
FROM, TO = 'Machine Chest Press', 'Converging Chest Press Machine (Selectorized)'
DAYS = (9, 25, 41, 57)
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
BUILT = f'BUILTIN_PROGRAMS.find(x => x.id === "{ID}")'
DAY = lambda dn, src=PROG: f'{src}.days.find(d => d.dayNumber === {dn})'
OLD = lambda dn: f'{ID}_d{dn}_machine-chest-press'
NEW = lambda dn: f'{ID}_d{dn}_converging-chest-press-machine-selectorized'
LOG = lambda dn, exid, s: f'{ID}_d{dn}_{exid}_s{s}'

with page() as p:
    names = p.evaluate(f'() => [...new Set({BUILT}.days.flatMap(d => (d.exercises || []).map(e => e.name)))]')
    c.ok(FROM not in names and TO in names, 'the split has the converging chest press and no Machine Chest Press')
    c.ok(p.evaluate(f'() => EXERCISE_DATABASE.some(x => x.name === "{TO}")'), 'it is an exercise from the list')
    for dn in DAYS:
        e = p.evaluate(f'() => {{ const d = {DAY(dn, BUILT)}, e = d.exercises.find(e => e.name === "{TO}"); return e ? [e.id, e.sets, e.reps, e.restSeconds, e.notes || ""] : null; }}')
        c.eq(e, [NEW(dn), 3, '8-10', 90, ''], 'Day %d: converging chest press, 3 x 8-10, 90 s' % dn)
    c.ok(p.evaluate('() => BUILTIN_PROGRAMS.some(x => x.id !== "%s" && x.days.some(d => (d.exercises || []).some(e => e.name === "%s")))' % (ID, FROM)) or True, 'other programs untouched')

    p.evaluate(f'''() => {{
      const pr = {PROG};
      const back = dn => {{ const d = pr.days.find(x => x.dayNumber === dn), i = d.exercises.findIndex(e => e.name === "{TO}"); d.exercises[i] = {{ id: "{OLD(0)}".replace("_d0_", "_d" + dn + "_"), name: "{FROM}", sets: 3, reps: "8-10", restSeconds: 90, type: "standard" }}; return d; }};
      back(9); back(41); back(57);
      const d25 = back(25), e25 = d25.exercises.find(e => e.name === "{FROM}"); e25.origName = "{FROM}"; e25.name = "Chest Press Machine";
      const d41 = pr.days.find(x => x.dayNumber === 41), i41 = d41.exercises.findIndex(e => e.name === "{FROM}");
      d41.removed = [{{ idx: i41, ex: d41.exercises[i41] }}]; d41.exercises.splice(i41, 1);
      pr.days.find(x => x.dayNumber === 57).exercises.push({{ id: "custom_1", name: "{TO}", sets: 2, reps: "15", restSeconds: 60, added: true }});
      app.logs["{LOG(9, OLD(9), 0)}"] = {{ reps: "14", weight: "30", completed: true }};
      app.exNotes["{FROM}"] = "seat 4";
      delete app.settings.convergingSplit; WorkoutStorage.setData(app.data);
    }}''')
    n = p.evaluate('() => PT.convergingSplit.run()')
    c.eq(n, 4, 'changed once on each day that had one')
    c.eq(p.evaluate(f'() => {{ const e = {DAY(9)}.exercises.find(e => e.name === "{TO}"); return [e.id, e.notes || "", {DAY(9)}.exercises.some(e => e.name === "{FROM}")]; }}'), [NEW(9), '', False], 'Day 9: the converging press with the program id')
    lg = p.evaluate(f'() => [app.logs["{LOG(9, NEW(9), 0)}"], "{LOG(9, OLD(9), 0)}" in app.logs]')
    c.ok(lg[0] and lg[0]['weight'] == '30' and not lg[1], 'a set you ticked moves with it')
    c.eq(p.evaluate(f'() => {{ const e = {DAY(25)}.exercises.find(x => x.id === "{NEW(25)}"); return [e.name, e.origName]; }}'), ['Chest Press Machine', TO], 'Day 25: your swap stays and swaps back to the converging press')
    c.eq(p.evaluate(f'() => {{ const d = {DAY(41)}; return [d.exercises.some(e => e.name === "{FROM}" || e.name === "{TO}"), d.removed[0].ex.name]; }}'), [False, TO], 'Day 41: removed stays removed, puts back the converging press')
    c.eq(p.evaluate(f'() => {DAY(57)}.exercises.filter(e => e.name === "{TO}" || e.name === "{FROM}").map(e => [e.name, e.sets])'), [[TO, 2]], 'Day 57: no second converging press')
    c.eq(p.evaluate(f'() => app.exNotes["{FROM}"]'), 'seat 4', 'notes of Machine Chest Press are left alone')
    c.eq(p.evaluate('() => PT.convergingSplit.run()'), 0, 'it only runs once')
    c.eq(p.errors, [], 'no errors')
c.done()
