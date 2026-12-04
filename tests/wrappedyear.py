"""3.33.0 Wrapped, plainer, and a yearly one (the owner: "fix the wrapped like the monthly one remove the boss fight make it much more neat
like there's just 1 color and numbers and add a yearly wrapped"). The year's numbers (workouts, months, weeks on goal, the longest run
of weeks, records and the biggest gains of the year, top lifts and muscles, style), its slides, one look on every slide (one flat
background, numbers in the accent colour, no gradients, no emoji), the share picture, the Play button in Progress > History > Year in
review, and the Home banner (December: this year; the first half of January: last year; once per year)."""
import datetime, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('wrappedyear')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUD = open(os.path.join(ROOT, 'tests', 'fixtures', 'design_audit.js'), encoding='utf-8').read()
Y = datetime.date.today().year - 1          # a finished year
PER = [3, 4, 5, 6, 2, 0, 3, 4, 8, 5, 4, 3]   # workouts each month
SEED = '''(Y) => {
  PT.confirm = async () => true; PT.alert = async () => {};
  app.sessions.length = 0; app.settings.weekGoalLog = [{ t: 0, g: 3 }]; app.settings.weekGoal = 3; app.settings.wrappedYearSeen = ""; app.settings.recapSeen = "";
  const per = %s; let n = 0;
  const add = (d, ex) => { const st = new Date(d); st.setHours(7, 0, 0, 0); app.sessions.push({ id: "y" + (n++), date: PT.ds(st), ts: st.getTime() + 3600000, dur: 3600, unit: "lb", name: "Day",
    sets: ex.reduce((t, e) => t + e.sets.filter(x => x.t !== "W").length, 0), vol: 1000, prs: [], ex }); };
  add(new Date(Y - 1, 5, 10), [{ name: "Bench Press", sets: [{ w: 100, r: 8, t: "R" }] }, { name: "Squat", sets: [{ w: 150, r: 5, t: "R" }] }]);
  per.forEach((k, m) => { for (let i = 0; i < k; i++) { const last = m === 11 && i === k - 1;
    add(new Date(Y, m, 2 + i * 3), [{ name: "Bench Press", sets: [{ w: last ? 120 : 102, r: 8, t: "R" }, { w: 100, r: 8, t: "R" }] }, { name: "Squat", sets: [{ w: last ? 200 : 152, r: 5, t: "R" }] },
      { name: "Lat Pulldown", sets: [{ w: 90, r: 10, t: "R" }, { w: 90, r: 10, t: "R" }, { w: 60, r: 12, t: "W" }] }]); } });
  app.sessions[5].prs = ["Bench Press"]; app.sessions[9].prs = ["Squat", "Bench Press"];
  app.saveSessions(); try { app.rebuildPRs(); } catch (e) { }
}''' % PER

# the weeks, worked out here: weeks that start in the year, on goal (3 days), and the longest run with a workout
dates = set()
for m, k in enumerate(PER):
    for i in range(k): dates.add(datetime.date(Y, m + 1, 2 + i * 3))
d = datetime.date(Y, 1, 1)
while d.weekday() != 0: d += datetime.timedelta(days=1)
weeks = []
while d.year == Y:
    n = len([x for x in dates if d <= x < d + datetime.timedelta(days=7)]); weeks.append(n); d += datetime.timedelta(days=7)
run = best = 0
for n in weeks:
    run = run + 1 if n else 0; best = max(best, run)

FITS = """() => { const s = document.querySelector(".pt-wr-slide"), r = s.getBoundingClientRect(), st = document.querySelector(".pt-wr-stage").getBoundingClientRect();
  if (!(r.left >= -1 && r.right <= innerWidth + 1 && r.top >= st.top - 1 && r.bottom <= st.bottom + 1)) return false;
  return [...s.querySelectorAll("*")].every(e => { const b = e.getBoundingClientRect(); return e.scrollWidth <= e.clientWidth + 1 || getComputedStyle(e).textOverflow === "ellipsis" ? b.right <= innerWidth + 1 && b.left >= -1 : false; }); }"""
LOOK = """() => { const w = document.getElementById("pt-wr"), cs = getComputedStyle(w), big = w.querySelector(".pt-wr-big"), acc = getComputedStyle(document.documentElement).getPropertyValue("--a400").trim().split(/\\s+/).join(", ");
  return { bg: cs.backgroundColor, img: cs.backgroundImage, big: big ? getComputedStyle(big).color : null, acc: "rgb(" + acc + ")", emoji: /\\p{Extended_Pictographic}/u.test(w.innerText.replace(/[×✕]/g, "")), k: w.dataset.k }; }"""

with page(w=390, h=844) as p:
    p.evaluate(SEED, Y)
    D = p.evaluate('''(Y) => { const d = PT.wrapped.yearData(Y); return { w: d.S.workouts, days: d.S.days, months: d.months, best: [d.bestMonth.name, d.bestMonth.n], hit: d.goalHit, of: d.goalOf, streak: d.streak,
      prs: d.S.prCount, gains: d.gains.map(g => [g.n, Math.round(g.gain * 100)]), tops: d.tops.map(t => [t.n, t.v]), mus: d.mus.map(m => m.n), style: d.style && [d.style.name, d.style.at], done: d.done, title: d.title }; }''', Y)
    c.eq([D['w'], D['days'], D['title'], D['done']], [sum(PER), sum(PER), str(Y), True], 'the year: workouts, days, its title, finished')
    c.eq(D['months'], PER, 'workouts in each month')
    c.eq(D['best'], [datetime.date(Y, 9, 1).strftime('%B'), 8], 'best month: September, 8 workouts')
    c.eq([D['hit'], D['of']], [len([n for n in weeks if n >= 3]), len(weeks)], 'weeks on goal (3 days) out of the weeks that start in the year (%d)' % len(weeks))
    c.eq(D['streak'], best, 'the longest run of weeks in a row with a workout (%d)' % best)
    c.eq(D['prs'], 3, 'records in the year')
    c.eq(D['gains'], [['Squat', 33], ['Bench Press', 20]], 'biggest gains: the year\'s best est. 1RM against before it, biggest first (Lat Pulldown is new, so not a gain)')
    c.eq(D['tops'], [['Bench Press', 2 * sum(PER)], ['Lat Pulldown', 2 * sum(PER)], ['Squat', sum(PER)]], 'top lifts by working sets (warm-ups left out)')
    c.eq(sorted(D['mus'][:2]), ['Back', 'Chest'], 'most worked muscles')
    c.eq(D['style'], ['Early bird', '7 am'], 'training style')
    kinds = p.evaluate('(Y) => PT.wrapped.yearSlides(Y).map(s => s.k)', Y)
    c.eq(kinds, ['intro', 'showed', 'months', 'weeks', 'moved', 'prs', 'lifts', 'muscles', 'style', 'sum'], 'the year\'s slides')
    c.eq(p.evaluate('() => PT.wrapped.yearData(1999)'), None, 'a year with no workouts has no Wrapped')

    # ---- the story, one look on every slide
    p.evaluate('(Y) => { PT.wrapped.openYear(Y); document.getElementById("pt-wr").classList.add("paused"); }', Y); p.wait_for_timeout(300)
    c.eq([p.evaluate('() => document.getElementById("pt-wr").dataset.kind'), p.evaluate('() => document.getElementById("pt-wr").getAttribute("aria-label")'), p.evaluate('() => document.querySelectorAll(".pt-wr-bars > i").length')],
         ['year', '%d Wrapped' % Y, 10], 'it opens as a story, one bar per slide')
    c.eq(p.evaluate('() => document.querySelector(".pt-wr-month").textContent'), str(Y), 'the year is the title')
    looks, bad = [], []
    for i in range(10):
        p.evaluate('(i) => { while (PT.wrapped.at() < i) PT.wrapped.next(); document.getElementById("pt-wr").classList.add("paused"); }', i); p.wait_for_timeout(1000)
        looks.append(p.evaluate(LOOK))
        if not p.evaluate(FITS): bad.append(i)
    c.eq(sorted(set(x['bg'] for x in looks)), [looks[0]['bg']], 'every slide has the same flat background (%s)' % looks[0]['bg'])
    c.eq(sorted(set(x['img'] for x in looks)), ['none'], 'no gradients')
    c.ok(all(x['big'] == x['acc'] for x in looks if x['big']), 'the big numbers are in the accent colour (%s)' % [x['big'] for x in looks if x['big']][:2])
    c.eq([x['k'] for x in looks if x['emoji']], [], 'no emoji on any slide')
    c.eq(bad, [], 'every slide fits a 390 px screen')
    p.evaluate('() => { while (PT.wrapped.at() > 2) PT.wrapped.prev(); }'); p.wait_for_timeout(400)
    bars = p.evaluate('() => [...document.querySelectorAll(".pt-wr-mo")].map(m => [m.querySelector("b").textContent, m.classList.contains("top")])')
    c.eq([len(bars), [b[0] for b in bars if b[1]]], [12, ['S']], 'month by month: twelve bars, September the one picked out')
    p.evaluate('() => { while (PT.wrapped.at() < 5) PT.wrapped.next(); }'); p.wait_for_timeout(400)
    c.eq(p.evaluate('() => [...document.querySelectorAll(".pt-wr-rows li")].map(l => l.innerText.replace(/\\s+/g, " ").trim())'), ['Squat +33%', 'Bench Press +20%'], 'records: the biggest gains, number on the right')
    p.evaluate('() => { while (PT.wrapped.at() < 9) PT.wrapped.next(); }'); p.wait_for_timeout(400)
    c.eq(p.evaluate('() => [...document.querySelectorAll(".pt-wr-grid i")].map(x => x.textContent)'), ['Workouts', 'Days', 'Records', 'Goal weeks', 'Moved', 'Time'], 'the summary')
    c.ok(p.evaluate('() => [...document.querySelectorAll(".pt-wr-grid b")].every(b => { const r = document.createRange(); r.selectNodeContents(b); return true; }) && !!document.getElementById("pt-wr-share") && !!document.getElementById("pt-wr-done")'), 'with Share picture and Done')
    size = p.evaluate('async (Y) => { const f = await PT.wrapped.yearPicture(Y); const b = await createImageBitmap(f); return [f.type, f.name, b.width, b.height, f.size > 20000]; }', Y)
    c.eq(size, ['image/png', 'pulsetrack-wrapped-%d.png' % Y, 1080, 1920, True], 'the share picture: a story-size PNG for the year')
    p.click('#pt-wr-done'); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => !!document.getElementById("pt-wr")'), False, 'Done closes it')

    # ---- the month's Wrapped has the same look, and no boss fight even with one saved
    p.evaluate('(Y) => { app.settings.bossWins = { [PT.ds(new Date(Y, 8, 7))]: { ts: 1, b: "Iron Golem", c: 20 } }; PT.wrapped.open(new Date(Y, 8, 1)); document.getElementById("pt-wr").classList.add("paused"); }', Y)
    ks, ml = p.evaluate('(Y) => PT.wrapped.slides(new Date(Y, 8, 1)).map(s => s.k)', Y), []
    for i in range(len(ks)):
        p.evaluate('(i) => { while (PT.wrapped.at() < i) PT.wrapped.next(); document.getElementById("pt-wr").classList.add("paused"); }', i); p.wait_for_timeout(700)
        ml.append(p.evaluate(LOOK))
    c.ok('boss' not in ks and 'loot' not in ks, 'September\'s Wrapped: no boss fight or loot slide (%s)' % ks)
    c.ok(len(set(x['bg'] for x in ml)) == 1 and set(x['img'] for x in ml) == {'none'} and not any(x['emoji'] for x in ml), 'and the same flat look, no emoji')
    p.evaluate('() => PT.wrapped.close()'); p.wait_for_timeout(300)

    # ---- Progress > History > Year in review: Play
    p.evaluate('() => { app.showView("progress"); const t = document.querySelector(".pt-ptab[data-tab=history]"); if (t) t.click(); }'); p.wait_for_timeout(400)
    p.evaluate('() => { const d = document.getElementById("pt-pg-recap"); if (d) d.open = true; }')
    c.eq(p.evaluate('() => { const b = document.getElementById("pt-wry-play"); return b && b.textContent.trim(); }'), '▶ Play %d Wrapped' % Y, 'Year in review has Play %d Wrapped' % Y)
    p.evaluate('() => document.getElementById("pt-wry-play").click()'); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => { const w = document.getElementById("pt-wr"); return w && [w.dataset.kind, w.getAttribute("aria-label")]; }'), ['year', '%d Wrapped' % Y], 'and it plays the year')
    p.evaluate('() => PT.wrapped.close()'); p.wait_for_timeout(300)
    p.evaluate('(y) => { const ch = document.querySelector(`[data-ry="${y}"]`); if (ch) ch.click(); }', str(Y - 1)); p.wait_for_timeout(300)
    c.eq(p.evaluate('() => { const b = document.getElementById("pt-wry-play"); return b && b.textContent.trim(); }'), '▶ Play %d Wrapped' % (Y - 1), 'picking %d there: Play %d Wrapped' % (Y - 1, Y - 1))
    # light mode: the design audit (contrast and the rest) on a slide with numbers
    p.evaluate('(Y) => { app.settings.theme = "light"; WorkoutStorage.saveSettings(app.settings); app.applyTheme(); PT.wrapped.openYear(Y); PT.wrapped.next(); document.getElementById("pt-wr").classList.add("paused"); }', Y); p.wait_for_timeout(900)
    r = p.evaluate(AUD)
    c.eq({k: r['samples'][k][:2] for k, v in r['counts'].items() if v and any('pt-wr' in str(x) for x in r['samples'][k])}, {}, 'light mode: no design audit tells on the slide')
    p.evaluate('() => PT.wrapped.close()')
    c.eq(p.errors, [], 'no errors')

# every slide fits a small phone
with page(w=360, h=700) as p:
    p.evaluate(SEED, Y)
    p.evaluate('(Y) => { PT.wrapped.openYear(Y); document.getElementById("pt-wr").classList.add("paused"); }', Y)
    bad = []
    for i in range(10):
        p.evaluate('(i) => { while (PT.wrapped.at() < i) PT.wrapped.next(); document.getElementById("pt-wr").classList.add("paused"); }', i); p.wait_for_timeout(900)
        if not p.evaluate(FITS): bad.append(p.evaluate('() => document.getElementById("pt-wr").dataset.k'))
    c.eq(bad, [], '360 x 700: every slide fits')
    c.eq(p.errors, [], '360: no errors')

# ---- the Home banner: December offers this year, the first half of January last year, once
for when, want, label in ((datetime.datetime(Y, 12, 3, 10), Y, 'December 3'), (datetime.datetime(Y + 1, 1, 5, 10), Y, 'January 5'), (datetime.datetime(Y + 1, 1, 20, 10), None, 'January 20'), (datetime.datetime(Y, 10, 3, 10), None, 'October 3')):
    with page() as p:
        p.clock.install(time=when)
        p.evaluate(SEED, Y)
        p.evaluate('() => { app.showView("home"); app.renderHomeBanners(); }'); p.wait_for_timeout(200)
        t = p.evaluate('() => { const b = document.querySelector(\'[data-banner="recap"]\'); return b ? b.textContent.replace(/\\s+/g, " ").trim() : ""; }')
        if want:
            c.ok(('Your %d Wrapped is ready' % want) in t and 'Play' in t, '%s: the Home banner offers your %d Wrapped (%r)' % (label, want, t[:60]))
        else:
            c.ok(not re.search(r'Your \d{4} Wrapped', t), '%s: no year banner (%r)' % (label, t[:60]))
        if label == 'December 3':
            p.evaluate('() => document.querySelector(\'[data-banner="recap"] .banner-act\').click()'); p.wait_for_timeout(300)
            c.eq(p.evaluate('() => { const w = document.getElementById("pt-wr"); return w && w.dataset.kind; }'), 'year', 'Play opens the year')
            c.eq(p.evaluate('() => app.settings.wrappedYearSeen'), str(Y), 'and it is marked as seen')
            p.evaluate('() => PT.wrapped.close()'); p.wait_for_timeout(300)
            p.evaluate('() => app.renderHomeBanners()')
            t2 = p.evaluate('() => { const b = document.querySelector(\'[data-banner="recap"]\'); return b ? b.textContent.replace(/\\s+/g, " ").trim() : ""; }')
            c.ok('November Wrapped is ready' in t2, 'then the month\'s banner (November) comes back (%r)' % t2[:50])
        if label == 'January 5':
            p.evaluate('() => document.querySelector(\'[data-banner="recap"] .banner-x\').click()'); p.wait_for_timeout(200)
            c.eq(p.evaluate('() => app.settings.wrappedYearSeen'), str(Y), 'Later puts the year off for good')
            t2 = p.evaluate('() => { const b = document.querySelector(\'[data-banner="recap"]\'); return b ? b.textContent : ""; }')
            c.ok(('%d Wrapped' % Y) not in t2, 'and the year\'s banner is gone')
        c.eq(p.errors, [], '%s: no errors' % label)

sys.exit(c.done())
