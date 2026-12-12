"""3.27.1 the bottom bars stay at the bottom on an iPhone (the owner, with a friend's iPhone screenshot: "the entire bar moves up when my
friend moves down the exercises"). iOS 26 (WebKit bug 297779) can leave the visible area out of line with the box fixed bars are pinned to
after the keyboard has been up, so the tab bar and the Finish workout bar sat mid-screen. Chromium cannot do that, so this test stands in
a fake window.visualViewport and checks that the bars are moved by exactly the gap (offsetTop + height - innerHeight), only on an iPhone,
not while typing or pinch-zoomed, not for a gap too big to be real, only once a gap has lasted 150 ms, and back at once when it closes."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('iphonebars')
ID = 'my_6day_chest_back_legs_sharms'
PROG = f'app.data.programs.find(x => x.id === "{ID}")'
FAKE = '''(() => { const t = new EventTarget(), s = { offsetTop: 0, height: null, scale: 1, offsetLeft: 0, pageTop: 0, pageLeft: 0, width: null };
  ["offsetTop", "scale", "offsetLeft", "pageTop", "pageLeft"].forEach(k => Object.defineProperty(t, k, { get: () => s[k] }));
  Object.defineProperty(t, "height", { get: () => s.height === null ? innerHeight : s.height });
  Object.defineProperty(t, "width", { get: () => s.width === null ? innerWidth : s.width });
  Object.defineProperty(window, "visualViewport", { value: t, configurable: true });
  window.__vv = s; window.__vvFire = (type) => t.dispatchEvent(new Event(type || "resize")); })();'''
SET = '(o) => { Object.assign(window.__vv, o); window.__vvFire("resize"); }'
BARS = ['finish-bar', 'pt-tabbar', 'floating-rest-timer']
STATE = '''() => ["finish-bar", "pt-tabbar", "floating-rest-timer"].map(id => { const el = document.getElementById(id); return el ? getComputedStyle(el).translate : null; })'''
TOP = '(id) => Math.round(document.getElementById(id).getBoundingClientRect().top)'

with page(w=390, h=844) as p:
    p.context.add_init_script(FAKE)
    p.reload()
    p.wait_for_function('typeof PT !== "undefined" && window.app && window.app.data && window.app.data.programs && window.app.data.programs.length')
    p.wait_for_timeout(500)
    c.ok(p.evaluate('() => !!PT.vvPin && window.visualViewport === window.visualViewport && typeof window.__vvFire === "function"'), 'set up: the fake visible area is in place')
    p.evaluate(f'''() => {{ const pr = {PROG}, d = pr.days.find(x => x.dayNumber === 1); app.selectProgram(pr, d, true); app.activeDay = d;
      app.logs[app.getLogKey(pr.id, 1, d.exercises[0].id, 0)] = {{ weight: "100", reps: "10", completed: true, tag: "R" }}; app.showView("workout"); }}''')
    p.wait_for_timeout(500)
    c.eq(p.evaluate('() => [!document.getElementById("finish-bar").classList.contains("hidden"), document.body.classList.contains("pt-tabs")]'), [True, True], 'set up: in a workout, Finish workout bar and tab bar showing')
    top0 = p.evaluate(TOP, 'pt-tabbar'); fin0 = p.evaluate(TOP, 'finish-bar')

    # ---- not an iPhone: nothing moves
    p.evaluate(SET, {'offsetTop': 330}); p.wait_for_timeout(300)
    c.eq(p.evaluate(STATE), ['none'] * 3, 'not an iPhone: a gap moves nothing')

    # ---- on an iPhone, after the keyboard has been up (iOS 26): the gap is 330 px
    p.evaluate('() => { document.documentElement.classList.add("pt-ios"); PT.vvPin.force = true; PT.vvPin.soon(); }')
    p.wait_for_timeout(60)
    c.eq(p.evaluate(STATE)[1], 'none', 'a new gap waits (150 ms) before anything moves')
    p.wait_for_timeout(300)
    c.eq(p.evaluate(STATE), ['0px 330px'] * 3, 'iPhone, visualViewport.offsetTop stuck at 330: tab bar, Finish bar and rest timer move down 330 px')
    c.eq([p.evaluate(TOP, 'pt-tabbar') - top0, p.evaluate(TOP, 'finish-bar') - fin0], [330, 330], 'by exactly the gap (back where you can see them)')
    # the other way it shows up: innerHeight stays short, the visible area is full height
    p.evaluate(SET, {'offsetTop': 0, 'height': 844 + 200}); p.wait_for_timeout(80)
    c.eq(p.evaluate(STATE)[1], '0px 200px', 'a gap from a short layout box (innerHeight) is followed at once while it lasts')
    # ---- the gap closes: back at once
    p.evaluate(SET, {'offsetTop': 0, 'height': None}); p.wait_for_timeout(60)
    c.eq(p.evaluate(STATE), ['none'] * 3, 'the gap closes: the bars go back at once')
    c.eq([p.evaluate(TOP, 'pt-tabbar'), p.evaluate(TOP, 'finish-bar')], [top0, fin0], 'to their normal place')
    # ---- a short blip (the toolbar sliding) moves nothing
    p.evaluate(SET, {'offsetTop': 120}); p.wait_for_timeout(40); p.evaluate(SET, {'offsetTop': 0}); p.wait_for_timeout(300)
    c.eq(p.evaluate(STATE)[1], 'none', 'a gap that lasts under 150 ms moves nothing')
    # ---- while typing, pinch-zoomed, 1 px, or too big to be real: nothing
    p.evaluate('() => document.body.classList.add("pt-kb")'); p.evaluate(SET, {'offsetTop': 300}); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => PT.vvPin.shift'), 0, 'while typing (keyboard up) nothing moves')
    p.evaluate('() => document.body.classList.remove("pt-kb")'); p.evaluate(SET, {'offsetTop': 300, 'scale': 2}); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => PT.vvPin.shift'), 0, 'pinch-zoomed: nothing moves')
    p.evaluate(SET, {'offsetTop': 1, 'scale': 1}); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => PT.vvPin.shift'), 0, 'a 1 px gap: nothing moves')
    p.evaluate(SET, {'offsetTop': 600}); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => PT.vvPin.shift'), 0, 'a gap over 60% of the screen is not real: nothing moves')
    # ---- the page scrolling also checks
    p.evaluate('() => { Object.assign(window.__vv, { offsetTop: 90 }); window.scrollBy(0, 300); }'); p.wait_for_timeout(400)
    c.eq(p.evaluate('() => PT.vvPin.shift'), 90, 'scrolling the page checks too (gap 90 px)')
    p.evaluate(SET, {'offsetTop': 0}); p.wait_for_timeout(100)
    c.eq(p.evaluate('() => PT.vvPin.drift({ offsetTop: 24, height: 820, scale: 1 }, 820, false)'), 24, 'the 24 px gap Apple\'s forum reports is fixed too')
    c.eq(p.evaluate('() => PT.vvPin.drift({ offsetTop: 0, height: 852, scale: 1 }, 524, false)'), 328, 'innerHeight stuck a keyboard short (852 vs 524): the 328 px gap is fixed (it was thrown away as too big)')
    c.eq(p.evaluate('() => PT.vvPin.drift({ offsetTop: 0, height: 852, scale: 1 }, 300, false)'), 0, 'a gap over 60% of the whole screen is still not real')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
