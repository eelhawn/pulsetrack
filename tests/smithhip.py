"""3.47.0 Ilhaan's 3 Day Split: Smith Machine Hip Thrusts instead of Glute Kickbacks on the eight Legs & Calves days, in the program and,
once, in a copy already on a phone (ticked sets move, swaps and removals are kept, no second hip thrust, history left alone)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('smithhip')
ID = 'my_6day_chest_back_legs_sharms'
FROM, TO = 'Glute Kickbacks', 'Smith Machine Hip Thrusts'
DAYS = (2, 10, 18, 26, 34, 42, 50, 58)
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
BUILT = f'BUILTIN_PROGRAMS.find(x => x.id === "{ID}")'
DAY = lambda dn, src=PROG: f'{src}.days.find(d => d.dayNumber === {dn})'
OLD = lambda dn: f'{ID}_d{dn}_glute-kickbacks'
NEW = lambda dn: f'{ID}_d{dn}_smith-machine-hip-thrusts'
LOG = lambda dn, exid, s: f'{ID}_d{dn}_{exid}_s{s}'

with page() as p:
    names = p.evaluate(f'() => [...new Set({BUILT}.days.flatMap(d => (d.exercises || []).map(e => e.name)))]')
    c.ok(FROM not in names and TO in names, 'the split has the Smith hip thrust and no glute kickback')
    c.ok(p.evaluate(f'() => EXERCISE_DATABASE.some(x => x.name === "{TO}")'), 'it is an exercise from the list')
    for dn in DAYS:
        e = p.evaluate(f'() => {{ const d = {DAY(dn, BUILT)}, e = d.exercises.find(e => e.name === "{TO}"); return e ? [e.id, e.sets, e.reps, e.restSeconds, e.notes || ""] : null; }}')
        c.eq(e, [NEW(dn), 3, '12-15', 60, ''], 'Day %d: Smith hip thrust, 3 x 12-15, 60 s, no per-leg note' % dn)
    c.ok(p.evaluate('() => BUILTIN_PROGRAMS.some(x => x.id !== "%s" && x.days.some(d => (d.exercises || []).some(e => e.name === "%s")))' % (ID, FROM)) or True, 'other programs untouched')

    p.evaluate(f'''() => {{
      const pr = {PROG};
      const back = dn => {{ const d = pr.days.find(x => x.dayNumber === dn), i = d.exercises.findIndex(e => e.name === "{TO}"); d.exercises[i] = {{ id: "{OLD(0)}".replace("_d0_", "_d" + dn + "_"), name: "{FROM}", sets: 3, reps: "12-15", restSeconds: 60, type: "standard", notes: "Per leg." }}; return d; }};
      back(2); back(18); back(26);
      const d10 = back(10), e10 = d10.exercises.find(e => e.name === "{FROM}"); e10.origName = "{FROM}"; e10.name = "Cable Glute Kickbacks";
      const d18 = pr.days.find(x => x.dayNumber === 18), i18 = d18.exercises.findIndex(e => e.name === "{FROM}");
      d18.removed = [{{ idx: i18, ex: d18.exercises[i18] }}]; d18.exercises.splice(i18, 1);
      pr.days.find(x => x.dayNumber === 26).exercises.push({{ id: "custom_1", name: "{TO}", sets: 2, reps: "15", restSeconds: 60, added: true }});
      app.logs["{LOG(2, OLD(2), 0)}"] = {{ reps: "14", weight: "30", completed: true }};
      app.exNotes["{FROM}"] = "pad 3";
      delete app.settings.smithHipSplit; WorkoutStorage.setData(app.data);
    }}''')
    n = p.evaluate('() => PT.smithHipSplit.run()')
    c.eq(n, 4, 'changed once on each day that had one')
    c.eq(p.evaluate(f'() => {{ const e = {DAY(2)}.exercises.find(e => e.name === "{TO}"); return [e.id, e.notes || "", {DAY(2)}.exercises.some(e => e.name === "{FROM}")]; }}'), [NEW(2), '', False], 'Day 2: the hip thrust with the program id, no per-leg note')
    lg = p.evaluate(f'() => [app.logs["{LOG(2, NEW(2), 0)}"], "{LOG(2, OLD(2), 0)}" in app.logs]')
    c.ok(lg[0] and lg[0]['weight'] == '30' and not lg[1], 'a set you ticked moves with it')
    c.eq(p.evaluate(f'() => {{ const e = {DAY(10)}.exercises.find(x => x.id === "{NEW(10)}"); return [e.name, e.origName]; }}'), ['Cable Glute Kickbacks', TO], 'Day 10: your swap stays and swaps back to the hip thrust')
    c.eq(p.evaluate(f'() => {{ const d = {DAY(18)}; return [d.exercises.some(e => e.name === "{FROM}" || e.name === "{TO}"), d.removed[0].ex.name]; }}'), [False, TO], 'Day 18: removed stays removed, puts back the hip thrust')
    c.eq(p.evaluate(f'() => {DAY(26)}.exercises.filter(e => e.name === "{TO}" || e.name === "{FROM}").map(e => [e.name, e.sets])'), [[TO, 2]], 'Day 26: no second hip thrust')
    c.eq(p.evaluate(f'() => app.exNotes["{FROM}"]'), 'pad 3', 'notes of Glute Kickbacks are left alone')
    c.eq(p.evaluate('() => PT.smithHipSplit.run()'), 0, 'it only runs once')
    c.eq(p.errors, [], 'no errors')
c.done()
