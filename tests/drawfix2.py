"""3.36.0 drawings that were filed under the wrong movement (the owner: check all the 2D art, a beginner must understand it).
 - Hip extensions (cable, lever, standing) were drawn as overhead triceps extensions.
 - Ring, suspender and inverted rows were drawn as a standing bent-over row; they hang under the bar/rings now.
 - A step-up with a knee raise was drawn as a hanging leg raise on a captain's chair.
 - Bodyweight lying leg curls were drawn as a standing biceps curl.
 - One-arm kettlebell swings were drawn as a stretch; "outstretched" no longer makes a stretch.
 - Decline presses with a Smith bar, a cable or an EZ bar floated in the air; they lie on a decline bench now."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('drawfix2')
ID = '(n) => { const c = PT.figure.classify(n); return c && c.id; }'
MACH = '(n) => { const d = PT.figure.demo(n); return d && d.machine; }'

with page(w=400, h=300) as p:
    p.wait_for_function('() => typeof EXERCISE_DATABASE !== "undefined" && EXERCISE_DATABASE.length > 3000 && !!PT.figure && !!PT.machineDemo', timeout=40000)

    for n in ('Cable Standing Hip Extension', 'Lever Standing Hip Extension', 'Long Lever Standing Hip Extension',
              'Standing Hip Extension (Bent Knee)', 'Standing Hip Extension (Straight Leg)'):
        c.eq(p.evaluate(ID, n), 'hip_extension', f'{n}: a hip extension, not a triceps extension')
    for n in ('Overhead Triceps Extension', 'Lever Overhead Triceps Extension', 'Cable Overhead Extension'):
        c.eq(p.evaluate(ID, n), 'overhead_triceps', f'{n}: still an overhead triceps extension')

    for n in ('Ring Elevated Row', 'Suspender Row', 'Suspender Middle Row', 'Ring Single Arm Rear Delt Row', 'Inverted Wide Row', 'Underhand Grip Inverted Back Row'):
        c.eq(p.evaluate(ID, n), 'inverted_row', f'{n}: hangs under the bar or rings')
    c.eq(p.evaluate(ID, 'Bodyweight Standing Row'), 'bent_row', 'Bodyweight Standing Row is unchanged')
    c.eq(p.evaluate(ID, 'Barbell Row'), 'bent_row', 'Barbell Row stays a bent-over row')

    for n in ('Dumbbell Step Up With Knee Raise', 'Barbell Knee Raise Step Up'):
        c.eq(p.evaluate(ID, n), 'step_up', f'{n}: a step-up')
    for n in ('Hanging Knee Raises', "Captain's Chair Leg Raises", 'Hanging Leg Raises'):
        c.eq(p.evaluate(ID, n), 'hanging_leg_raise', f'{n}: still a hanging raise')

    for n in ('Bodyweight Lying Legs Curl', 'Bodyweight Lying Alternate Legs Curl'):
        c.eq(p.evaluate(ID, n), 'supine_leg_curl', f'{n}: lying down')
    c.eq(p.evaluate(ID, 'Lying Leg Curls'), 'leg_curl', 'Lying Leg Curls stays the machine curl')

    for n in ('Kettlebell One Arm Swing', 'Kettlebell Single Arm Swing'):
        c.eq(p.evaluate(ID, n), 'swing', f'{n}: a swing')
    c.ok(p.evaluate(ID, 'Single Leg Bridge With Outstretched Leg') != 'stretch', 'an outstretched leg is not a stretch')
    c.eq(p.evaluate(ID, 'Rocking Frog Stretch'), 'stretch', 'a real stretch stays a stretch')

    for n in ('Smith Machine Decline Press', 'Smith Decline Bench Press', 'Cable Decline Press', 'Cable Decline One Arm Press', 'EZ Barbell Decline Close Grip Face Press'):
        c.eq(p.evaluate(MACH, n), 'decline_bench', f'{n}: lies on a decline bench')
    c.eq(p.evaluate(MACH, 'Decline Bench Press'), 'decline_station', 'Decline Bench Press stays on its station')
    c.eq(p.errors, [], 'no errors')

sys.exit(c.done())
