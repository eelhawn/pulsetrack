"""3.31.0 drawings that looked wrong (the owner: "u fked some of the drawings like incline db press wth is that").
 - Incline presses on their bench (Dumbbell Incline Press, Incline Bench Press): the bench is drawn steeper than the figure's own, and the
   hands stayed where they were, so the weight started behind the head and came down on the face. The hands now move with the shoulder:
   arms straight up over the shoulder at the top, the weight on the upper chest at the bottom.
 - Overhead presses (dumbbell, Smith, machine): halfway up the arm swung back behind the head; now the weight goes straight up.
 - Bar on your back (squat, good morning, lunge, calf raise): the elbows pointed up past the head; now they point down.
 - Dips on the dip station: the feet touched the floor at the bottom; now the knees bend with the feet behind, off the floor.
 - Behind-The-Back Barbell Wrist Curls: drawn sitting with the bar in front; now standing, the bar behind the thighs.
 - Weighted Decline Sit-Ups: drawn on the floor; now on the decline bench holding the plate."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('drawfix')
# every pose of a demo (start, the in-between ones, halfway), the way module 146 collects them
POSES = '''(n) => { const out = []; PT.figure.demoWith(n, j => { out.push(JSON.parse(JSON.stringify(j))); return "x"; }); return out; }'''
MPOSES = '(n) => { const r = PT.machineDemo.posesOf(n); return r ? { machine: r.machine, frames: r.frames } : null; }'
LAY = '([id, kit]) => PT.figure.layout(id, kit).frames.map(f => f.j)'

def deg(a, b):  # angle of a -> b from straight up, in degrees (0 = straight up)
    import math
    return abs(math.degrees(math.atan2(b[0] - a[0], a[1] - b[1])))

with page(w=400, h=300) as p:
    p.wait_for_function('() => typeof PT !== "undefined" && !!PT.figure && !!PT.machineDemo', timeout=20000)

    # ---- incline presses on their own bench
    for n, mach in (('Dumbbell Incline Press', 'adjustable_bench'), ('Incline Bench Press', 'incline_station')):
        r = p.evaluate(MPOSES, n)
        c.eq(r and r['machine'], mach, f'{n}: drawn on the {mach}')
        top, bot = r['frames'][0], r['frames'][-1]
        c.ok(top['hand'][1] < top['head'][1] and deg(top['shoulder'], top['hand']) < 15,
             f'{n}: at the top the arm points straight up over the shoulder ({deg(top["shoulder"], top["hand"]):.0f} degrees off)')
        c.ok(top['hand'][0] > top['head'][0] + 4, f'{n}: the weight is over the chest, not behind the head (hand x {top["hand"][0]:.0f}, head x {top["head"][0]:.0f})')
        c.ok(bot['hand'][1] > bot['head'][1] + 8 and bot['hand'][0] > bot['shoulder'][0], f'{n}: at the bottom the weight is on the chest, below the head and in front')
        c.ok(all(j['hand'][0] > j['head'][0] for j in p.evaluate(POSES, n)), f'{n}: never behind the head on the way')

    # ---- overhead presses: straight up, never back behind the head
    for n in ('Dumbbell Shoulder Press', 'Smith Machine Overhead Press', 'Machine Shoulder Press', 'Seated Dumbbell Press', 'Overhead Press'):
        js = p.evaluate(POSES, n)
        worst = min(j['grip'][0] - j['shoulder'][0] for j in js)
        c.ok(len(js) >= 5 and worst > -6, f'{n}: the weight stays over or in front of the shoulder all the way up (worst {worst:.0f} px)')

    # ---- bar on the back: elbows down
    for id_ in ('squat', 'good_morning', 'seated_good_morning', 'lunge', 'calf_raise'):
        js = p.evaluate(LAY, [id_, 'barbell'])
        c.ok(all(j['elbow'][1] > j['hand'][1] for j in js), f'{id_}: the elbows point down under the bar, not up past the head')
    js = p.evaluate(POSES, 'Barbell High-Bar Back Squat')
    c.ok(all(j['elbow'][1] > j['hand'][1] - 2 for j in js), 'Barbell High-Bar Back Squat: elbows down all the way through the squat')

    # ---- dips: feet off the floor
    r = p.evaluate(MPOSES, 'Triceps Dips')
    low = max(max(j['toe'][1], j['ankle'][1], j['toe2'][1]) for j in r['frames'])
    c.ok(r['machine'] == 'dip_station' and low < 204, f'Triceps Dips on the dip station: the feet stay off the floor (lowest {low:.0f}, floor 210)')
    js = p.evaluate(LAY, ['dip', 'none'])
    c.ok(all(j['ankle'][0] < j['hip'][0] - 40 and abs(j['ankle'][1] - j['knee'][1]) < 12 for j in js), 'dips: the knees bend with the feet up behind')

    # ---- behind-the-back wrist curls
    c.eq(p.evaluate('() => PT.figure.classify("Behind-The-Back Barbell Wrist Curls")'), {'id': 'wrist_curl_behind', 'kit': 'barbell', 'draw': 'wrist_curl_behind'}, 'Behind-The-Back Barbell Wrist Curls has its own drawing')
    js = p.evaluate(POSES, 'Behind-The-Back Barbell Wrist Curls')
    c.ok(all(j['hand'][0] < j['hip'][0] and j['shoulder'][1] < j['hip'][1] - 40 for j in js), 'standing, hands behind the thighs')
    c.ok(js[-1]['grip'][0] < js[0]['grip'][0] - 3, 'the bar curls up and back')
    c.eq(p.evaluate('() => PT.figure.classify("Barbell Wrist Curls").id'), 'wrist_curl', 'Barbell Wrist Curls stays the seated wrist curl')
    c.ok(p.evaluate('() => PT.musclesOf("Behind-The-Back Barbell Wrist Curls").muscles[0].muscle_id') == 'forearm_flexors', 'its muscles: the forearm flexors')

    # ---- weighted decline sit-ups (3.35.0: one exercise with Decline Sit-Ups; a plate in the name still draws the plate)
    c.eq(p.evaluate('() => PT.equip.of("Plate Decline Sit-Ups").items'), ['ab_bench', 'plate'], 'a plate decline sit-up: the decline bench and a plate')
    c.eq(p.evaluate('() => (PT.machineDemo.posesOf("Plate Decline Sit-Ups") || {}).machine'), 'ab_bench', 'its demo is on the decline bench')
    c.eq(p.evaluate('() => [PT.equip.of("Decline Sit-Ups").items, PT.equip.of("Weighted Decline Sit-Ups").items, (PT.machineDemo.posesOf("Decline Sit-Ups") || {}).machine]'), [['ab_bench'], ['ab_bench'], 'ab_bench'], 'Decline Sit-Ups (and its old weighted name) is on the decline bench, not the floor')
    c.eq(p.evaluate('() => PT.equip.of("Plate Sit-Ups").items'), ['plate'], 'a plate sit-up (not decline) stays on the floor')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
