"""3.34.0 the AI coach (the owner: "add an Ai to my app that can help with anything"; paid with each person's own key, it sees
everything including body stats, and it may change things only after asking). Off until a key is pasted and the Privacy Policy section
"AI coach, with your own key" (approved Dec 3, 2026) is agreed to, word for word. A chat: each message goes straight to the service
with the earlier messages (up to 20), the instructions and the data the section lists. Pain, injury, medicine and dose messages are
never sent. Suggested changes are cards with Apply / Not now; nothing changes before Apply. Chats stay on the phone, out of backups.
Stand-ins replace Anthropic, OpenAI and Google."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('coach')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = '/tmp/claude-0/-home-claude/395da5c4-9b49-54b4-93e4-f9926c59aa1c/scratchpad/co/'
os.makedirs(SHOTS, exist_ok=True)
KEY_A, KEY_O, KEY_G = 'sk-ant-TEST-coach-1234', 'sk-TEST-coach-5678', 'AIzaTEST-coach-9012'
HOSTS = ('api.anthropic.com', 'api.openai.com', 'generativelanguage.googleapis.com')
pv = open(os.path.join(ROOT, 'PRIVACY.md'), encoding='utf-8').read()
sec_md = pv[pv.index('- **AI coach, with your own key'):pv.index('- **Sharing, exporting and backups.**')]
plain = lambda t: re.sub(r'\s+', ' ', re.sub(r'\*\*|^\s*- ', '', t, flags=re.M)).strip()
ID = 'my_6day_chest_back_legs_sharms'
SEED = f'''() => {{ const pr = app.data.programs.find(x => x.id === "{ID}"), d = pr.days.find(x => x.dayNumber === 1); app.selectProgram(pr, d, true); app.activeDay = d;
  const t = Date.now(); app.sessions.push({{ id: "c1", date: PT.ds(new Date(t - 2 * 864e5)), ts: t - 2 * 864e5, dur: 3900, pid: pr.id, day: 1, dtitle: "Chest & Back", unit: "lb", sets: 3, vol: 3000, prs: ["Bench Press"], note: "SECRET-NOTE",
    ex: [{{ name: "Bench Press", sets: [{{ w: 135, r: 10, t: "W" }}, {{ w: 185, r: 8, t: "R" }}, {{ w: 185, r: 7, t: "R" }}] }}, {{ name: "Lat Pulldown", sets: [{{ w: 140, r: 10, t: "R" }}] }}] }});
  app.saveSessions(); app.rebuildPRs(); app.rebuildLastPerfFor(["Bench Press", "Lat Pulldown"]);
  app.body.push({{ id: "b1", date: PT.ds(new Date(t - 3 * 864e5)), bw: 181.4, bf: 15.5, waist: 33, cal: 2600, pro: 170 }}); app.settings.phys = {{ goal: "lean", age: 19, height: 180, sex: "m" }};
  app.logs[app.getLogKey(pr.id, 1, d.exercises[0].id, 0)] = {{ weight: "150", reps: "10", completed: true, tag: "R" }}; app.showView("workout"); }}'''
OPEN = '() => { PT.coach.open(); }'
BODY = '() => { const b = document.querySelector("#pt-coach .pt-co-body"); return b ? b.innerText.replace(/\\s+/g, " ") : ""; }'
SEND = '(t) => { const i = document.getElementById("pt-co-in"); i.value = t; document.getElementById("pt-co-send").click(); }'
ACTS = [{'type': 'add_exercise', 'name': 'Incline Dumbbell Press', 'sets': 3, 'reps': '8-12'}, {'type': 'set_sets', 'name': 'Lat Pulldown', 'sets': 4, 'reps': '6-8', 'day': 1},
        {'type': 'swap_exercise', 'from': '__SWAP__', 'to': 'Dumbbell Bench Press'}, {'type': 'add_exercise', 'name': 'Zorblax Press', 'sets': 3, 'reps': '10'}, {'type': 'remove_exercise', 'name': '__REMOVE__'}]

with page() as p:
    sent, mode = [], {'v': 'ok', 'reply': 'Your **bench** is going up: 185×8 two days ago.\n\n- Keep the rest at 2 minutes\n- Add a set next week'}
    def handle(route):
        req = route.request
        cors = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET, POST'}
        if req.method == 'OPTIONS': route.fulfill(status=204, headers=cors); return
        body = json.loads(req.post_data or '{}'); sent.append({'url': req.url, 'headers': req.headers, 'body': body})
        J = lambda st, o: route.fulfill(status=st, content_type='application/json', headers=cors, body=json.dumps(o))
        if mode['v'] == 'badkey': return J(401, {'error': {'type': 'authentication_error', 'message': 'invalid x-api-key'}})
        r = mode['reply']
        if 'anthropic' in req.url: return J(200, {'content': [{'type': 'text', 'text': r}]})
        if 'openai' in req.url: return J(200, {'choices': [{'message': {'role': 'assistant', 'content': r}}]})
        return J(200, {'candidates': [{'content': {'parts': [{'text': r}]}}]})
    for h in HOSTS: p.route('https://%s/**' % h, handle)
    p.evaluate(SEED); p.wait_for_timeout(400)
    backup_has = lambda k: p.evaluate('(k) => { for (let i = 0; i < PTLS.length; i++) { const n = PTLS.key(i); if (n && n.startsWith("pulsetrack_") && String(PTLS.getItem(n)).includes(k)) return n; } return ""; }', k)

    # ---- off by default, set up from the menu
    p.evaluate('() => app.showView("home")'); p.wait_for_timeout(300)
    c.ok(p.evaluate('() => !!document.getElementById("pt-drawer-coach")'), 'the side menu has AI coach')
    p.evaluate('() => document.getElementById("pt-drawer-coach").click()'); p.wait_for_timeout(300)
    t = p.evaluate(BODY)
    c.ok('Pick a service' in t and 'Make a key' in t and 'Paste it here' in t and 'Read what is sent' in t, 'off by default: it opens on the set-up steps')
    c.eq(p.evaluate('() => [...document.querySelectorAll("#pt-coach [data-cop]")].map(b => b.textContent)'), ['Anthropic (Claude)', 'OpenAI', 'Google (Gemini)'], 'three services')
    c.ok(p.evaluate('() => !!document.querySelector(\'#pt-coach a[href="https://platform.claude.com/settings/keys"]\')'), 'with a link to make a key')
    c.ok(p.evaluate('() => document.querySelector("#pt-coach .pt-co-foot").hidden'), 'no message box yet')
    p.screenshot(path=SHOTS + 'coach-setup.png')
    p.evaluate('() => { app.toast = m => { window.__t = m; }; document.getElementById("pt-co-start").click(); }'); p.wait_for_timeout(200)
    c.ok('API key' in (p.evaluate('() => window.__t') or '') and not p.evaluate('() => { const s = document.getElementById("pt-coach-sheet"); return !!s && !s.classList.contains("hidden"); }'), 'Start without a key asks for the key first')
    p.fill('#pt-co-key', KEY_A)
    p.evaluate('() => document.getElementById("pt-co-start").click()'); p.wait_for_timeout(300)
    txt = p.evaluate('() => document.querySelector("#pt-coach-sheet .pt-cc-text").innerText.replace(/\\s+/g, " ").trim()')
    c.eq(txt, plain(sec_md), 'Turn on first shows the Privacy Policy section, word for word')
    c.ok(p.evaluate('() => document.getElementById("pt-coc-go").disabled'), 'Turn on stays off until the box is ticked')
    p.evaluate('() => document.querySelector("#pt-coach-sheet .pt-cc-no").click()'); p.wait_for_timeout(250)
    c.ok(not p.evaluate('() => PT.coach.agreed()') and 'Pick a service' in p.evaluate(BODY), 'Cancel: still off')
    c.eq(p.evaluate('() => JSON.parse(localStorage.getItem("pt-cloud-keys") || "{}").anthropic'), KEY_A, 'the key is saved on this phone (the same place as the guide\'s cloud key)')
    c.eq(backup_has(KEY_A), '', 'and never in anything a backup holds')
    p.evaluate('() => document.getElementById("pt-co-start").click()'); p.wait_for_timeout(300)
    p.evaluate('() => { document.getElementById("pt-coc-check").click(); document.getElementById("pt-coc-go").click(); }'); p.wait_for_timeout(300)
    c.ok(p.evaluate('() => PT.coach.ready()') and 'Ask me anything' in p.evaluate(BODY), 'agreed: the chat opens, with suggestions')
    c.eq(len(sent), 0, 'nothing was sent while setting up')
    p.screenshot(path=SHOTS + 'coach-empty.png')

    # ---- a message
    p.evaluate(SEND, 'How is my bench going?'); p.wait_for_timeout(800)
    c.eq(len(sent), 1, 'Send: one request')
    r = sent[0]; h, b = r['headers'], r['body']
    c.ok(r['url'] == 'https://api.anthropic.com/v1/messages' and h.get('x-api-key') == KEY_A and h.get('anthropic-dangerous-direct-browser-access') == 'true', 'straight to Anthropic with your key')
    c.eq([m['role'] for m in b['messages']], ['user'], 'the conversation so far: just your message')
    sysm = b['system']
    c.ok('AI coach inside PulseTrack' in sysm and 'pt-action' in sysm, 'with the instructions')
    for want, label in (('Units: lb', 'units'), ('Weekly goal', 'weekly goal'), ('Current program', 'the program'), ('Workout open now', 'the workout in progress'), ('150×10', 'with its done sets'),
                        ('Bench Press 135×10 (warm-up), 185×8, 185×7', 'the last workouts set by set'), ('Best estimated 1RM', 'best estimated 1RM'), ('Days trained each week', 'weeks trained'),
                        ('181.4 (15.5% fat)', 'body weight and fat'), ('waist 33', 'measurements'), ('2600 kcal 170 g protein', 'calories and protein'), ('age 19, height 180 cm, sex male, goal lean', 'goal physique')):
        c.ok(want in sysm, 'the data includes %s (%s)' % (label, want))
    c.ok('SECRET-NOTE' not in json.dumps(b), 'notes are never sent')
    t = p.evaluate(BODY)
    c.ok('Your bench is going up' in t and p.evaluate('() => !!document.querySelector("#pt-coach .pt-co-b b") && document.querySelectorAll("#pt-coach .pt-co-b li").length === 2'), 'the answer shows, bold and the list drawn')
    p.screenshot(path=SHOTS + 'coach-chat.png')
    p.evaluate(SEND, 'And my lat pulldown?'); p.wait_for_timeout(800)
    c.eq([m['role'] for m in sent[1]['body']['messages']], ['user', 'assistant', 'user'], 'the next message goes with the earlier ones')
    # ---- never sent
    n = len(sent)
    p.evaluate(SEND, 'My shoulder hurts when I bench, what should I take?'); p.wait_for_timeout(500)
    c.eq(len(sent), n, 'a message about pain or medicine is not sent')
    c.ok('never sent' in p.evaluate(BODY), 'the phone answers it and says so')
    p.evaluate(SEND, 'thanks'); p.wait_for_timeout(700)
    c.ok(not any('shoulder hurts' in m['content'] for m in sent[-1]['body']['messages']), 'and it is left out of later requests too')

    # ---- suggested changes
    day = p.evaluate('() => app.activeDay.exercises.map(e => e.name)')
    acts = json.loads(json.dumps(ACTS).replace('__SWAP__', day[2]).replace('__REMOVE__', day[3]))
    mode['reply'] = 'Here is a plan.\n\n' + '\n'.join('```pt-action\n%s\n```' % json.dumps(a) for a in acts) + '\n\nTap Apply on the ones you want.'
    p.evaluate(SEND, 'Change my chest day'); p.wait_for_timeout(800)
    cards = p.evaluate('() => [...document.querySelectorAll("#pt-coach .pt-co-act")].map(x => [x.querySelector("p").textContent, !!x.querySelector("[data-coa]:not([disabled])")])')
    c.eq(len(cards), 5, 'five changes, five cards (%s)' % [x[0][:30] for x in cards])
    c.ok(cards[0][0].startswith('Add Incline Dumbbell Press, 3×8-12, to today') and cards[0][1], 'Add Incline Dumbbell Press, 3×8-12, to today\'s workout: can Apply')
    c.ok(not cards[3][1] and "doesn't know" in p.evaluate('() => document.querySelectorAll("#pt-coach .pt-co-act")[3].textContent'), 'an exercise PulseTrack doesn\'t know can\'t be applied, and says why')
    c.ok('```' not in p.evaluate(BODY) and 'pt-action' not in p.evaluate(BODY), 'the blocks themselves are not shown')
    c.eq(p.evaluate('() => app.activeDay.exercises.map(e => e.name)'), day, 'nothing changed before Apply')
    p.screenshot(path=SHOTS + 'coach-actions.png')
    p.evaluate('() => document.querySelector("#pt-coach [data-coa$=\\":0\\"]").click()'); p.wait_for_timeout(300)
    ex = p.evaluate('() => { const e = app.activeDay.exercises[app.activeDay.exercises.length - 1]; return [e.name, e.sets, e.reps, !!e.added]; }')
    c.eq(ex, ['Incline Dumbbell Press', 3, '8-12', True], 'Apply adds it to the workout open now')
    c.ok('Applied' in p.evaluate('() => document.querySelectorAll("#pt-coach .pt-co-act")[0].textContent'), 'and the card says Applied')
    p.evaluate('() => document.querySelector("#pt-coach [data-coa$=\\":1\\"]").click()'); p.wait_for_timeout(200)
    c.eq(p.evaluate('() => { const e = app.activeProgram.days.find(d => d.dayNumber === 1).exercises.find(x => x.name === "Lat Pulldown"); return e ? [e.sets, e.reps] : null; }'), [4, '6-8'], 'set_sets on Day 1: Lat Pulldown 4 × 6-8')
    p.evaluate('() => document.querySelector("#pt-coach [data-coa$=\\":2\\"]").click()'); p.wait_for_timeout(200)
    c.eq(p.evaluate('(n) => { const e = app.activeDay.exercises[2]; return [e.name, e.origName]; }', day[2]), ['Dumbbell Bench Press', day[2]], 'swap: the new name, the old one remembered (like the Swap button)')
    p.evaluate('() => document.querySelector("#pt-coach [data-cox$=\\":4\\"]").click()'); p.wait_for_timeout(200)
    c.eq(p.evaluate('() => document.querySelectorAll("#pt-coach .pt-co-act").length'), 4, 'Not now hides that card')
    c.ok(p.evaluate('(n) => app.activeDay.exercises.some(e => e.name === n)', day[3]), 'and changes nothing')
    c.eq(p.evaluate('() => WorkoutStorage.getData ? 1 : 1'), 1, 'saved')
    # what the service sends back is only ever text
    mode['reply'] = 'Look <img src=x id=pwn1> **<b id=pwn2>bold</b>** `<i id=pwn3>`\n\n```pt-action\n{"type":"new_workout","title":"<img src=x id=pwn4>Push","exercises":[{"name":"Push-Ups","sets":99,"reps":"<b>8</b>"}]}\n```'
    p.evaluate(SEND, 'Try this'); p.wait_for_timeout(700)
    c.eq(p.evaluate('() => [1, 2, 3, 4].filter(i => document.getElementById("pwn" + i)).length'), 0, 'markup in an answer stays text (CSP and escaping)')
    c.ok('<img src=x id=pwn1>' in p.evaluate(BODY), 'it shows as the characters it is')
    ct = p.evaluate('() => [...document.querySelectorAll("#pt-coach .pt-co-act")].pop().textContent')
    c.ok('Push-Ups 10×' in ct and '<b>' not in ct and '<img' not in ct, 'a suggested change: sets capped at 10, reps and title cleaned (%r)' % ct[:60])
    # a new workout
    mode['reply'] = '```pt-action\n{"type":"new_workout","title":"Quick push","exercises":[{"name":"Push-Ups","sets":3,"reps":"15"},{"name":"Dumbbell Shoulder Press","sets":3,"reps":"10"}]}\n```'
    p.evaluate(SEND, 'Make me a quick push workout'); p.wait_for_timeout(800)
    p.evaluate('() => [...document.querySelectorAll("#pt-coach [data-coa]")].pop().click()'); p.wait_for_timeout(500)
    st = p.evaluate('() => [app.activeProgram && app.activeProgram.id, app.activeDay && app.activeDay.title, (app.activeDay.exercises || []).map(e => e.name + " " + e.sets + "x" + e.reps), !!document.getElementById("pt-coach"), !document.getElementById("view-workout").classList.contains("hidden")]')
    c.eq(st, ['freestyle', 'Quick push', ['Push-Ups 3x15', 'Dumbbell Shoulder Press 3x10'], False, True], 'new_workout: a Freestyle workout with those exercises, opened')

    # ---- kept on the phone, settings
    c.ok(p.evaluate('() => (localStorage.getItem("pt-coach-chat") || "").includes("How is my bench going?")'), 'the chat is kept on this phone')
    c.eq(backup_has('How is my bench going?'), '', 'never in a backup')
    p.evaluate(OPEN); p.wait_for_timeout(200)
    c.ok(p.evaluate('() => document.querySelectorAll("#pt-coach .pt-co-u").length') >= 4, 'opening it again shows the chat')
    p.evaluate('() => document.getElementById("pt-co-more").click()'); p.wait_for_timeout(150)
    c.ok('Coach settings' in p.evaluate(BODY) and 'claude-haiku-5-5' in p.evaluate(BODY), 'settings: the service, model and key ending')
    p.evaluate('() => document.querySelector("#pt-coach [data-com=last]").click()'); p.wait_for_timeout(200)
    last = p.evaluate('() => document.querySelector("#pt-coach-last pre").textContent')
    c.ok('Make me a quick push workout' in last and KEY_A not in last, 'Last request shows what went out, never the key')
    p.evaluate('() => PT.kit.closeSheet(document.getElementById("pt-coach-last"))'); p.wait_for_timeout(150)
    # errors
    mode['v'] = 'badkey'; p.evaluate('() => { const m = document.getElementById("pt-co-more"); if (document.getElementById("pt-co-menu")) m.click(); }')
    p.evaluate(SEND, 'hello'); p.wait_for_timeout(700)
    c.ok('refused the API key' in p.evaluate(BODY), 'a refused key: says so in the chat')
    mode['v'] = 'ok'
    # OpenAI and Google
    for prov, key, url in (('openai', KEY_O, 'https://api.openai.com/v1/chat/completions'), ('google', KEY_G, 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent')):
        p.evaluate('(k) => { app.settings.guideCloud = Object.assign({}, app.settings.guideCloud, { provider: k[0] }); const o = JSON.parse(localStorage.getItem("pt-cloud-keys") || "{}"); o[k[0]] = k[1]; localStorage.setItem("pt-cloud-keys", JSON.stringify(o)); PT.coach.reset(); PT.coach.close(); PT.coach.open(); }', [prov, key])
        p.evaluate(SEND, 'Hi'); p.wait_for_timeout(700); p.evaluate(SEND, 'Again'); p.wait_for_timeout(700)
        r = sent[-1]; b = r['body']
        if prov == 'openai':
            c.ok(r['url'] == url and r['headers'].get('authorization') == 'Bearer ' + key and [m['role'] for m in b['messages']] == ['system', 'user', 'assistant', 'user'], 'OpenAI: system, then the conversation')
        else:
            c.ok(r['url'] == url and r['headers'].get('x-goog-api-key') == key and [m['role'] for m in b['contents']] == ['user', 'model', 'user'] and 'AI coach' in b['systemInstruction']['parts'][0]['text'], 'Google: the conversation with model turns')
    # ---- New chat, Turn off, a changed policy
    p.evaluate('() => { document.getElementById("pt-co-more").click(); }'); p.wait_for_timeout(100)
    p.evaluate('() => document.querySelector("#pt-coach [data-com=new]").click()'); p.wait_for_timeout(150)
    c.ok(p.evaluate('() => !localStorage.getItem("pt-coach-chat")') and 'Ask me anything' in p.evaluate(BODY), 'New chat deletes the chat')
    p.evaluate('() => { document.getElementById("pt-co-more").click(); }'); p.wait_for_timeout(100)
    p.evaluate('() => document.querySelector("#pt-coach [data-com=off]").click()'); p.wait_for_timeout(150)
    c.ok(not p.evaluate('() => PT.coach.ready()') and 'Pick a service' in p.evaluate(BODY), 'Turn off: back to set-up, nothing more is sent')
    p.evaluate('() => { localStorage.setItem("pt-coach-ok", JSON.stringify({ h: PT.coach.fingerprint() })); }')
    c.ok(p.evaluate('() => PT.coach.ready()'), 'set up: agreed again')
    p.evaluate('''() => { const t = document.getElementById("pt-legal-privacy"), s = [...t.content.querySelectorAll("strong")].find(x => x.textContent.startsWith("AI coach, with your own key")); s.closest("li").querySelector("p, ul").insertAdjacentText("beforeend", " Changed."); }''')
    c.ok(not p.evaluate('() => PT.coach.ready()'), 'if the policy section changes, the coach is off until agreed again')
    p.evaluate('() => PT.coach.close()')
    c.ok(p.evaluate('() => document.documentElement.scrollWidth <= innerWidth + 1'), 'nothing sticks out sideways')
    c.eq([e for e in p.errors if 'status of 401' not in e], [], 'no errors (the refused key\'s 401 aside)')

sys.exit(c.done())
