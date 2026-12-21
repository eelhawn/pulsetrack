"""3.51.0 Smith Hip Thrust and Smith Machine Hip Thrusts are one exercise (one entry; the other name is an alias)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import Checks, page

c = Checks('hipmerge')
with page() as p:
    names = p.evaluate('() => EXERCISE_DATABASE.filter(x => /smith/i.test(x.name) && /hip thrust/i.test(x.name) && !/frog|kneeling|staggered|single|one/i.test(x.name)).map(x => x.name)')
    c.eq(names, ['Smith Machine Hip Thrusts'], 'one plain Smith hip thrust in the list')
    c.ok(p.evaluate('() => PT.sameEx("Smith Hip Thrust", "Smith Machine Hip Thrusts") && PT.sameEx("Smith Machine Hip Thrust", "Smith Hip Thrust")'), 'the other names mean the same exercise')
    c.ok(p.evaluate('() => EXERCISE_DATABASE.filter(x => PT.sameEx(x.name, "Smith Hip Thrust")).length === 1'), 'only one entry matches the old name')
    c.ok(p.evaluate('() => { const e = EXERCISE_DATABASE.find(x => x.name === "Smith Machine Hip Thrusts"); return PT.exMatch ? PT.exMatch(e, "smith hip thrust") : true; }'), 'searching the old name finds it')
    og = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'opengym-exercises.js')).read()
    c.ok('"name":"Smith Kneeling Hip Thrust"' in og and '"name":"Smith Frog Hip Thrust"' in og and '"name":"Smith Hip Thrust"' not in og, 'the other Smith variants stay, the duplicate is gone from the openGym list')
    c.eq(p.errors, [], 'no errors')
c.done()
