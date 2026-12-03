"""3.30.1 no XP in the workout's set total (the owner: "also in the workout set total remove the xp thing cause we already removed all the
xp rewards and etc"). XP and the other rewards went in 3.2.0 (module 131, PT.rewardsOff), but the live bar over a workout still counted
"+59 XP" next to "3 / 24 sets". Now it shows the sets done, the progress bar and the Guided button, and no XP anywhere while you work out."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('noxp')
ID = 'my_6day_chest_back_legs_sharms'
TICK = '''(i) => { const b = document.querySelectorAll("#exercises-list-container .btn-check-set")[i], s = b.closest(".set-row");
  for (const [f, v] of [["weight", "100"], ["reps", "10"]]) { const x = s.querySelector(`[data-field=${f}]`); x.value = v; x.dispatchEvent(new Event("input", { bubbles: true })); }
  b.click(); }'''
XP = '() => [...document.querySelectorAll("body *")].filter(el => el.offsetParent !== null && [...el.childNodes].some(n => n.nodeType === 3 && /\\bXP\\b/.test(n.nodeValue))).map(el => el.id || el.className || el.tagName)'

with page(w=360, h=800) as p:
    p.evaluate(f'''() => {{ const pr = app.data.programs.find(x => x.id === "{ID}"); PT.setOpt("autoPrefill", false); PT.setOpt("autoFill", false);
      app.selectProgram(pr, null, true); app.activeDay = pr.days.find(d => d.dayNumber === 1); app.showView("workout"); }}''')
    p.wait_for_timeout(400)
    for i in range(3):
        p.evaluate(TICK, i); p.wait_for_timeout(700)
    bar = p.evaluate('() => { const b = document.getElementById("pt-sbar"); return b ? { t: b.innerText, xp: !!document.getElementById("pt-sbar-xp"), go: !!b.querySelector("#pt-guided-go"), pct: (b.querySelector(".pt-bar span") || {}).style?.width } : null; }')
    c.ok(bar is not None, 'the set total bar is there once you tick sets')
    c.ok(bar and bar['t'].startswith('3 / ') and 'sets' in bar['t'], 'it says 3 / N sets (%s)' % (bar and bar['t'].replace('\n', ' | ')))
    c.ok(bar and 'XP' not in bar['t'] and not bar['xp'], 'no XP in it')
    c.ok(bar and bar['go'] and bar['pct'] not in (None, '', '0%'), 'the Guided button and the progress bar are still there')
    c.eq(p.evaluate(XP), [], 'no XP shown anywhere on the workout screen')
    p.wait_for_timeout(900)
    c.eq(p.evaluate(XP), [], 'and none counts up a moment later')
    c.ok(p.evaluate('() => { const r = document.querySelector("#pt-sbar .pt-sbar-top").getBoundingClientRect(); return r.right <= innerWidth && Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) <= innerWidth; }'), 'the bar fits a 360 px screen')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
