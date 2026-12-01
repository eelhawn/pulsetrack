"""3.29.0 Guided mode: tap a done set to change it (the owner: "also in guided mode be able to click on the set and edit it"). The set
chips (S1 ✓ 140×10 …) are buttons: a done one shows what you logged in the weight and reps boxes, "Changing set 1", and Save set 1 /
Cancel. Save puts the new numbers on that set and it stays done (like changing a ticked set on the workout card); nothing else is logged.
Tapping it again, Cancel, an open set or moving to another exercise goes back. On the superset screen the round chips (R1 …) do the same
for a whole round."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('gedit')
ID = 'my_6day_chest_back_legs_sharms'
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
DAY1 = f'{PROG}.days.find(d => d.dayNumber === 1)'
KEY = lambda i, s: f'"{ID}_d1_" + {DAY1}.exercises[{i}].id + "_s{s}"'
LOG = lambda i, s: f'() => {{ const e = app.logs[{KEY(i, s)}]; return e ? [String(e.weight), String(e.reps), !!e.completed] : null; }}'
OPEN = '() => { if (PT.closeGuided) PT.closeGuided(); PT.openGuided(); }'
SCREEN = '''() => { const q = s => document.querySelector("#pt-guided " + s); return { sub: [...document.querySelectorAll("#pt-guided .pt-g-sub")].map(x => x.textContent).join(" | "),
  btn: (q("#pt-g-log") || {}).textContent || "", cancel: !!q("#pt-g-editx"), w: (q("#pt-g-w") || {}).value, r: (q("#pt-g-r") || {}).value,
  edit: [...document.querySelectorAll("#pt-guided .pt-g-chip.edit")].map(x => x.dataset.gset) }; }'''
TAP = '(sel) => document.querySelector("#pt-guided " + sel).click()'

with page(w=360, h=800) as p:
    p.wait_for_function('() => typeof PT !== "undefined" && !!PT.openGuided', timeout=20000)
    p.evaluate(f'''() => {{ app.selectProgram({PROG}, null, true); PT.setOpt("autoPrefill", false); PT.setOpt("autoFill", false); PT.setOpt("oneTap", true);
      app.lastPerf[{DAY1}.exercises[0].name] = [{{ weight: "140", reps: "10" }}]; WorkoutStorage.saveLastPerf(app.lastPerf); app.activeDay = {DAY1}; app.showView("workout"); }}''')
    p.wait_for_timeout(300); p.evaluate(OPEN); p.wait_for_timeout(400)
    for w, r in (('140', '10'), ('145', '9')):
        p.fill('#pt-g-w', w); p.fill('#pt-g-r', r); p.evaluate(TAP, '#pt-g-log'); p.wait_for_timeout(450)
    c.eq([p.evaluate(LOG(0, 0)), p.evaluate(LOG(0, 1))], [['140', '10', True], ['145', '9', True]], 'set up: sets 1 and 2 logged (140×10, 145×9)')
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-g-chip")].map(x => x.tagName + ":" + x.textContent.trim())'), ['BUTTON:✓ 140×10', 'BUTTON:✓ 145×9', 'BUTTON:S3'], 'the set chips are buttons')

    # ---- tap set 1
    p.evaluate(TAP, '[data-gset="0"]'); p.wait_for_timeout(200)
    s = p.evaluate(SCREEN)
    c.ok('Changing set 1' in s['sub'], 'tapping set 1: "Changing set 1"')
    c.eq([s['w'], s['r'], s['btn'].strip(), s['cancel'], s['edit']], ['140', '10', '✔ Save set 1', True, ['0']], 'the boxes show what you logged (140, 10), Save set 1 and Cancel, its chip lit')
    p.evaluate(TAP, '.pt-g-fld [data-gs="w"][data-d]:not([data-d^="-"])'); p.evaluate(TAP, '.pt-g-fld [data-gs="w"][data-d]:not([data-d^="-"])'); p.fill('#pt-g-r', '8')
    p.evaluate(TAP, '#pt-g-log'); p.wait_for_timeout(400)
    c.eq([p.evaluate(LOG(0, 0)), p.evaluate(LOG(0, 1)), p.evaluate(LOG(0, 2))], [['150', '8', True], ['145', '9', True], None], 'Save: set 1 is 150×8 and still done; set 2 untouched; set 3 not logged')
    s = p.evaluate(SCREEN)
    c.eq([s['btn'].strip(), s['cancel'], s['edit']], ['✔ Log set 3', False, []], 'then back to the next set (Log set 3)')
    c.ok('updated' in p.evaluate('() => document.body.innerText'), 'it says the set was updated')
    card = p.evaluate(f'''() => {{ const k = {KEY(0, 0)}, w = document.querySelector(`input.input-set-field[data-key="${{k}}"][data-field="weight"]`), b = document.querySelector(`.btn-check-set[data-key="${{k}}"]`); return [w && w.value, b && b.dataset.completed]; }}''')
    c.eq(card, ['150', '1'], 'the workout card shows 150 for set 1, still ticked')

    # ---- going back without saving
    p.evaluate(TAP, '[data-gset="1"]'); p.wait_for_timeout(150)
    c.eq(p.evaluate(SCREEN)['btn'].strip(), '✔ Save set 2', 'tapping set 2: Save set 2')
    p.evaluate(TAP, '[data-gset="1"]'); p.wait_for_timeout(150)
    c.eq(p.evaluate(SCREEN)['btn'].strip(), '✔ Log set 3', 'tapping it again goes back')
    p.evaluate(TAP, '[data-gset="1"]'); p.fill('#pt-g-w', '999'); p.evaluate(TAP, '#pt-g-editx'); p.wait_for_timeout(150)
    c.eq([p.evaluate(SCREEN)['btn'].strip(), p.evaluate(LOG(0, 1))], ['✔ Log set 3', ['145', '9', True]], 'Cancel goes back and changes nothing')
    p.evaluate(TAP, '[data-gset="2"]'); p.wait_for_timeout(150)
    c.eq(p.evaluate(SCREEN)['btn'].strip(), '✔ Log set 3', 'tapping a set not done yet changes nothing')
    p.evaluate(TAP, '[data-gset="0"]'); p.evaluate(TAP, '#pt-g-next'); p.wait_for_timeout(200); p.evaluate(TAP, '#pt-g-prev'); p.wait_for_timeout(200)
    c.eq(p.evaluate(SCREEN)['btn'].strip(), '✔ Log set 3', 'moving to another exercise and back ends changing')

    # ---- superset screen: a done round
    p.evaluate(f'''() => {{ const d = {DAY1}; d.exercises[1].link = true;
      for (let s = 0; s < (d.exercises[0].sets || 0); s++) app.logs[{KEY(0, 's')}.replace(/_ss$/, "_s" + s)] = {{ completed: true, weight: "100", reps: "10", tag: "R" }};
      app.lastPerf[d.exercises[1].name] = [{{ weight: "80", reps: "10" }}]; app.lastPerf[d.exercises[2].name] = [{{ weight: "60", reps: "12" }}]; WorkoutStorage.saveLastPerf(app.lastPerf); app.renderWorkoutView(); }}''')
    p.evaluate(OPEN); p.wait_for_timeout(400)
    p.evaluate(TAP, '#pt-g-log'); p.wait_for_timeout(600)
    c.eq([p.evaluate(LOG(1, 0)), p.evaluate(LOG(2, 0))], [['80', '10', True], ['60', '12', True]], 'set up: superset round 1 logged (80×10, 60×12)')
    p.evaluate(TAP, '[data-gset="0"]'); p.wait_for_timeout(200)
    s = p.evaluate('() => ({ sub: document.querySelector("#pt-guided .pt-g-sub").textContent, btn: document.getElementById("pt-g-log").textContent.trim(), w: ["pt-g-w-1", "pt-g-w-2"].map(id => document.getElementById(id).value) })')
    c.ok('Changing round 1' in s['sub'] and s['btn'] == '✔ Save round 1' and s['w'] == ['80', '60'], 'tapping R1: "Changing round 1", both boxes show what you logged, Save round 1 (%s)' % s)
    p.fill('#pt-g-w-1', '85'); p.evaluate(TAP, '#pt-g-log'); p.wait_for_timeout(500)
    c.eq([p.evaluate(LOG(1, 0)), p.evaluate(LOG(2, 0)), p.evaluate(LOG(1, 1))], [['85', '10', True], ['60', '12', True], None], 'Save round 1: 85 for the first, the second unchanged, both still done, round 2 not logged')
    c.eq(p.evaluate('() => document.getElementById("pt-g-log").textContent.trim()'), '✔ Log round 2', 'then back to round 2')
    p.evaluate('() => PT.closeGuided()')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
