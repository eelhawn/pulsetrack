"""3.34.0 the app tour (the owner: "add it so u have a tutorial when u open pulsetrack for the first time after the tos and shows how to
navigate the app and all the features aswell as showing how to do the api key"). It starts right after agreeing to the Terms the
first time, once; it lights up the tab bar, the menu button, Settings, the program picks and the Progress tabs (switching to that
screen), explains the workout screen, Search and the AI coach, and walks through getting an API key with each service's key page.
Back, Next, Skip and Escape work; it's in the menu (App tour) and Settings (Show the app tour) afterwards. People who agreed before
are not interrupted."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('tour')
SHOTS = '/tmp/claude-0/-home-claude/395da5c4-9b49-54b4-93e4-f9926c59aa1c/scratchpad/co/'
STEP = '''() => { const t = document.getElementById("pt-tour"); if (!t) return null; const card = t.querySelector(".pt-tr-card").getBoundingClientRect(), h = t.querySelector(".pt-tr-hole").getBoundingClientRect();
  return { at: PT.tour.at(), title: t.querySelector("h2").textContent, lit: t.classList.contains("lit"), hole: [Math.round(h.left), Math.round(h.top), Math.round(h.right), Math.round(h.bottom)],
    fits: card.top >= 0 && card.bottom <= innerHeight + 1 && card.left >= 0 && card.right <= innerWidth + 1, overlap: t.classList.contains("lit") && !(card.bottom <= h.top + 1 || card.top >= h.bottom - 1) }; }'''
RECT = '(s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; }'
NEXT = '() => document.querySelector("#pt-tour [data-tr=next]").click()'
near = lambda a, b, tol=12: a and b and all(abs(x - y) <= tol for x, y in zip(a, b))

for w, h in ((390, 844), (360, 640)):
    with page(w=w, h=h, terms=False) as p:
        p.wait_for_timeout(400)
        c.ok(p.evaluate('() => !!document.getElementById("pt-legal")') and not p.evaluate('() => !!document.getElementById("pt-tour")'), '%d: first launch: the Terms first, no tour yet' % w)
        p.evaluate('() => { document.getElementById("pt-legal-ok").click(); document.getElementById("pt-legal-go").click(); }'); p.wait_for_timeout(900)
        s = p.evaluate(STEP)
        c.ok(s and s['at'] == 0 and s['title'] == 'Welcome to PulseTrack', '%d: agreeing starts the tour (%s)' % (w, s and s['title']))
        steps, bad = [], []
        for k in range(11):
            s = p.evaluate(STEP); steps.append(s)
            if not s['fits'] or s['overlap']: bad.append((k, s['title']))
            if w == 390 and k in (1, 4, 9): p.screenshot(path=SHOTS + 'tour-%d.png' % k)
            if k < 10: p.evaluate(NEXT); p.wait_for_timeout(450)
        c.eq([x['title'] for x in steps], ['Welcome to PulseTrack', 'Getting around', 'The menu', 'Settings', 'Programs', 'Working out', 'Progress', 'Search and the guide', 'Your AI coach', 'Getting an API key', "You're all set"], '%d: the eleven steps' % w)
        c.eq(bad, [], '%d: every card fits the screen and never covers what it lights up' % w)
        if w == 390:
            c.ok(steps[1]['lit'] and near(steps[1]['hole'], p.evaluate('() => { const r = document.getElementById("pt-tabbar").getBoundingClientRect(); return [r.left - 6, r.top - 6, r.right + 6, r.bottom + 6].map(Math.round).map((v, i) => i === 3 ? Math.min(v, innerHeight - 4) : Math.max(4, v)); }'), 14), 'Getting around lights up the tab bar')
            c.ok(steps[2]['lit'] and steps[3]['lit'], 'The menu and Settings light up their buttons')
            c.ok(steps[4]['lit'] and steps[6]['lit'], 'Programs and Progress light up the program picks and the Progress tabs')
            c.ok(not steps[0]['lit'] and not steps[8]['lit'], 'the other steps are a card in the middle')
        # back, the key step, done
        p.evaluate('() => document.querySelector("#pt-tour [data-tr=back]").click()'); p.wait_for_timeout(300)
        c.eq(p.evaluate('() => PT.tour.at()'), 9, '%d: Back goes back' % w)
        links = p.evaluate('() => [...document.querySelectorAll("#pt-tour .pt-tr-steps a")].map(a => [a.getAttribute("href"), a.target, a.rel])')
        c.eq([l[0] for l in links], ['https://platform.claude.com/settings/keys', 'https://platform.openai.com/api-keys', 'https://aistudio.google.com/apikey'], '%d: the API key step links each service\'s key page' % w)
        c.ok(all(l[1] == '_blank' and 'noopener' in l[2] for l in links), '%d: opened in a new tab, safely' % w)
        c.ok('Paste it in PulseTrack' in p.evaluate('() => document.getElementById("pt-tour").innerText') and p.evaluate('() => !!document.querySelector("#pt-tour [data-tr=coach]")'), '%d: and how to paste it, with Set it up now' % w)
        p.evaluate(NEXT); p.wait_for_timeout(200)
        p.evaluate('() => document.querySelector("#pt-tour [data-tr=done]").click()'); p.wait_for_timeout(300)
        c.ok(not p.evaluate('() => !!document.getElementById("pt-tour")') and p.evaluate('() => PT.tour.seen()'), '%d: Start closes it, and it is remembered' % w)
        c.ok(p.evaluate('() => !document.getElementById("view-home").classList.contains("hidden")'), '%d: back on Home' % w)
        p.reload(); p.wait_for_timeout(900)
        c.ok(not p.evaluate('() => !!document.getElementById("pt-tour") || !!document.getElementById("pt-legal")'), '%d: next launch: no Terms, no tour' % w)
        c.eq(p.errors, [], '%d: no errors' % w)

with page() as p:
    c.ok(not p.evaluate('() => !!document.getElementById("pt-tour")'), 'someone who agreed before: not interrupted')
    p.wait_for_timeout(600)
    c.ok(p.evaluate('() => !!document.getElementById("pt-drawer-tour") && !!document.getElementById("pt-tour-open")'), 'App tour in the menu, Show the app tour in Settings')
    p.evaluate('() => document.getElementById("pt-drawer-tour").click()'); p.wait_for_timeout(500)
    c.eq(p.evaluate('() => PT.tour.at()'), 0, 'the menu starts it')
    p.keyboard.press('ArrowRight'); p.wait_for_timeout(200)
    c.eq(p.evaluate('() => PT.tour.at()'), 1, 'arrow keys move')
    p.keyboard.press('Escape'); p.wait_for_timeout(200)
    c.ok(not p.evaluate('() => !!document.getElementById("pt-tour")'), 'Escape ends it')
    p.evaluate('() => { document.getElementById("btn-open-settings").click(); }'); p.wait_for_timeout(300)
    p.evaluate('() => document.getElementById("pt-tour-open").click()'); p.wait_for_timeout(600)
    c.eq([p.evaluate('() => PT.tour.at()'), p.evaluate('() => document.getElementById("modal-settings").classList.contains("hidden")')], [0, True], 'Settings starts it (and closes Settings)')
    p.evaluate('() => { for (let i = 0; i < 9; i++) document.querySelector("#pt-tour [data-tr=next]").click(); }'); p.wait_for_timeout(300)
    p.evaluate('() => document.querySelector("#pt-tour [data-tr=coach]").click()'); p.wait_for_timeout(400)
    c.ok(not p.evaluate('() => !!document.getElementById("pt-tour")') and 'Pick a service' in p.evaluate('() => document.getElementById("pt-coach").innerText'), 'Set it up now opens the AI coach\'s set-up')
    p.evaluate('() => PT.coach.close()')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
