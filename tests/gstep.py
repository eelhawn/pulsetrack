"""3.28.0 Guided mode: pick how much − / + change the weight (the owner: "in guided mode above the + and - weight make a lil chart with 2.5
5 7.5 and 10 pounds and u click on it and when u click plus it adds that much and minus same thing"). A row of 2.5 / 5 / 7.5 / 10 (lb)
between the Weight label and its − / + (1.25 / 2.5 / 5 / 10 in kg); the one you tap lights up and − / + go by it, from the grey ghost
number too. It is remembered (per unit), reps still go by 1, and the superset screen has the same row in each weight box."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('gstep')
ID = 'my_6day_chest_back_legs_sharms'
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
DAY1 = f'{PROG}.days.find(d => d.dayNumber === 1)'
OPEN = '() => { if (PT.closeGuided) PT.closeGuided(); PT.openGuided(); }'
ROW = '() => [...document.querySelectorAll("#pt-guided .pt-g-fld [data-gstep]")].map(b => [b.textContent.trim(), b.classList.contains("on")])'
W = '() => { const w = document.getElementById("pt-g-w"); return w.value === "" ? "ghost " + w.placeholder : w.value; }'
CLICK = '(sel) => document.querySelector("#pt-guided " + sel).click()'
PLUS, MINUS = '.pt-g-fld [data-gs="w"][data-d]:not([data-d^="-"])', '.pt-g-fld [data-gs="w"][data-d^="-"]'

with page(w=360, h=800) as p:
    p.wait_for_function('() => typeof PT !== "undefined" && !!PT.openGuided', timeout=20000)
    p.evaluate(f'''() => {{ app.selectProgram({PROG}, null, true); PT.setOpt("autoPrefill", false); PT.setOpt("autoFill", false);
      app.lastPerf[{DAY1}.exercises[0].name] = [{{ weight: "140", reps: "10" }}]; WorkoutStorage.saveLastPerf(app.lastPerf); app.activeDay = {DAY1}; app.showView("workout"); }}''')
    p.wait_for_timeout(300); p.evaluate(OPEN); p.wait_for_timeout(400)
    c.eq(p.evaluate(ROW), [['2.5', False], ['5', True], ['7.5', False], ['10', False]], 'a 2.5 / 5 / 7.5 / 10 row, 5 lit to start (what − / + did before)')
    c.ok(p.evaluate('''() => { const f = document.querySelector("#pt-guided .pt-g-fld"), k = [...f.children]; return k[0].tagName === "SPAN" && /Weight/.test(k[0].textContent) && k[1].classList.contains("pt-g-steps") && !!k[2].querySelector("[data-gs=w]"); }'''),
         'it sits between the Weight label and its − / + buttons')
    c.eq(p.evaluate('() => document.querySelectorAll("#pt-guided .pt-g-fld .pt-g-steps").length'), 1, 'only the weight has it (reps go by 1)')
    # ---- 2.5
    p.evaluate(CLICK, '[data-gstep="2.5"]'); p.wait_for_timeout(100)
    c.eq([x[1] for x in p.evaluate(ROW)], [True, False, False, False], 'tapping 2.5 lights it')
    p.evaluate(CLICK, PLUS); p.wait_for_timeout(100)
    c.eq(p.evaluate(W), '142.5', '+ adds 2.5 (from the grey 140)')
    p.evaluate(CLICK, MINUS); p.evaluate(CLICK, MINUS); p.wait_for_timeout(100)
    c.eq(p.evaluate(W), '137.5', '− takes 2.5 off each time')
    # ---- 10 and 7.5
    p.evaluate(CLICK, '[data-gstep="10"]'); p.evaluate(CLICK, PLUS); p.wait_for_timeout(100)
    c.eq(p.evaluate(W), '147.5', 'tapping 10: + adds 10')
    p.evaluate(CLICK, '[data-gstep="7.5"]'); p.evaluate(CLICK, MINUS); p.wait_for_timeout(100)
    c.eq(p.evaluate(W), '140', 'tapping 7.5: − takes 7.5 off')
    p.evaluate(CLICK, '.pt-g-fld [data-gs="r"][data-d]:not([data-d^="-"])'); p.wait_for_timeout(100)
    c.eq(p.evaluate('() => document.getElementById("pt-g-r").value'), '11', 'reps + still adds 1')
    # ---- remembered
    p.evaluate(OPEN); p.wait_for_timeout(300)
    c.eq([x[0] for x in p.evaluate(ROW) if x[1]], ['7.5'], 'closing and opening Guided mode keeps 7.5')
    c.eq(p.evaluate('() => app.settings.gStep'), {'lb': 7.5}, 'saved in your settings')
    p.evaluate('() => document.getElementById("pt-g-w").value = "100"'); p.evaluate(CLICK, PLUS); p.wait_for_timeout(100)
    c.eq(p.evaluate(W), '107.5', 'a typed weight steps the same way')
    c.ok(p.evaluate('() => { const r = document.querySelector("#pt-guided .pt-g-steps").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }'), 'the row fits on a 360 px screen')
    # ---- kg
    p.evaluate('() => { app.settings.unit = "kg"; }'); p.evaluate(OPEN); p.wait_for_timeout(300)
    c.eq(p.evaluate(ROW), [['1.25', False], ['2.5', True], ['5', False], ['10', False]], 'in kg: 1.25 / 2.5 / 5 / 10, 2.5 lit to start')
    p.evaluate(CLICK, '[data-gstep="1.25"]'); p.evaluate('() => document.getElementById("pt-g-w").value = "60"'); p.evaluate(CLICK, PLUS); p.wait_for_timeout(100)
    c.eq(p.evaluate(W), '61.25', '+ adds 1.25 kg')
    c.eq(p.evaluate('() => app.settings.gStep'), {'lb': 7.5, 'kg': 1.25}, 'each unit keeps its own step')
    p.evaluate('() => { app.settings.unit = "lb"; }')

    # ---- superset screen: the row in each weight box, one choice for both
    p.evaluate(f'''() => {{ const d = {DAY1}; d.exercises[1].link = true;
      for (let s = 0; s < (d.exercises[0].sets || 0); s++) app.logs["{ID}_d1_" + d.exercises[0].id + "_s" + s] = {{ completed: true, weight: "100", reps: "10", tag: "R" }};
      app.lastPerf[d.exercises[1].name] = [{{ weight: "80", reps: "10" }}]; app.lastPerf[d.exercises[2].name] = [{{ weight: "60", reps: "12" }}]; WorkoutStorage.saveLastPerf(app.lastPerf); app.renderWorkoutView(); }}''')
    p.evaluate(OPEN); p.wait_for_timeout(400)
    rows = p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-gb-fld .pt-g-steps")].map(r => [...r.querySelectorAll("[data-gstep]")].map(b => b.textContent.trim() + (b.classList.contains("on") ? "*" : "")))')
    c.eq(rows, [['2.5', '5', '7.5*', '10']] * 2, 'superset screen: the row in both weight boxes, 7.5 lit')
    p.evaluate('() => document.querySelectorAll("#pt-guided .pt-gb-fld .pt-g-steps")[1].querySelector("[data-gstep=\\"10\\"]").click()'); p.wait_for_timeout(100)
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-gb-fld [data-gstep].on")].map(b => b.textContent.trim())'), ['10', '10'], 'tapping 10 in one box lights 10 in both')
    p.evaluate('() => document.querySelector(\'#pt-guided [data-gs="w"][data-ex="1"]:not([data-d^="-"])\').click()'); p.evaluate('() => document.querySelector(\'#pt-guided [data-gs="w"][data-ex="2"][data-d^="-"]\').click()'); p.wait_for_timeout(100)
    c.eq(p.evaluate('() => ["pt-g-w-1", "pt-g-w-2"].map(id => document.getElementById(id).value)'), ['90', '50'], '+ on one adds 10 (80 -> 90), − on the other takes 10 off (60 -> 50)')
    c.ok(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-gb-fld")].filter(f => f.querySelector(".pt-g-steps")).every(f => { const r = f.querySelector(".pt-g-steps").getBoundingClientRect(), b = f.getBoundingClientRect(); return r.left >= b.left - 1 && r.right <= b.right + 1; })'), 'each row fits inside its box')
    p.evaluate('() => PT.closeGuided()')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
