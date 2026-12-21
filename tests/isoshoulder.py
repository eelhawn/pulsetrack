"""3.52.0 Ilhaan's 3 Day Split: Iso-Lateral Plate-Loaded Shoulder Press (Hammer Strength) instead of Machine Shoulder Press on days 11, 27, 43, 59,
in the program and, once, in a copy already on a phone (ticked sets move, swaps and removals are kept, no second copy, history left alone)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('isoshoulder')
ID = 'my_6day_chest_back_legs_sharms'
FROM, TO = 'Machine Shoulder Press', 'Iso-Lateral Plate-Loaded Shoulder Press (Hammer Strength)'
DAYS = (11, 27, 43, 59)
SLUG = 'iso-lateral-plate-loaded-shoulder-press-hammer-strength'
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
BUILT = f'BUILTIN_PROGRAMS.find(x => x.id === "{ID}")'
DAY = lambda dn, src=PROG: f'{src}.days.find(d => d.dayNumber === {dn})'
OLD = lambda dn: f'{ID}_d{dn}_machine-shoulder-press'
NEW = lambda dn: f'{ID}_d{dn}_{SLUG}'
LOG = lambda dn, exid, s: f'{ID}_d{dn}_{exid}_s{s}'

with page() as p:
    c.eq(p.evaluate(f'() => {BUILT}.days.filter(d => d.exercises.some(e => e.name === "{TO}")).map(d => d.dayNumber)'), list(DAYS), 'the iso-lateral press is on days 11, 27, 43, 59')
    c.ok(p.evaluate(f'() => !{BUILT}.days.some(d => d.exercises.some(e => e.name === "{FROM}"))'), 'no Machine Shoulder Press left in the split')
    c.ok(p.evaluate(f'() => EXERCISE_DATABASE.some(x => x.name === "{TO}")'), 'it is an exercise from the list')
    for dn in DAYS:
        e = p.evaluate(f'() => {{ const e = {DAY(dn, BUILT)}.exercises.find(e => e.name === "{TO}"); return [e.id, e.sets, e.reps, e.restSeconds]; }}')
        c.eq(e, [NEW(dn), 3, '6-8', 120], 'Day %d: 3 x 6-8, 120 s, same place' % dn)
    c.ok(p.evaluate(f'() => {DAY(3, BUILT)}.exercises.some(e => e.name === "Dumbbell Shoulder Press")'), 'the dumbbell shoulder press days are left alone')

    p.evaluate(f'''() => {{
      const pr = {PROG};
      const back = dn => {{ const d = pr.days.find(x => x.dayNumber === dn), i = d.exercises.findIndex(e => e.name === "{TO}"); d.exercises[i] = {{ id: "{OLD(0)}".replace("_d0_", "_d" + dn + "_"), name: "{FROM}", sets: 3, reps: "6-8", restSeconds: 120, type: "standard" }}; return d; }};
      back(11); back(43); back(59);
      const d27 = back(27), e27 = d27.exercises.find(e => e.name === "{FROM}"); e27.origName = "{FROM}"; e27.name = "Lever Shoulder Press";
      const d59 = pr.days.find(x => x.dayNumber === 59), i59 = d59.exercises.findIndex(e => e.name === "{FROM}");
      d59.removed = [{{ idx: i59, ex: d59.exercises[i59] }}]; d59.exercises.splice(i59, 1);
      pr.days.find(x => x.dayNumber === 43).exercises.push({{ id: "custom_1", name: "{TO}", sets: 2, reps: "10", restSeconds: 60, added: true }});
      app.logs["{LOG(11, OLD(11), 0)}"] = {{ reps: "7", weight: "90", completed: true }};
      app.exNotes["{FROM}"] = "seat 3";
      delete app.settings.isoShoulderSplit; WorkoutStorage.setData(app.data);
    }}''')
    c.eq(p.evaluate('() => PT.isoShoulderSplit.run()'), 4, 'changed once on each of the four days')
    c.eq(p.evaluate(f'() => {{ const e = {DAY(11)}.exercises.find(e => e.name === "{TO}"); return [e.id, {DAY(11)}.exercises.some(e => e.name === "{FROM}")]; }}'), [NEW(11), False], 'Day 11: the iso-lateral press with the program id')
    lg = p.evaluate(f'() => [app.logs["{LOG(11, NEW(11), 0)}"], "{LOG(11, OLD(11), 0)}" in app.logs]')
    c.ok(lg[0] and lg[0]['weight'] == '90' and not lg[1], 'a set you ticked moves with it')
    c.eq(p.evaluate(f'() => {{ const e = {DAY(27)}.exercises.find(x => x.id === "{NEW(27)}"); return [e.name, e.origName]; }}'), ['Lever Shoulder Press', TO], 'Day 27: your swap stays and swaps back to the iso-lateral press')
    c.eq(p.evaluate(f'() => {{ const d = {DAY(59)}; return [d.exercises.some(e => e.name === "{FROM}" || e.name === "{TO}"), d.removed[0].ex.name]; }}'), [False, TO], 'Day 59: removed stays removed')
    c.eq(p.evaluate(f'() => {DAY(43)}.exercises.filter(e => e.name === "{TO}" || e.name === "{FROM}").map(e => [e.name, e.sets])'), [[TO, 2]], 'Day 43: no second copy')
    c.eq(p.evaluate(f'() => app.exNotes["{FROM}"]'), 'seat 3', 'notes of Machine Shoulder Press are left alone')
    c.ok(p.evaluate(f'() => {DAY(3)}.exercises.some(e => e.name === "Dumbbell Shoulder Press")'), 'Dumbbell shoulder press days untouched')
    c.eq(p.evaluate('() => PT.isoShoulderSplit.run()'), 0, 'it only runs once')
    c.eq(p.errors, [], 'no errors')
c.done()
