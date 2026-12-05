"""3.39.0 Reduce clutter, line icons in the side menu / More sheet / Progress, and the machine decline press picture."""
import os, sys, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('calm')
EMO = re.compile('[➕\U0001F6E0\U0001F50D\U0001F4AC\U0001F916\U0001F9ED\U0001F3CB⏱\U0001F9EE\U0001F3AF\U0001F4E4\U0001F4D1\U0001F9E9\U0001F3A5\U0001F34C⏭\U0001F9F9⚡\U0001F525\U0001F3C6\U0001F3AC]')
with page(w=390, h=844) as p:
    p.wait_for_function('() => typeof EXERCISE_DATABASE !== "undefined" && EXERCISE_DATABASE.length > 3000 && !!PT.figure && !!PT.calm', timeout=40000)
    p.wait_for_timeout(800)
    menu = p.evaluate('() => [...document.querySelectorAll("#side-drawer .pt-dq-i")].map(e => e.textContent.trim()).join("")')
    c.ok(not EMO.search(menu), 'the side menu has no emoji: %r' % menu)
    c.ok(p.evaluate('() => document.querySelectorAll("#side-drawer .pt-dq-i svg").length >= 8'), 'the side menu buttons carry line icons')
    d = p.evaluate('() => PT.figure.demo("Machine Decline Press")')
    c.eq(d['machine'], 'plate_decline_press', 'a machine decline press shows the decline press machine')
    p.evaluate('app.selectProgram(app.data.programs.find(x => x.id === "frank_zane_upper_lower_4day"), null, true)')
    p.evaluate('app.showView("workout")'); p.wait_for_timeout(600)
    vis = '() => [...document.querySelectorAll("#view-workout .pt-bar-btn, #view-workout .pt-fc-btn, #view-workout .btn-warmup, #view-workout .pt-taken")].filter(e => e.offsetParent).length'
    c.ok(p.evaluate(vis) > 0, 'by default the extra buttons show')
    c.eq(p.evaluate('() => !!(app.settings && app.settings.calm)'), False, 'Reduce clutter is off by default')
    p.evaluate('PT.calm.set(true)'); p.wait_for_timeout(200)
    c.eq(p.evaluate(vis), 0, 'Reduce clutter hides Bar path, Clips, Warm-up and Taken?')
    c.ok(p.evaluate('() => document.querySelectorAll("#view-workout .btn-rest-ex").length > 0'), 'the rest and note buttons stay')
    p.evaluate('PT.calm.set(false)'); p.wait_for_timeout(200)
    c.ok(p.evaluate(vis) > 0, 'and they come back when it is off')
    more = p.evaluate('() => { document.getElementById("pt-wk-more").click(); return [...document.querySelectorAll("#pt-wkmore .pt-morerow")].map(e => e.innerText).join("|"); }')
    c.ok(more and not EMO.search(more), 'the More sheet has no emoji: %r' % more[:50])
    p.keyboard.press('Escape')
    p.evaluate('app.showView("progress")'); p.wait_for_timeout(800)
    sums = p.evaluate('() => [...document.querySelectorAll("#view-progress details.pt-pg > summary")].map(e => e.innerText).join("|")')
    c.ok(sums and not EMO.search(sums), 'Progress section headers have no emoji: %r' % sums[:60])
c.done()
