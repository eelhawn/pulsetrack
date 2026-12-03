"""3.32.0 Guided mode looks better (the owner, with a screenshot of it: "make this look better"). The top (close, Exercise 3 of 8, %, the
bar) stays put; Last time and Best ever share one card; the set chips and Set − / + share one row; weight and reps sit in one card with
the 2.5 / 5 / 7.5 / 10 steps on the Weight line; the − / + buttons are as tall as the boxes and drawn as line icons (in his font the minus
was a thick bar next to a thin plus); Prev / Swap / Skip have line icons, no emoji; Log stays in sight above the bottom bar. On a 390 x 790
phone (his) the whole screen fits without scrolling."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('glook')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUD = open(os.path.join(ROOT, 'tests', 'fixtures', 'design_audit.js'), encoding='utf-8').read()
SEED = '''(look) => { const pr = app.data.programs.find(x => x.id === "my_6day_chest_back_legs_sharms");
  const d = pr.days.find(dd => dd.exercises.some(e => e.name === "Hammer Strength Incline Press")); app.selectProgram(pr, d, true); app.activeDay = d;
  const ex = d.exercises.find(e => e.name === "Hammer Strength Incline Press"), n = ex.name, now = Date.now();
  const mk = (ago, sets) => { const t = now - ago * 864e5; app.sessions.push({ id: "g" + ago, v: 1, date: PT.ds(new Date(t)), ts: t, pid: pr.id, day: d.dayNumber, dtitle: d.title, unit: "lb", ex: [{ name: n, sets }], vol: 1, sets: sets.length, prs: [], upd: t }); };
  mk(50, [{ w: 100, r: 4, t: "R" }]); mk(20, [{ w: 90, r: 6, t: "R" }]); mk(7, [{ w: 70, r: 12, t: "R" }, { w: 90, r: 7, t: "R" }, { w: 90, r: 5, t: "R" }]);
  app.saveSessions(); app.recomputeSessionPRs(); app.rebuildPRs(); app.rebuildLastPerfFor([n]); PT.setSideMode(n, "each");
  if (look === "gold") app.applyPreset({ s: { theme: "dark", accent: "gold", bg: "amoled", font: "system", bgfx: "solid" } });
  if (look === "light") { app.settings.theme = "light"; WorkoutStorage.saveSettings(app.settings); app.applyTheme(); }
  PT.setOpt("autoPrefill", false); PT.setOpt("autoFill", false); app.showView("workout");
  const i = d.exercises.indexOf(ex); for (let j = 0; j < i; j++) for (let s = 0; s < d.exercises[j].sets; s++) app.logs[app.getLogKey(pr.id, d.dayNumber, d.exercises[j].id, s)] = { weight: "50", reps: "10", completed: true, tag: "R" };
  app.logs[app.getLogKey(pr.id, d.dayNumber, ex.id, 0)] = { weight: "70", reps: "12", completed: true, tag: "R" }; WorkoutStorage.saveLogs(app.logs); app.renderWorkoutView(); PT.openGuided(); }'''
R = '(sel) => { const e = document.querySelector("#pt-guided " + sel); if (!e) return null; const r = e.getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right), h: Math.round(r.height) }; }'

with page(w=390, h=790) as p:
    p.evaluate(SEED, 'gold'); p.wait_for_timeout(600)
    c.eq(p.evaluate('() => document.querySelector("#pt-guided .pt-g-title").textContent'), 'Hammer Strength Incline Press', 'set up: Guided mode on Hammer Strength Incline Press, set 2 of 3, his gold look')
    c.ok(p.evaluate('() => { const o = document.querySelector("#pt-guided .pt-g-in"); return o.scrollHeight - o.clientHeight <= 1; }'), 'on his 390 x 790 screen everything fits, nothing to scroll')
    log, nav = p.evaluate(R, '#pt-g-log'), p.evaluate(R, '.pt-g-nav')
    c.ok(log['b'] <= nav['t'], 'Log set 2 sits above the bottom bar')
    # one card for Last time and Best ever
    c.ok(p.evaluate('() => { const i = document.querySelector("#pt-guided .pt-g-info"); return !!i && !!i.querySelector(".pt-g-last") && !!i.querySelector(".pt-gbest"); }'), 'Last time and Best ever share one card')
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-g-last > *")].map(x => x.textContent)'), ['Last time', '70×12, 90×7, 90×5'], 'Last time: the label and the sets')
    # sets row
    chip, ctl = p.evaluate(R, '.pt-g-chip'), p.evaluate(R, '.pt-g-setctl')
    c.ok(abs(chip['t'] - ctl['t']) <= 2 and ctl['r'] <= 390 - 15, 'the set chips and Set − / + share one row')
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-g-setctl button")].map(b => [b.id, b.textContent.trim(), !!b.querySelector("svg.pt-gi")])'), [['pt-g-rmset', 'Set', True], ['pt-g-addset', 'Set', True]], 'Set − / + : an icon and "Set"')
    # the weight line
    lab, steps = p.evaluate(R, '.pt-g-fld > span'), p.evaluate(R, '.pt-g-fld > .pt-g-steps')
    c.ok(abs((lab['t'] + lab['b']) / 2 - (steps['t'] + steps['b']) / 2) <= 6 and steps['l'] > lab['l'], 'the 2.5 / 5 / 7.5 / 10 steps are on the Weight line, to the right')
    c.ok(p.evaluate('() => document.querySelector("#pt-guided .pt-g-fld > span").textContent').startswith('Weight (lb)') and 'each side' in p.evaluate('() => document.querySelector("#pt-guided .pt-g-fld > span").textContent'), 'the label still says each side')
    c.ok(p.evaluate('() => { const f = document.querySelector("#pt-guided .pt-g-flds"); return !!f && getComputedStyle(f).borderTopWidth === "1px" && f.querySelectorAll(".pt-g-fld").length === 2; }'), 'weight and reps sit in one card')
    # − / + : icons, as tall as the box, same stroke
    st = p.evaluate('''() => [...document.querySelectorAll("#pt-guided .pt-g-fld")].map(f => { const [m, i, pl] = [...f.querySelector("div:last-child").children];
      const s = x => getComputedStyle(x.querySelector("svg path")).strokeWidth; return [m.textContent.trim(), pl.textContent.trim(), Math.round(m.getBoundingClientRect().height), Math.round(i.getBoundingClientRect().height), Math.round(pl.getBoundingClientRect().height), s(m) === s(pl)]; })''')
    c.ok(all(x[0] == '' and x[1] == '' and x[2] == x[3] == x[4] and x[5] for x in st), 'the − / + are line icons of the same weight, as tall as the box (%s)' % st)
    # nav and close
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-g-nav button")].map(b => [b.textContent.trim(), !!b.querySelector("svg.pt-gi")])'), [['Prev', True], ['Swap', True], ['Skip', True]], 'Prev / Swap / Skip with line icons')
    c.ok(p.evaluate('() => !!document.querySelector("#pt-g-close svg.pt-gi") && document.getElementById("pt-g-close").textContent.trim() === ""'), 'the close button is an icon too')
    c.ok(not p.evaluate('() => /[◀▶🔄✕＋−]/.test(document.getElementById("pt-guided").innerText)'), 'no ◀ ▶ 🔄 ✕ ＋ − characters left on the screen')
    # still works: steps and − / +
    p.evaluate('() => document.querySelector("#pt-guided [data-gstep=\\"10\\"]").click()'); p.wait_for_timeout(100)
    p.evaluate('() => document.querySelector(\'#pt-guided .pt-g-fld [data-gs="w"][data-d]:not([data-d^="-"])\').click()'); p.wait_for_timeout(100)
    c.eq(p.evaluate('() => document.getElementById("pt-g-w").value'), '80', 'tapping 10 then + : 70 -> 80')
    p.evaluate('() => document.getElementById("pt-g-log").click()'); p.wait_for_timeout(500)
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-g-chip")].map(x => x.textContent.trim())'), ['✓ 70×12', '✓ 80×12', 'S3'], 'Log set 2 logs 80×12')
    # design audit, dark
    r = p.evaluate(AUD)
    c.eq({k: r['samples'][k][:2] for k, v in r['counts'].items() if v}, {}, 'gold look: none of the design audit tells')
    p.evaluate('() => PT.closeGuided()')
    c.eq(p.errors, [], 'no errors')

with page(w=360, h=740) as p:
    p.evaluate(SEED, 'default'); p.wait_for_timeout(600)
    log, nav = p.evaluate(R, '#pt-g-log'), p.evaluate(R, '.pt-g-nav')
    c.ok(log['b'] <= nav['t'] + 1 and log['t'] < 740, 'a small phone (360 x 740): Log is in sight above the bottom bar')
    p.evaluate('() => document.querySelector("#pt-guided .pt-g-in").scrollTo(0, 400)'); p.wait_for_timeout(200)
    c.ok(abs(p.evaluate(R, '.pt-g-head')['t']) <= 1, 'scrolled: the top (close, Exercise 3 of 8, the bar) stays put')
    c.ok(p.evaluate('() => document.documentElement.scrollWidth <= innerWidth + 1 && [...document.querySelectorAll("#pt-guided .pt-g-in *")].every(e => e.getBoundingClientRect().right <= innerWidth + 1)'), 'nothing sticks out sideways')
    c.ok(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-gbest-c b")].every(b => b.scrollWidth <= b.clientWidth + 1)'), 'the Best ever sets fit their cells')
    c.eq(p.errors, [], 'no errors')

with page(w=390, h=844) as p:
    p.evaluate(SEED, 'light'); p.wait_for_timeout(600)
    r = p.evaluate(AUD)
    c.eq({k: r['samples'][k][:2] for k, v in r['counts'].items() if v}, {}, 'light mode: none of the design audit tells')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
