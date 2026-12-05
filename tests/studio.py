"""3.37.0 Studio themes and calmer workout-screen icons.
 - A "Studio" group of 14 themes exists and each one applies.
 - PT.ico draws line icons; the workout screen's buttons use them instead of emoji."""
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('studio')
EMO = re.compile('[\U0001F3CB\U0001F3A4\U0001F3AF\U0001F501\U0001F3A5\U0001F4DD⏱\U0001F525]')
with page(w=390, h=844) as p:
    p.wait_for_function('() => typeof PT !== "undefined" && !!PT.look && !!PT.ico', timeout=40000)
    ids = p.evaluate('() => PT.look.PRESETS.filter(x => x.cat === "studio").map(x => x.id)')
    c.eq(len(ids), 14, 'fourteen Studio themes')
    c.ok(p.evaluate('() => PT.look.CATS.some(x => x[0] === "studio")'), 'the Studio group is in the gallery')
    c.ok(all(p.evaluate('i => PT.look.apply(i)', i) for i in ids), 'every Studio theme applies')
    c.ok(p.evaluate('() => PT.look.PRESETS.filter(x => x.cat === "studio").every(x => PT.look.ACCENTS.some(a => a.id === x.s.accent))'), 'each theme uses an accent that exists')
    c.ok('<svg' in p.evaluate('() => PT.ico("dumbbell")'), 'PT.ico draws an svg')
    c.eq(p.evaluate('() => PT.ico("nope")'), '', 'an unknown icon name draws nothing')
    p.evaluate('app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true)')
    p.evaluate('app.showView("workout")'); p.wait_for_timeout(600)
    txt = p.evaluate('() => [...document.querySelectorAll("#pt-gym-btn, #pt-voice-btn, #pt-guided-go, .pt-taken, .pt-fc-btn, .pt-bar-btn, .btn-rest-ex, .btn-note-ex, .btn-warmup")].filter(e => e.offsetParent).map(e => e.innerText).join("|")')
    c.ok(txt and not EMO.search(txt), 'no emoji on the workout screen buttons: ' + txt[:60])
    c.ok(p.evaluate('() => document.querySelectorAll("#pt-gym-btn svg, #pt-voice-btn svg, #pt-guided-go svg, .btn-warmup svg").length >= 3'), 'those buttons carry line icons')
c.done()
