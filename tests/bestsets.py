"""3.30.0 your best sets while you work out (the owner: "when im working out guided mode and normal mode can u add whats my best set over
ever done or like top 3 idk wtv works make it look nice"). The top 3: the best set of each workout of the exercise, strongest first by
estimated 1-rep max (as PRs), warm-ups left out, today's ticked sets included ("today", and "New best" when today is the strongest). On the
workout card a row of 🥇🥈🥉 pills; in Guided mode a "Best ever" box with dates; on the superset screen the top one."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('bestsets')
ID = 'my_6day_chest_back_legs_sharms'
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
DAY1 = f'{PROG}.days.find(d => d.dayNumber === 1)'
SEED = f'''() => {{ const pr = {PROG}, d = {DAY1}, lp = d.exercises[0].name, ib = d.exercises[2].name; app.selectProgram(pr, d, true); app.activeDay = d;
  const now = Date.now(), D = 864e5, mk = (i, ex) => {{ const t = now - i * D * 7; app.sessions.push({{ id: "b" + i, v: 1, date: PT.ds(new Date(t)), ts: t, pid: pr.id, ptitle: pr.title, day: 1, dtitle: "Chest & Back", dur: 3600, unit: "lb", ex, vol: 0, sets: 3, prs: [], upd: t }}); }};
  mk(1, [{{ name: lp, sets: [{{ w: 145, r: 10, t: "R" }}, {{ w: 150, r: 8, t: "R" }}] }}, {{ name: ib, sets: [{{ w: 60, r: 8, t: "R" }}] }}]);
  mk(2, [{{ name: lp, sets: [{{ w: 140, r: 10, t: "R" }}, {{ w: 140, r: 9, t: "R" }}] }}, {{ name: ib, sets: [{{ w: 55, r: 8, t: "R" }}] }}]);
  mk(3, [{{ name: lp, sets: [{{ w: 135, r: 10, t: "R" }}, {{ w: 160, r: 3, t: "W" }}] }}, {{ name: ib, sets: [{{ w: 55, r: 7, t: "R" }}] }}]);
  mk(5, [{{ name: lp, sets: [{{ w: 130, r: 10, t: "R" }}] }}]);
  app.saveSessions(); app.recomputeSessionPRs(); app.rebuildPRs(); app.rebuildLastPerfFor([lp, ib]);
  app.logs[app.getLogKey(pr.id, 1, d.exercises[2].id, 0)] = {{ weight: "65", reps: "8", completed: true, tag: "R" }};
  WorkoutStorage.saveLogs(app.logs); PT.setOpt("autoPrefill", false); PT.setOpt("autoFill", false); app.showView("workout"); }}'''
ROW = '(i) => { const r = document.querySelector(`#exercises-list-container [data-ex-card="${i}"] .pt-best`); return r ? r.innerText.replace(/\\s+/g, "") : null; }'
DATE = '(wk) => new Date(Date.now() - wk * 7 * 864e5).toLocaleDateString(undefined, { month: "short", day: "numeric" })'

with page(w=360, h=800) as p:
    p.evaluate(SEED); p.wait_for_timeout(600)
    top = p.evaluate(f'() => PT.bestSets(app, {DAY1}.exercises[0], 3).map(b => [b.st.w, b.st.r, !!b.today])')
    c.eq(top, [[145, 10, False], [140, 10, False], [135, 10, False]], 'Lat Pulldown top 3: 145×10, 140×10, 135×10 (one per workout, by estimated 1RM, the 160×3 warm-up left out, the 4th workout not in the 3)')
    c.eq(p.evaluate(ROW, 0), 'Best🥇145×10🥈140×10🥉135×10', 'the workout card: Best 🥇145×10 🥈140×10 🥉135×10')
    c.ok(p.evaluate('() => document.querySelector(\'#exercises-list-container [data-ex-card="0"] .pt-best-s.g1\').title') == p.evaluate(DATE, 1), 'each pill has its date (the top one is from a week ago)')
    c.eq(p.evaluate(ROW, 2), 'Newbest🥇65×8today🥈60×8🥉55×8', 'Incline Bench: today\'s 65×8 beats them all: "New best", the today pill first')
    c.ok(p.evaluate('() => !!document.querySelector(\'#exercises-list-container [data-ex-card="2"] .pt-best-s.g1.today\')'), 'today\'s pill is marked today (green)')
    none = p.evaluate(f'() => {DAY1}.exercises.map((e, i) => [i, !!document.querySelector(`#exercises-list-container [data-ex-card="${{i}}"] .pt-best`)]).filter(x => x[0] !== 0 && x[0] !== 2 && x[1])')
    c.eq(none, [], 'exercises you have never logged show no row')
    c.ok(p.evaluate('() => { const r = document.querySelector(\'#exercises-list-container [data-ex-card="0"] .pt-best\').getBoundingClientRect(); return r.right <= innerWidth && Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) <= innerWidth; }'), 'it fits a 360 px screen')

    # ---- ticking sets today
    p.evaluate(f'() => {{ const d = {DAY1}; app.logs[app.getLogKey({PROG}.id, 1, d.exercises[0].id, 0)] = {{ weight: "100", reps: "5", completed: true, tag: "R" }}; app.renderWorkoutView(); }}')
    p.wait_for_timeout(200)
    c.eq(p.evaluate(ROW, 0), 'Best🥇145×10🥈140×10🥉135×10', 'a lighter set today does not get in')
    p.evaluate(f'() => {{ const d = {DAY1}; app.logs[app.getLogKey({PROG}.id, 1, d.exercises[0].id, 1)] = {{ weight: "150", reps: "10", completed: true, tag: "R" }}; app.renderWorkoutView(); }}')
    p.wait_for_timeout(200)
    c.eq(p.evaluate(ROW, 0), 'Newbest🥇150×10today🥈145×10🥉140×10', 'ticking 150×10 makes it the new best right away')

    # ---- Guided mode
    p.evaluate('() => { if (PT.closeGuided) PT.closeGuided(); PT.openGuided(); }'); p.wait_for_timeout(400)
    g = p.evaluate('() => { const b = document.querySelector("#pt-guided .pt-gbest"); return b ? { h: b.querySelector(".pt-gbest-h").textContent, cells: [...b.querySelectorAll(".pt-gbest-c")].map(x => [x.querySelector(".m").textContent, x.querySelector("b").textContent, x.querySelector("i").textContent, x.className]) } : null; }')
    d1 = p.evaluate(DATE, 1)
    c.ok(g is not None and g['h'] == '🎉 New best today', 'Guided mode: a "Best ever" box, "New best today" when today is first (%s)' % (g and g['h']))
    c.eq([x[:3] for x in (g or {'cells': []})['cells']], [['🥇', '150 × 10', 'today'], ['🥈', '145 × 10', d1], ['🥉', '140 × 10', p.evaluate(DATE, 2)]], 'with medals, the sets and their dates')
    c.ok(g and 'today' in g['cells'][0][3] and 'g1' in g['cells'][0][3], 'the first is gold / today')
    c.ok(p.evaluate('() => { const b = document.querySelector("#pt-guided .pt-gbest"), l = document.querySelector("#pt-guided .pt-g-last"); return !!(b && l && (l.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)); }'), 'it sits under "Last time"')
    c.ok(p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-gbest-c")].every(x => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })'), 'the box fits a 360 px screen')
    p.evaluate('() => PT.closeGuided()')
    # a past workout only: "Best ever"
    p.evaluate(f'() => {{ const d = {DAY1}; for (let s = 0; s < 3; s++) delete app.logs[app.getLogKey({PROG}.id, 1, d.exercises[0].id, s)]; app.renderWorkoutView(); PT.openGuided(); }}'); p.wait_for_timeout(400)
    c.eq(p.evaluate('() => document.querySelector("#pt-guided .pt-gbest-h").textContent'), 'Best ever', 'with nothing better today it says "Best ever"')
    p.evaluate('() => PT.closeGuided()')

    # ---- superset screen: the top one
    p.evaluate(f'''() => {{ const d = {DAY1}; d.exercises[1].link = true;
      for (let s = 0; s < (d.exercises[0].sets || 0); s++) app.logs[app.getLogKey({PROG}.id, 1, d.exercises[0].id, s)] = {{ completed: true, weight: "100", reps: "10", tag: "R" }};
      delete app.logs[app.getLogKey({PROG}.id, 1, d.exercises[2].id, 0)]; app.renderWorkoutView(); PT.openGuided(); }}''')
    p.wait_for_timeout(400)
    mini = p.evaluate('() => [...document.querySelectorAll("#pt-guided .pt-gb-best")].map(x => x.textContent.trim())')
    c.eq(mini, ['🥇 Best 60×8'], 'superset screen: the top one under the exercise that has one (Incline Bench 60×8)')
    p.evaluate('() => PT.closeGuided()')
    # ---- a finished exercise folds up and hides it
    p.evaluate('() => app.renderWorkoutView()'); p.wait_for_timeout(4000); p.evaluate('() => app.renderWorkoutView()'); p.wait_for_timeout(300)
    c.ok(p.evaluate('() => { const card = document.querySelector(\'#exercises-list-container [data-ex-card="0"]\'), r = card && card.querySelector(".pt-best"); return !!card && card.classList.contains("pt-folded") && (!r || r.offsetParent === null); }'), 'a finished exercise folds up with it hidden')
    # ---- light mode: darker gold and green (the plain-design audit wants 4.5:1)
    p.evaluate(f'''() => {{ app.settings.theme = "light"; WorkoutStorage.saveSettings(app.settings); app.applyTheme();
      app.logs[app.getLogKey({PROG}.id, 1, {DAY1}.exercises[2].id, 0)] = {{ weight: "65", reps: "8", completed: true, tag: "R" }}; app.renderWorkoutView(); }}''')
    p.wait_for_timeout(300)
    col = p.evaluate('() => [".pt-best-s.g1:not(.today)", ".pt-best-s.today"].map(q => { const el = document.querySelector("#exercises-list-container " + q); return el ? getComputedStyle(el).color : null; })')
    c.eq(col, ['rgb(146, 64, 14)', 'rgb(6, 95, 70)'], 'light mode: the gold and today pills use dark gold and dark green text')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
