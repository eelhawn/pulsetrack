"""3.32.1 Guided mode on an iPhone (the owner: "its good but on iPhone it scrolls in the guided mode page for a while and the bottom bar
that says log set moves up"). After the keyboard has been up, iOS 26 can pin fixed things to a box that is out of line with what you see
(module 152). Guided mode had a fixed bottom bar inside a fixed overlay and measured Log against window.innerHeight, so on an iPhone the
page got a long empty scroll and Log sat too high. Now the bottom bar is the overlay's own last row, only the part above it scrolls, Log
only lifts for the rest timer card, and 152 lays the whole overlay over the visible area when there is a gap. This test stands in a fake
window.visualViewport (as tests/iphonebars.py does) for the two ways the gap shows up."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('giphone')
FAKE = '''(() => { const t = new EventTarget(), s = { offsetTop: 0, height: null, scale: 1, offsetLeft: 0, pageTop: 0, pageLeft: 0, width: null };
  ["offsetTop", "scale", "offsetLeft", "pageTop", "pageLeft"].forEach(k => Object.defineProperty(t, k, { get: () => s[k] }));
  Object.defineProperty(t, "height", { get: () => s.height === null ? innerHeight : s.height });
  Object.defineProperty(t, "width", { get: () => s.width === null ? innerWidth : s.width });
  Object.defineProperty(window, "visualViewport", { value: t, configurable: true });
  window.__vv = s; window.__vvFire = (type) => t.dispatchEvent(new Event(type || "resize")); })();'''
SET = '(o) => { Object.assign(window.__vv, o); window.__vvFire("resize"); }'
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
BOX = '''() => { const q = s => document.querySelector("#pt-guided " + s), r = e => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
  const sc = q(".pt-g-in"); return { o: r(document.getElementById("pt-guided")), nav: r(q(".pt-g-nav")), foot: r(q(".pt-g-foot") || q(".pt-g-nav")), log: r(q("#pt-g-log")), extra: sc.scrollHeight - sc.clientHeight }; }'''

with page(w=390, h=844) as p:
    p.context.add_init_script(FAKE)
    p.reload()
    p.wait_for_function('typeof PT !== "undefined" && window.app && window.app.data && window.app.data.programs && window.app.data.programs.length')
    p.wait_for_timeout(500)
    p.evaluate('() => { document.documentElement.classList.add("pt-ios"); PT.vvPin.force = true; }')
    p.evaluate(SEED, 'gold'); p.wait_for_timeout(600)
    b = p.evaluate(BOX)
    c.eq([b['o'], b['foot'][1]], [[0, 844], 844], 'an iPhone, no gap: Guided mode covers the screen, the bottom bar at the bottom')
    c.ok(b['log'][1] <= b['nav'][0], 'Log set 2 is above the bottom bar (%s, bar at %s)' % (b['log'], b['nav'][0]))
    rel = b['log'][0] - b['o'][0]
    c.ok(b['extra'] <= 1, 'nothing to scroll (it all fits), no long empty scroll (%s px)' % b['extra'])
    c.eq(p.evaluate('() => getComputedStyle(document.body).overflow'), 'hidden', 'the workout behind does not scroll under your finger')

    # ---- after the keyboard (iOS 26): the visible area is 330 px lower than the box fixed things are pinned to
    p.evaluate(SET, {'offsetTop': 330}); p.wait_for_timeout(400)
    b = p.evaluate(BOX)
    c.eq([b['o'], b['foot'][1]], [[330, 1174], 1174], 'gap of 330: Guided mode is laid over what you can see, the bottom bar at its bottom')
    c.ok(b['log'][1] <= b['nav'][0] and b['log'][0] - b['o'][0] == rel, 'Log is where it was on the screen, it does not move up (%s, bar at %s)' % (b['log'], b['nav'][0]))
    c.ok(b['extra'] <= 1, 'and there is still nothing to scroll (%s px)' % b['extra'])
    # the other way: innerHeight stays short and the visible area is taller
    p.evaluate(SET, {'offsetTop': 0, 'height': 844 + 120}); p.wait_for_timeout(400)
    b = p.evaluate(BOX)
    c.eq([b['o'], b['foot'][1]], [[0, 964], 964], 'a short layout box: Guided mode reaches down to the real bottom')
    p.evaluate(SET, {'offsetTop': 0, 'height': None}); p.wait_for_timeout(300)
    b = p.evaluate(BOX)
    c.eq([b['o'], b['foot'][1]], [[0, 844], 844], 'the gap closes: back to the whole screen')

    # ---- the rest timer after logging: above Log and the bottom bar; Log does not move
    log0 = p.evaluate(BOX)['log']
    p.evaluate('() => document.getElementById("pt-g-log").click()'); p.wait_for_timeout(900)
    t = p.evaluate('() => { const t = document.getElementById("floating-rest-timer"); const r = t.getBoundingClientRect(); return [t.classList.contains("opacity-100"), Math.round(r.top), Math.round(r.bottom)]; }')
    b = p.evaluate(BOX)
    c.ok(t[0], 'set up: Log set 2 starts the rest timer')
    c.ok(t[2] <= b['log'][0] + 1, 'the rest timer card sits above Log and the bottom bar, not over them (%s, Log at %s)' % (t[1:], b['log']))
    c.eq(b['log'], log0, 'Log set 3 is where Log set 2 was: it does not jump up when the timer comes')
    c.ok(p.evaluate('() => { const sc = document.querySelector("#pt-guided .pt-g-in"), t = document.getElementById("floating-rest-timer"); sc.scrollTo(0, 99999); const f = sc.querySelector(".pt-g-flds").getBoundingClientRect(); return f.bottom <= t.getBoundingClientRect().top + 1; }'),
         'you can still scroll the weight and reps up above the timer card')
    p.evaluate('() => PT.closeGuided()')
    c.ok(p.evaluate('() => getComputedStyle(document.body).overflow') != 'hidden', 'closing Guided mode lets the workout scroll again')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
