# PulseTrack 💪

**A free workout tracker that lives on your phone and works with no internet.**
Pick a program, log your sets, beat your records. No account, no ads, no sign-up. Your data stays on your phone (the optional live family board, off until you start or join one, sends only a small scrambled update).

*Version 3.52.0*

PulseTrack installs to your home screen like a normal app. It comes with **59 ready-made programs** (nearly all of them planned over several weeks, six of them two-a-day, with morning and evening sessions; 12-week plans from Arnold, Ronnie Coleman, Phil Heath and Kris Gethin, plus routines of pro bodybuilders like Mike Mentzer, Dorian Yates, Frank Zane, Chris Bumstead, Flex Wheeler, Lee Priest, Layne Norton, Reg Park, Dave Draper and Dexter Jackson) and **646 exercises**, and you can add your own of both. It has rest and interval timers, a separate **cardio and sports logger**, charts, personal records, a 1-rep-max calculator, body tracking, and a muscle map that shows what is recovered and what is behind. You can change how it looks (light or dark, 304 themes, any colour, 40 fonts).

## Contents

- [Install and update](#install-and-update)
- [Your first workout](#your-first-workout)
- [AI coach](#ai-coach)
- [Programs](#programs)
- [While you train](#while-you-train)
- [Progress and records](#progress-and-records)
- [Body tracking](#body-tracking)
- [Cardio and sports](#cardio-and-sports)
- [Search and name clean-up](#search-and-name-clean-up)
- [Backup and sharing](#backup-and-sharing)
- [Settings and looks](#settings-and-looks)
- [Good to know](#good-to-know)
- [Managing the project](#managing-the-project)
- [Licence](#licence)
- [Version history](#version-history)

---

## Install and update

**Install.** Open the app link in your phone's browser once, with internet.

| Phone | Steps |
|---|---|
| iPhone (Safari) | Share button → **Add to Home Screen** → Add |
| Android (Chrome) | ⋮ menu → **Install app** (or **Add to Home screen**) |

After that it opens full screen like any app and works offline. On Android, touch and hold the icon for shortcuts: **Start workout**, **Log a set** and **Today** (new in 3.16.0; iPhones don't offer these for web apps). **Settings → App** shows **Works offline ✓** when the whole app is saved on the phone (and the side menu shows "offline ✓" next to the version). If it ever says **Not saved for offline yet**, tap **Save now** with internet on.

**Update.** When new files have been uploaded to GitHub:

1. Open the app **with internet**.
2. Close it fully and open it again.
3. You have the new version, and your data is still there.

Android updates on the first refresh. iPhone can be slower: if you don't see the update, close the app completely and reopen it while online.

---

## Your first workout

1. Open the app. You land on **Home**. Nothing is picked for you.
2. Tap **Choose a Program** and look around. Opening a program only lets you look, it never makes it yours. Tap **Select** on the one you want (more in [Your current program](#your-current-program)), or start **Freestyle** for a free workout.
3. Tap a day to see every exercise with its sets, reps and rest.
4. For each set, type your **weight** and **reps**, then tap the check mark. The rest timer starts by itself.
5. Tap **Finish Workout**. You get a summary, and the next day lines up as **Up next**.

**App tour (new in 3.34.0).** Right after you agree to the Terms the first time, a short tour shows you around: the tab bar, the menu,
Settings, programs, the workout screen, Progress, Search, the AI coach, and how to get an API key for it (step by step, with each
service's key page). Back, Next and Skip; it lights up each part it talks about. See it again any time: menu > **App tour**, or
Settings > App > **Show the app tour**.

---

## AI coach

New in 3.34.0. Menu > **AI coach** is a chat that helps with anything: training, your program, form, progress, food basics, or any other
question. It knows your training and body data, and it can suggest changes that you approve.

- **Your own key.** It runs on an API key from your own account with Anthropic (Claude), OpenAI (ChatGPT) or Google (Gemini), the same
  key as the guide's cloud answers. Each message is charged to that account, so set a spending limit there. The key stays on the phone
  and is never in a backup.
- **Set up:** pick a service, make a key on its site (the screen links the key page), paste it, then read the Privacy Policy section
  "AI coach, with your own key" and tick **I have read this and agree**. Until then nothing is sent.
- **What it sees:** your units, weekly goal, current program and the workout in progress, your last 15 workouts set by set, your best
  estimated 1RM for up to 25 exercises, your weeks, and your body weight, body fat, measurements, calories, protein and Goal physique
  details. Not your notes, photos, form clips or backups. The Privacy Policy section lists it exactly, and **Last request** (the coach's
  menu) shows exactly what went out, without the key.
- **Never sent:** messages about pain, injuries, medicine or doses. The phone answers those itself and suggests a professional.
- **Changes, with your OK:** it can suggest adding, swapping or removing an exercise, changing sets or reps (on the workout open now or a
  day of your program), or setting up a new one-off workout. Each suggestion is a card with **Apply** and **Not now**; nothing changes
  until you tap Apply, and it's done the same way as on the workout screen. An exercise PulseTrack doesn't know can't be applied (add it
  in My Exercises first).
- **The chat** stays on the phone, out of backups. The coach's menu (⋯) has **New chat**, the model, **What is sent**, **Last request**,
  **Change service or key**, **Forget key** and **Turn off**.

---

## Programs

The **Workout** tab along the bottom (next to Home, History and Progress) opens this page, with all the programs, **Build me a program**, the playlist and the rest. If a workout is running, the tab takes you back to it from another tab, and tapping it again while you are on the workout (or the day list) goes up to this page.

### Built in (58)

**12-week plans, week by week:** Phil Heath, Lou Ferrigno, Arnold Schwarzenegger, Dorian Yates (Blood & Guts), Mountain Dog 200-Rep (John Meadows), Jay Cutler, Ronnie Coleman, Kris Gethin Legacy Fat Loss Trainer, Kris Gethin 12 Weeks to Muscle.

**Other programs:**
- Kris Gethin: 12 Weeks to Muscle (84 days, hypertrophy first, then drop sets, supersets and giant sets)
- FST-7: Big and Ripped (8 weeks)
- FST-7 Hard Body Blueprint: Level 1
- Jim Stoppani: Shortcut to Shred (6 weeks)
- Jim Stoppani: Super Shredded 8 (base 6 days)
- HIIT 100's fat-loss program (36 workouts)
- Kai Greene: Beast of the Beach (6 weeks)
- Kris Gethin DTP 4-Day Split
- Arnold Blueprint: Phase 1 + Phase 2 (one 8-week program)
- Bulk with Buendia and Shred with Buendia
- USN 5 Day Mass Plan
- 6-Day Upper/Lower Split (High Volume)

**22 more from pro bodybuilders, new in 2.37.0, 15 more in 2.39.0, 4 two-a-day programs in 2.40.0, and Chris Bumstead's push/pull/legs in 2.41.0:** see [Pro bodybuilder programs](#pro-bodybuilder-programs-new-in-2370) below.

### The Programs screen (new look in 2.37.0, two-a-day shelf in 2.40.0)

The list used to be a tall stack of buttons and big cards. It is now built to be scanned:

- **Current program card** on top: the program you are on, your week, and the next workout (**Next: Week 3 · Day 2: Pull**), with an **Open** button. If nothing is selected it says so.
- **Two-a-day shelf (new in 2.40.0):** right under the current program, a row of sunrise-to-night cards, one per two-a-day program. Each shows the athlete, the title, the **AM** session and the **PM** session of its first double day (for example **AM Chest & Back / PM Thighs, Calves & Abs**), and days a week. Swipe sideways for the rest, tap a card to open the program, or tap **See all**. The shelf only shows on the plain All view; search or any filter hides it so the list stays the list.
- **Tools in one compact grid:** **Build me a program** across the top, then **Create your own**, **Paste a program**, **Import a file**, **Share link**, **Guided mobility** and **Stretch routine**, and (new in 2.43.0) **Steal a day** and **Playlist** on a row of their own. Same buttons as before, a third of the height.
- **Search** by program name, athlete, tag, workout name or **exercise**. Typing "hack squat" lists every program that has one; "zane" lists his three; "mentzer pullover" narrows to the one program that has both. Every word has to match, and the match is highlighted.
- **Filter chips with counts:** **All**, **Pro plans** (tied to a named athlete), **Two-a-day** (any program with morning and evening sessions), **Mass**, **Cutting**, **Strength**, **Beginner** and **Mine** (programs you made or imported).
- **One slim row per program:** a coloured badge with the athlete's initials (the same colour for every program of one athlete), the title, and one line of facts, like **Mass · 6 days/wk · 12 weeks · Advanced**. Two-a-day programs also carry a small gold **☀ ☾ AM+PM** tag (**☀ wk 10–12** when only some weeks train twice a day). Rows are grouped as **Your programs**, **Pro programs** (by athlete) and **More programs**. The current program's row says **✓ Current**.
- **Tap a row to open it. Tap ⋯ for the rest:** **Open program**, **Steal a day from it** (2.43.0), **Make it my current program**, **Add to my calendar** (2.68.0), **Share** and **Delete from this phone** (asks first in the app's own dialog, then offers **Undo** for 10 seconds; a built-in program can also be added back later).
- The labels (athlete, goal, level, days a week) come from `programs.js`. Programs you made yourself get a guess from their title and tags.

#### How a two-a-day program looks inside (new in 2.40.0)

Open one and the day list shows what each session is. A day titled **Mon AM: Chest & Back** reads **☀ MONDAY · MORNING** over **Chest & Back**, with a gold bar down the left; **Mon PM: Thighs, Calves & Abs** reads **☾ MONDAY · EVENING** with an indigo bar and sits tight under it, so each day's pair is one block. A note above the list says how it runs: do the morning session, eat and rest, then the evening session a few hours later. Each session is still its own workout, with its own sets, timer and finish screen, and it counts when you finish it, so **Up next** goes from Monday morning to Monday evening to Tuesday. The progress line says **sessions done** instead of days. Programs that put both in one day (Franco Columbu's **Chest, Shoulders, Abs (AM) + Arms (PM)**) show the two sessions on two lines inside the card.

It works for your own programs too: name the days **Mon AM: Legs** and **Mon PM: Arms** (or **Legs (AM) + Arms (PM)**) and they get the same look, the AM+PM tag, and a place on the Two-a-day shelf.

### Pro bodybuilder programs (new in 2.37.0)

Routines that well-known bodybuilders trained on, as published in books, magazines and training journals. Every one follows its source's exercises, order, sets and reps. Where a source gave a range of sets ("4-5 sets") the lower number is used, and where it did not say how long to rest the app uses a normal rest for that kind of lift; each exercise's note says when something was filled in. **These are written up from published accounts. They are not official programs from the athletes or the publishers, and none of the people named are connected with PulseTrack.** Several are far more volume than most people can recover from (Oliva, Draper, Columbu), so read the program's description before you start.

| Athlete | Program | How it runs | Source |
|---|---|---|---|
| Frank Zane | Beginner Full Body | 3 days a week; 1 set, then 2 sets | Zane Body Training Manual |
| Frank Zane | Upper/Lower 4-Day | 2 sets of 10 on every move | Secrets of Advanced Bodybuilding |
| Chris Bumstead | Off-Season 8-Day Split | 3 on, 1 off; machines, drop sets, slow lowering | Fitness Volt |
| Layne Norton | PHAT | 2 power days and 3 hypertrophy days a week | StrengthLog |
| Lee Haney | Stimulate, Don't Annihilate | 3 on, 1 off; chest/arms, legs, back/shoulders, two ways each | Set For Set |
| Kevin Levrone | 6-Day Split | 3 workouts, each twice a week; heavy then pump work | Fitness Volt |
| Sergio Oliva | The Myth's 6-Day Routine | Very high volume, weight added every set | Marty Gallagher's account |
| Reg Park | Beginner 5x5 | Full body A/B, 2-week cycle | Fitness Volt |
| Dave Draper | 1960s Training Journals | Two alternating days, six days a week | davedraper.com |
| Dexter Jackson | Four-Day Split | Chest/biceps, quads, shoulders/triceps, back/hamstrings | Fitness Volt |
| Larry Scott | Mr. Olympia 1965 Split | One muscle a day, 6 days | Fitness Volt |
| Vince Gironda | 8x8 Method | 8 sets of 8, 30 s rest, 4 workouts | Fitness Volt |
| Arnold Schwarzenegger | The Golden Six | 6 exercises, 3 days a week | Fitness Volt |
| Jay Cutler | 4-Day Mass Split | Chest/triceps, back/biceps, shoulders, legs | Fitness Volt |
| Franco Columbu | 14-Day Rotation | 2 weeks, morning and evening sessions combined into one day | Set For Set |
| Big Ramy | 5-Day Bro Split | One muscle a day, machines and cables | Set For Set |
| Pro collection | Leg Days | Platz, Warren, Walker, Curry (pick one as your leg day) | magazine and web write-ups |
| Pro collection | Upper-Body Days | Jackson, Wheeler, Ramy, Walker, Curry (pick one) | magazine and web write-ups |

The two **collections** are not weekly plans. Each "day" is one athlete's signature session; use it in place of your own leg, chest, back or shoulder day.

#### 15 more, new in 2.39.0

| Athlete | Program | How it runs | Source |
|---|---|---|---|
| Dorian Yates | 1987-1992 Build | 2 working sets to failure per exercise; chest/arms twice, legs heavy and light, back/shoulders once | Lift Vault |
| Mike Mentzer | Traditional 5-Day Split | His pre-Heavy-Duty split: 5 sets of everything, one muscle a day | Set For Set |
| Chris Bumstead | 2024 Off-Season 9-Day Split | Tri-sets, two 10x10 sets, rest on days 4 and 9 | Primebeast newsletter |
| Flex Wheeler | Bro Split Hypertrophy | 6 days, 4x12 on almost everything, two leg days (Week 1 of his published program) | Boostcamp coach page |
| Flex Wheeler | Super Hypertrophy | Same layout, quad-first legs and cable crossovers (Week 1 of his published program) | Boostcamp coach page |
| Lee Priest | Full Body + Arm Day | Three full-body days plus his superset arm workout | BarBend, Set For Set |
| Ronnie Coleman | Back & Leg Specialization | Thickness and width back days, two leg days | Fitness Volt |
| Ronnie Coleman | 6-On, 1-Off Split | His own week: back + biceps, chest + triceps, legs, shoulders, back + biceps, chest + triceps, rest. The split is his; the 54 exercises are our pick from his documented lifts, 12 weeks, same week repeated | Men's Health UK (his Instagram video with Jeremy Ethier), Generation Iron, Built for Athletes, Fitness Volt, Iron Man magazine, Hunt Fitness |
| Ronnie Coleman | Olympia Powerbuilding (4 Days) | Back + biceps, chest + triceps, shoulders + traps + calves, legs; sets of 2 on deadlift and squat. 4 weeks (the page shows week 1, which repeats); rests are 1:00 as listed, 3 minutes on the heavy sets of 2 (ours) | Exercise.com |
| Ronnie Coleman | High-Rep 6-Day Split | Legs twice, back + triceps, shoulders, chest + biceps, chest + triceps + abs; 15-20 reps. The version that circulates, 'not an exact replica' by DMoose's own words; rests and the 12 weeks are ours | Jacked Gorilla, DMoose |
| Ronnie Coleman-Inspired | 4-Day Upper/Lower | Not his routine: Set For Set's adaptation for average lifters, two upper and two lower days; weekdays, rests and the 12 weeks are ours | Set For Set |
| Arnold Schwarzenegger | Blueprint: Phase 1 + Phase 2 | The two Blueprint programs that were already in the app, joined: weeks 1-4 Phase 1 (Blueprint to Mass), weeks 5-8 Phase 2 (Blueprint to Cut), six days a week. Nothing in the workouts changed | the two programs already in the app |
| Nick Walker | Weekly Split | Legs, push, pull, legs, mixed; the source lists exercises only, so sets and reps are ours | Fitness Volt |
| Kai Greene | 5-Day Body-Part Split | High volume, calves twice a week | Lift Vault |
| Vince Gironda | 10-8-6-15 Method | Upper/lower; 4 sets at 10, 8, 6 and 15 reps off your 6-rep max | Lift Vault (Iron and Grit) |

Several of these are third-party reconstructions or a single published week of a longer program; each description says which, and where the source gave no sets, reps or rest the notes say the numbers are ours.

#### 4 two-a-day programs, new in 2.40.0

Twice-a-day training is rarely published set by set, so each description says exactly what comes from the source and what is our arrangement of it.

| Athlete | Program | How it runs | Source |
|---|---|---|---|
| Arnold Schwarzenegger | Double Split (Two-a-Day) | Mon/Wed/Fri: chest and back in the morning, thighs, calves and abs in the evening. Tue/Thu/Sat: shoulders, arms and calves. The same sets and reps as weeks 10-12 of the 12-week Arnold plan, as a one-week program you can repeat | the Arnold 12-week plan already in the app |
| Jay Cutler | Two-a-Day Cycle | One body part a day, twice a day, three on, one off, two on, one off: chest, arms, back, rest, shoulders, legs, rest. Back is 18 sets of rows and pulls in the morning and 5 sets of deadlifts in the evening; the other days use the exercises from his published sessions, heavy work in the morning and isolation in the evening (that split is ours) | Fitness Volt (his cycle and two-a-days), Bodybuilding.com (Living Large back day) |
| Dave Draper | Double-Split Days (1964-65 Logs) | The real days he logged on his site, each big day split into a morning and evening session: chest and back, then thighs and calves; delts and triceps, then biceps and forearms; plus a single back day. His logged weights are in the notes as a guide | davedraper.com, "Dave Draper's Actual Workouts of the 1960s" |
| Lou Ferrigno | Peak Two-a-Days | His six body-part workouts (chest, back, legs, abs, shoulders, arms) as a twelve-session week, each muscle twice. Which workout goes in the morning and which in the evening is ours | Fitness Volt (from Iron Man) for the numbers, The Body Blueprint for the report of twice-daily training |

Two programs that were already in the app train twice a day as well and now sit on the shelf: **Franco Columbu's 14-Day Rotation** (AM and PM in one day) and the **Arnold 12-Week Plan** (weeks 10-12). I also looked for Sergio Oliva, Kevin Levrone, Kai Greene, Phil Heath and Ronnie Coleman, but could not find a published two-a-day routine with exercises and numbers for them, so they are not here.

#### Chris Bumstead's push / pull / legs, new in 2.41.0

| Athlete | Program | How it runs | Source |
|---|---|---|---|
| Chris Bumstead | Push / Pull / Legs | Two push days, two pull days and two leg days, then a rest day. A few heavy sets lead each day, then constant-tension work: timed 40-second sets, supersets (chest flyes with triceps, calves with hamstring curls, lateral raises with push-ups, leg press with calf raises) and drop sets, ending Pull Day 2 with one big dumbbell-curl drop set | Fitness Volt, "Chris Bumstead Reveals Intense Push, Pull, Legs Workout Routine" (his 2019 YouTube video) |

The article gives no schedule, so the six days run back to back with a rest day after them; that arrangement and the rest times are ours. Warm-up sets are written in the notes and are not counted in the sets, and the article's 2 drop sets of 20 cable rows on Pull Day 2 are left off. This is a different split from his two off-season programs.

### Steal a day (new in 2.43.0)

Take one workout from any program without taking the whole program. **Programs → Steal a day** opens a finder:

- **Pick a muscle** (Chest, Back, Shoulders, Arms, Quads, Hams & glutes, Calves, Abs) and it lists the best days for it from every program in the library plus your own, best first. A day is ranked by how many of its hard sets hit that muscle, and only days that are mostly that muscle (at least 40% of the sets and at least 5 sets) are listed. Each row shows the day, the athlete and program, its biggest muscle groups with set counts, and the number of exercises and minutes.
- **Or search** an athlete, a program or a day name ("Cutler", "back width", "PHAT"). The list shows 30 at a time with **Show more**.
- **Tap a day** to see all its exercises with sets and reps, then choose what to do with it:
  - **Do it now:** a one-off **Freestyle** workout with those exercises. Your program is not touched, and your current program stays your current program. If your Freestyle workout already has sets logged, it asks before replacing it.
  - **Add to my current program:** a new day at the end of it. Only offered when your current program is one you made yourself (see below).
  - **Add to one of my programs:** pick any program you made, and the day goes at the end of it.
  - **Start a new program from it:** a program of your own with just that day. Add more days to it later from the same screen.
- **Nothing in a built-in program is ever edited.** The day is copied with fresh ids, and supersets are kept (the last exercise is never left linked to nothing). That is why **Add to my current program** is not offered while a built-in program is current: use **Add to one of my programs** or **Start a new program from it** instead.
- **Other ways in:** a program's **⋯** menu (**Steal a day from it**, showing only that program's days), the workout screen's **⋯ More → Steal this day…** (for the day on screen), and the **Weak points** card on Progress → Strength, whose **Find a day for triceps** button (it names your weakest muscle) opens the finder already set to the matching muscle.

### Program playlist (new in 2.43.0)

Run programs one after another with no thinking about it, for example **8 weeks of Chris Bumstead's push / pull / legs, 1 deload week, then 8 weeks of Arnold's double split**. **Programs → Playlist**:

- **Build a playlist:** add programs (search by name or athlete) and **deload weeks**, set the number of weeks for each with − and +, reorder with the arrows, remove with ✕. It shows the total, for example "17 weeks in all, about 4 months". A program you add runs for its own length (12 weeks for most of the library). Two ready-made ones are offered: **Mass cycle** (12 weeks of CBum push/pull/legs, a week off, 12 weeks of Arnold's double split) and **Base then size** (6 weeks of Reg Park's full-body 5x5, a deload week, 12 weeks of Frank Zane's upper / lower).
- **Start today** makes the first program your current program, starting at **Day 1** (its earlier progress in the program is cleared, and the app tells you so before you start).
- **It moves on by itself.** Each time you open the app, if the current stage's weeks are up, the next stage begins: the next program becomes your current program at Day 1 and a note says so. A deload stage keeps your current program and tells you to run it with the same weights and about half the sets. It only ever moves **one stage at a time**, so a long break never skips a whole program. After the last stage it says **Playlist finished**.
- **Home shows one slim row** above the work check-in: **Week 2 of 8 · Chris Bumstead: Push / Pull / Legs** and **Next: Deload week on Dec 23**. Tap it for the whole line-up with dates, a ✓ on finished stages and the current one highlighted. There you can **Skip to next stage**, add **+1 week** to the current stage, or **Stop playlist** (your current program stays as it is). If you switch to a different program on your own, the sheet offers **Make it my current program** to get back on track.
- **On Progress too:** the **History** tab's **Training year** section shows the whole chain with dates above the calendar (current stage marked, later stages with their start and end dates).
- If a program in the playlist was deleted from the phone, it is added back from the built-in list when its turn comes.
- The playlist is saved with your settings, so it is in backups. Stopping it, or never starting one, changes nothing.

### Your current program

Your **current program** is the one that Home, the side menu and **Start Workout** use. **You** choose it. The app never picks it for you, and browsing never changes it.

- On the **Programs** screen, tap **⋯** on a row and choose **Make it my current program**, or open a program and tap **Select**. The one you picked sits in the **Current program** card at the top, and its row shows a green **✓ Current** tag.
- Open a program you haven't selected and a bar says **Just looking** with a **Select** button. Inside one of its workouts, a small bar says **Not your current program** with **Select it**, which also makes that day your next one.
- While you look around, Home and the side menu keep showing your own program.
- **Switch week** counts as choosing the program, because you are starting it there.
- **Empty Workout**, **Do Again**, **Freestyle**, and the **Open** buttons after you add or create a program do not change it.
- If nothing is selected and you finish a program's workout, a note offers **Make "…" your current program?**. Nothing happens unless you tap it.
- Deleting a program you were only looking at leaves your current one alone.

### Programs that run for several weeks

- A **week bar** is pinned right under the header of the Days screen (**Week 4 of 12 · 3/64 done**, with a **Switch week** button). It stays there while you scroll the list of days.
- **Switch week** opens a grid of the weeks. Tap the one you are on: earlier weeks are marked done and **Up next** jumps there. Going back to an earlier week works the same way. Your saved workouts and PRs are never changed.
- This works for every program that is laid out week by week: the 12-week plans, Kris Gethin 12 Weeks to Muscle and Legacy 12-Week, FST-7 Big and Ripped, both Jim Stoppani 6-week programs, the programs that repeat a few days over several weeks (Kai Greene 6 weeks: days 1-6 for weeks 1-3, days 7-12 for weeks 4-6; FST-7 Level 1: weeks 1 and 3 use days 1-5, weeks 2 and 4 use days 6-10), and, since 2.48.0, almost everything else (below). For those, the plan stays on the first set of days until you finish them, then moves to the next week.
- **Longer programs (new in 2.48.0).** The programs that used to be one week on repeat now run for several weeks, so the week bar counts a real plan (**Week 6 of 12 · Build**) and the days list has headers like **Weeks 5-8 · Build**. Which weeks are real and which are ours is spelled out in each program's description:
  - **Weeks as published.** Shred with Buendia is 8 weeks (Phase 1 is weeks 1-4, Phase 2 is weeks 5-8). Arnold's Blueprint is one 8-week program: Phase 1 (from his Blueprint to Mass) is weeks 1-4 and Phase 2 (from his Blueprint to Cut) is weeks 5-8, six days a week each (in Phase 2 Monday/Thursday, Tuesday/Friday and Wednesday/Saturday repeat). Frank Zane's beginner routine is 8 weeks: one set of every exercise for weeks 1-3, then two sets, as his manual says.
  - **Weeks that PulseTrack adds.** The original sources only describe one week or a few weeks, so for the rest we added a plain progression and say so in the description. In the 12-week programs, weeks 1-4 are the routine exactly as published. **Build** (weeks 5-8) adds a set to the first two lifts of each day (never above 5 sets) and two reps to the other plain lifts. **Push** (weeks 9-11) goes back to the published sets but heavier on the first two lifts (two fewer reps, 20 s more rest). **Deload** (week 12) is about 60% of the sets, so go lighter. Jay Cutler's 4-day split is 8 weeks the same way (4 as published, 3 Build, 1 Deload).
  - **Method programs are left alone.** Layne Norton's PHAT, Kris Gethin's DTP split, Super Shredded 8, Vince Gironda's 8x8 (6 weeks plus an easy week) and 10-8-6-15 (8 weeks) keep every set and rep as published, with just an easy final week. Arnold's Golden Six is the same three workouts for 12 weeks (the length is our choice), adding weight whenever you hit all the reps. Anything that is part of a method (8x8, FST-7 finishers, pyramids like 10, 8, 6, 15, drop sets, Tabata, AMRAP) is never changed in any program.
  - A day that would come out the same in a later phase is simply reused, so the days list only shows what really changes. Progress you already had is kept: a "Week 3" counter becomes week 3 of the plan.
- The **Pro Leg Days** and **Pro Upper-Body Days** collections, and programs you build or import yourself, are still a single week repeated. They have the same bar with a plain week counter, and **Switch week** asks for the week number.
- Every day is labelled like **Week 4 of 12 · Day 2**, the days list has week headers and scrolls to **Up next**, and rest days are skipped automatically.
- **Switch week** counts as choosing the program, because you are starting it there.
- History remembers which week each workout was in.

### Add training to your calendar (new in 2.68.0)

Put your program's workouts in your phone's calendar, so they show up next to everything else, with a reminder. Tap **⋯** on a program in the Programs list, then **Add to my calendar**.

- **One small sheet.** **First workout** (a date), **Time** (6:00 PM to start), **Remind me** (none, at the start, 15 minutes, 30 minutes or 1 hour before; 30 minutes to start), **For** how many weeks, and **Training days** (Mon to Sun buttons). Under it a box says how many workouts that makes, the first and last date, and the first three. **Add to calendar** saves a small calendar file (`.ics`). Open it, or choose Calendar from the share list if your phone offers one, and your calendar adds every workout.
- **One event per workout.** The title is the day's name (**Chest, Upper Back & Abs**, without the "Monday:" or "Week 3" in front), the notes say the program, the week and the day, then list the exercises with sets and reps. Each event is as long as the day's estimated minutes.
- **Which days.** A program that names its weekdays (**Monday: Chest**, **Mon AM: Arms**) keeps those weekdays, and the Mon to Sun buttons are hidden because the program already decided. Any other program goes on the days you pick, and the usual days for its number of workouts a week are already picked (three workouts: Mon, Wed, Fri; four: Mon, Tue, Thu, Fri; five: Mon to Fri; six: Mon to Sat). Rest days in a program are not events: the weekdays are the rest days. If the program has 6 workouts a week and you pick 4 days, the box says its weeks will take a little longer.
- **Weeks.** A program with weeks (**Week 3 of 8**, a week plan) goes week by week and starts with all of its weeks; **−** and **＋** change how many. A program that repeats one week repeats it for the number of weeks in its name ("6-Weeks to Massive Arms" gives 6), or 4 if the name has none, up to 12.
- **Morning and evening.** On a two-a-day program the **AM** session goes at 7:00 AM (or earlier, if you picked an earlier time) and the **PM** session at 5:00 PM (or later), both on the same day.
- **Safe to do again.** Every workout has a fixed ID, so adding the same program again after you changed the time or the days updates those events in most calendar apps instead of doubling them. Events that no longer exist (you chose fewer weeks) stay until you delete them in the calendar.
- **Times do not move.** They use your phone's own clock, so a 6:00 PM workout stays at 6:00 PM when you travel.
- **Remembered.** The time, the reminder and the days you picked are saved in your settings (and in a backup) for next time.
- Freestyle has no set days, so it has nothing to add. This is separate from **Phone alerts** on timers and the pre-workout protocol, which make their own small calendar files.

### Skipping a workout

Can't train today (a long day of work, an injury, a trip)? You don't need to delete the exercises or turn the day into a rest day.

- On the Home card tap **Skip this workout**, or tap **Skip day** at the top of the workout screen. You get one question first: **Skip this workout?**
- The day counts as done, so **Up next** moves on to the following day (and to the next week when the week is finished), the same as after finishing a workout. It works the same in the week-by-week plans and in the programs that repeat a few days.
- **Nothing is saved to History.** No volume, stats or streak days are added, and your records are never touched.
- Any sets you had already checked off for that day are cleared, so it comes back fresh. The question tells you how many.
- In the days list a skipped day says **SKIPPED** instead of **DONE**. It stays in the program, and you can still open it and do it later; finishing it makes it a normal **DONE** day.
- **Undo** stays on the screen for a few seconds after skipping and puts everything back exactly as it was.
- The buttons only show for the program you are currently on, on a day that has exercises. Rest days have their own **mark as done**, and Freestyle workouts have nothing to skip.

### Busy-season version (new in 2.35.0)

Slammed at work? Open any program's day list and tap **Busy-season version**. Pick **2, 3 or 4 days a week** and **30, 45 or 60 minutes** a workout. The app builds full-body days from the exercises that program leans on most (a squat, a hinge, a push, a pull and so on, at least three muscle groups a day) and checks each day fits your time. The preview shows the days before you save; **Create this program** adds it as a new program called "... · Busy season". Your own program is not changed, so you can switch back when the busy stretch ends. The button is hidden on Freestyle and on busy-season programs themselves.

### Build me a program, pick your own muscles (new in 2.50.0)

On the Programs screen, **Build me a program** now has a fifth split next to Push / Pull / Legs, Upper / Lower and the rest: **Pick my own muscles**. You build the week, the app fills in the exercises.

- **Your days.** Each day is a card. Tap the muscles that day trains (chest, back, shoulders, biceps, triceps, forearms, quads, hamstrings, glutes, calves, abs and core, traps, lower back) and set **how many exercises each muscle gets**, 1 to 8. Or start a day from a ready-made one (Push, Pull, Legs, Upper, Lower, Chest & back, Shoulders & arms, Arms, Core). Up to 14 days.
- **Rest days are days in the list.** Tap **＋ Rest day** and put it where you want it, so "rest only on Sunday" is a 7-day list with the last day a rest day.
- **Copy a day.** **Copy** adds a day that runs the very same exercises ("Same exercises as day 1"). **Make it different** turns the copy into its own day with its own picks. Removing the original hands its muscles to the copy.
- **Supersets.** Tick **Chest ↔ back** (Arnold style: one chest exercise, one back exercise, over and over), **Biceps ↔ triceps**, **Quads ↔ hamstrings** and **Abs in pairs** (abs run two by two, for example leg raises with bent-knee raises). With none ticked every exercise stands alone. The longer list starts so the alternation lasts the whole day.
- **Exercise choice.** **Classics** (default: the well-known lifts and what you already do), **Balanced** or **Mix it up** (fresher picks, steering away from what you did lately). Goal and equipment work as before. Machines only, dumbbells only or bodyweight only builds what fits and says so when a muscle runs short.
- **Preview before it is saved.** Every day is listed with its exercises, sets, reps and superset pairs. **↻** swaps one for another that trains the same muscle (the superset pair stays), **✕** removes one (its partner is freed), **Shuffle** re-picks one day with the same muscle counts, **Shuffle everything** re-picks the lot, **Change the days** goes back, **Save program** saves it. Copied days follow the day they copy.
- **Length and name.** 1 week (repeat it) or 4 weeks with progression (week 2 one more rep, week 3 one more set on the big lifts, week 4 an easy week; rest days stay rest days). Give it a name; it is saved under **More programs** with the Custom tag.
- Your days, supersets, exercise choice and name are remembered for the next time.

### Make your own

- **Program builder:** create a program, add days and exercises, set sets, reps and rest.
- **Edit any program:** add, remove, swap or reorder exercises, and change sets and reps.
- **Move exercises up and down:** every exercise card on the workout screen has an up arrow and a down arrow (top right, above Swap and Delete). Tap one and the exercise changes places with the one above or below it. The card stays under your thumb, so you can keep tapping to carry it further. The arrows are greyed out at the top and bottom of the list. Sets you already typed or checked off move with their exercise. A superset (A1/A2) moves as one block, so it never gets split up; to change the order inside a superset, unlink it, move the exercise, then link it again. It works in every program, including Freestyle, and the new order is remembered. **Clear Progress** puts the program's original order back.
- **Save a finished workout as a routine** to repeat it.
- **Supersets:** two exercises done back to back. They show as A1/A2, B1/B2 and each has its own weight and reps. To make one, tap **+ Superset with next** in the gap between two exercises; tap **Superset with next · Unlink** to separate them. The rest timer waits until the last exercise of the pair.
- **Share** a program as a link, or **import** one from a link or a `.json` file.
- **Share one workout day (new in 2.19.0).** Edit a day the way you like it, then tap **Share day** on the workout screen (next to Clear Progress). It sends that day exactly as it is now, with your extra sets and swapped exercises, as a link (or a small file if it is very big). The other person opens the link, or taps **Programs → Paste a Share Link** and pastes it. A sheet shows what is inside and where it will go: by default the **same day of the same program** if they have it, otherwise the next day of their current program. They can change the program and the day, then tap **Replace Day N**. That day's exercises, name and length are swapped for yours. Their own day is kept underneath like any other edit, so **Clear Progress** on that day puts **their original day back** (exercises, name and length), and so does **Reset All Days**. A note under the day's name says it is a shared workout until then. Sets they had logged on that day are cleared when it is replaced; saved workouts in History and records are never touched. Or they can tap **Just do it once (Freestyle)** to run the workout without changing any program. On an iPhone, a link opened in Safari does not see the app on the Home Screen (they keep separate data), so the app offers to copy the link: open the Home Screen icon and use **Programs → Paste a Share Link**.

### Reset and restore

- **Clear Progress** puts a day back to exactly the program's original: added exercises and extra sets go, removed ones come back. Your History and records are never deleted.
- **Deleted a built-in program?** **Add Back a Built-in Program** restores it.

---

## While you train

### Logging a set

- **Set tags:** **R** regular, **W** warm-up, **D** drop set, **F** failure.
- **Previous numbers:** each set shows what you did last time.
- **Dumbbells:** enter the weight of **one** dumbbell. Your volume counts both hands. Since 2.60.0 that is true for **every** dumbbell exercise, hammer curls, lateral and front raises, rear delt flyes, flyes and kickbacks included (before, only exercises with "dumbbell" in the name counted two). One-dumbbell moves (goblet squat, pullover, overhead extension, side bend, single-arm and one-leg moves) still count one, and so do your own exercises, which keep the kind you picked. **Settings → Count both dumbbells** turns it off.
- **Typo check (new in 2.60.0):** when you tap the check on a set that looks like a slip of the finger, a small sheet asks before it is saved, for example **Did you mean 70?** (you typed 700) with **Use 70**, **Keep 700** and **Let me change it**. It compares with what you did last time on that exercise and only speaks up when a number is far off: a weight about 5 times higher or lower than last time (an extra or missing zero), 30 or more reps at 4 times last time, or weight and reps typed in each other's boxes. When it cannot guess the fix it asks **Is that weight right?**. It does not ask about warm-up or drop sets, bodyweight moves, cardio, exercises with no earlier numbers, or an ordinary jump up, and **Keep** means that same number on that exercise is not asked about again this session. Works in Guided mode too. **Settings → Typo check** turns it off.
- **Each side or total? (new in 2.38.0):** cable, machine and dumbbell exercises have a small tappable label above the weight box. A cable crossover has two stacks, a plate machine has plates on both sides, so do you type 25 or 50? Tap the label and pick **Each side** (type one stack, one side or one dumbbell, and volume counts both) or **Total** (type everything together, and volume counts it once). The label always says which one the app expects: **Each side · Reps**, **Total · Reps** or, for dumbbells, **Each hand · Reps**. Every cable and machine exercise that can have two stacks or plates on both sides (seated cable rows, pulldowns, cable curls and pushdowns, chest, row and shoulder machines, leg presses and so on; since 2.60.3, before that only crossovers, flies and cable presses) shows an amber **Each stack or total?** until you choose. It stays quiet on one-handle and one-leg moves (single-arm, single-leg) and on moves that are one load by nature (leg extensions and curls, calf raises, hip abductors, kickbacks, ab and woodchopper moves, pec decks, shrugs). The choice is remembered per exercise (and travels in backups), and the same note shows in Guided mode next to the weight. **25 each side and 50 total count as the same work** (500 volume at 10 reps either way). It only affects workouts you save from now on; past sessions keep how they were logged. Estimated 1RM, PRs, volume and History show the number you typed, and (since 2.62.0) **strength levels match it to the standard**: see *Strength levels follow your choices* below. **Back to the app's default** in the same sheet undoes it. Dumbbell exercises still start as Each hand, and barbell, bodyweight and cardio exercises have no switch.
- **Change it from the exercise (new in 2.64.0):** tap an exercise anywhere (Progress, records, search, History) and its sheet has a small **How you type it** card, above the exercise note: **Weight** (**Each side**, or **Each hand** on dumbbells, / **Total**) and, where the exercise has the choice, **Reps** (**Per hand**, **Per leg** or **Per side** / **Total**). It is the same choice as the label in a workout, so new sets use it straight away. It says **auto** until you pick one. Right after you change it, if older workouts of that exercise are counted the other way, the card says how many and offers **Change them too**: those sets get your new answer, their volume is worked out again, and records and strength levels follow. **Undo** puts them back. Nothing about past workouts changes unless you tap it. Barbell, bodyweight and cardio exercises have no card.
- **Reps: per hand or total? (new in 2.59.0, on every dumbbell exercise since 2.59.1):** every dumbbell exercise (hammer curls, lateral and front raises, flyes, kickbacks, presses, rows, curls, lunges and step-ups, and so on, whether or not "dumbbell" is in the name), the one-sided cable and machine moves (single-arm, single-leg, unilateral) and iso-lateral machines get a second small button right next to the weight one. Tap **Reps: per hand** (or **per leg**, or **per side**) when you type the reps of ONE hand (10 on each arm: type 10, and volume counts both hands), or **Reps: total** when you add both together (10 on each arm: type 20, and volume counts every rep once). The button always says how the app is counting right now, shown quietly until you pick; picking one highlights it. The choice is remembered per exercise (and travels in backups), shows in Guided mode ("each hand · reps total") and is saved with every set, so volume, estimated 1RM, PRs, strength levels and History all read your reps the way you meant them: a set of 20 total reps is graded like 10 per hand, and History shows it as **30 × 20 total**. With two dumbbells in a lunge or step-up, **per leg** counts both dumbbells on every step of both legs. It works together with the weight button (each hand/total weight and per hand/total reps can be mixed freely). It is not offered where there is nothing to split: goblet squats, pullovers, overhead extensions and leg curls (one dumbbell held with both hands), and barbell, bodyweight and cardio exercises. Past sessions keep how they were logged, and **Back to the app's default** in the same sheet undoes it.
- **Bodyweight moves:** pull-ups and dips use your body weight, with a **Weighted / Assisted** switch. The same idea works on every other bodyweight exercise (see the next item).
- **Bodyweight exercises: 0 is your body, a number is extra (new in 2.20.0, extra weight added in 2.54.0, one exercise with or without weight since 3.35.0):** on push-ups, sit-ups (plain and decline), Russian twists, planks, hanging leg raises, back extensions, bench dips, bodyweight squats and the rest of the Library's **Bodyweight** exercises, **0** means just your body and a number is **extra weight on top**: with 180 lb logged, **0** counts 180 lb, **30** counts 180 + 30 = 210 lb. (Before 2.54.0 a 30 counted as only 30 lb, so adding weight could make a set worth less than none.) The box says **BW** for a 0 and **+lbs** for anything else, the column says **Added · Reps**, and a one-line note shows the sum as you type. Volume, estimated 1RM, PRs, charts, the **e1RM** chip and strength levels use it; History shows **BW × 12** or **BW+30 × 12**. An **empty** box still counts as nothing, so only a typed number counts. Other exercises (dumbbells, cables, machines, barbells) are unchanged: a 30 there is 30. Each set remembers your body weight that day, so a new body weight only changes sets logged without one. Sets from before 2.54.0 are read the same way (and their totals worked out again once), except that a number of **half your body weight or more** is treated as the whole load, as before, since it was most likely the total. If no body weight is logged yet, a note under the exercise offers to open **Body & Photos**. When you hit the top of the rep range on every set, the suggestion says to add reps or hold a weight. Since 3.35.0 there is no separate "Weighted" version of these: Russian Twists, Pull-Ups, Chin-Ups, Chest Dips, Triceps Dips, Bench Dips, Push-Ups, Back Extensions, Crunches, Plank, Sit-Ups and Decline Sit-Ups are each one exercise, and the weight you type is what makes it weighted (see [One exercise with or without weight](#one-exercise-with-or-without-weight-new-in-3350)).
- **Timed sets (per-set timers new in 2.42.0):** planks, holds, hangs and carries (and any set with a target like "45s" or "40 sec") get a ⏱ button on the set. It counts up, or down from the target, and beeps. If the reps are written one entry per set, like **8-10, 8-10, 40 sec, 40 sec**, each set reads its own entry: only the two 40-second sets get a timer, and the reps box on each set shows that set's own target. On a **weighted** timed set (leg press for 40 seconds, curls for 40 seconds) the seconds are **not** written into the reps box, because they would make a fake estimated 1RM; the timer saves the seconds, tells you the time is up, and you type the reps you got. Bodyweight holds like planks still fill the reps box with the seconds.
- **Cardio:** log minutes and distance, and see your pace over time.
- **Notes:** add a note to any exercise or day.
- **Swap an exercise:** tap swap and **★ Similar exercises** lists the closest matches first, each with a short reason ("Same movement · Cable · Reverse grip"). **Everything in the list trains the same muscle** as the exercise you are looking at (the muscle is shown next to the title, for example "Side Delts · closest first"). Chest Dips only suggests chest exercises, Triceps Dips only triceps, and a barbell row never suggests a shoulder exercise. Inside that muscle the order comes from the movement, the equipment and the grip or angle, so Rope Pushdown suggests other pushdowns before it suggests a triceps machine, and a bench press suggests other flat presses before incline ones. Exercises you have done before are marked with your last weight and reps. Below the list, every exercise in that muscle group is still there.
- **Search by any name:** the exercise picker and the Library also search an exercise's other names. Type "barbell bench press" or "triceps rope pushdown" and you get Bench Press or Rope Pushdown, with "also called …" under it.
- **Form tips:** each exercise card has a **Form tips ›** link with a short checklist written for that exact exercise (a one-line **What it is** for the machines added in 2.61.0, then the set-up and the movement step by step, and the usual mistake to avoid) and a button to watch a video on YouTube. Every exercise in the library has its own, and every exercise the built-in programs use is in the library too. Exercises you create yourself use a general set of tips when one fits, since they have none of their own.
- **Form clips (new in 2.44.0):** next to **Form tips ›** each exercise card has a **🎥 Clips** button (with the count when there are some). It opens that exercise's clips and lets you **Record a clip** with the phone's camera or **Choose a video** you already filmed. The video file is saved as it is (nothing is re-encoded or uploaded); a clip filmed from an exercise card remembers the heaviest set you logged that day, so two clips can read **205 × 5** and **225 × 5**. Tap a clip to watch it with **0.25×, 0.5× and 1×** speed, **◀ frame / frame ▶** to step one frame at a time, a scrubber, an optional note, **Share** and **Delete**. **Compare two clips** plays two of them side by side with one set of controls (the scrubber follows the longer one). **⋯ More → Form clips** and **Body → Form clips** open the whole collection, grouped by exercise. Clips live on this phone only, like progress photos: **they are not in the backup file** (too big) and **Reset everything** removes them. A clip over 120 MB asks before saving and one over 400 MB is refused; film 10 to 20 seconds of one set. Some phones will not play a video in a format they cannot decode, in which case the clip saves but its picture stays blank.
- **Bar path and bar speed (new in 2.46.0):** on barbell lifts (squats, bench, deadlifts, presses, rows, cleans and the like) a **🎯 Bar path** button sits next to **🎥 Clips**. Prop the phone side-on so the plate on the end of the bar stays in the picture, then **tap the left edge of the plate and the right edge**. Choose which plate it is at the top (a 45 lb or 20 kg plate is 450 mm across; 35, 25, 10 and 5 lb plates and a custom size are in the list): the plate's real size gives the scale, so speeds come out in metres a second. A green ring follows the plate straight away, so you can check it holds before you lift. Press the red button (with an optional 5 or 10 second delay to get under the bar), lift, and press it again. The path is drawn on screen as you go and the clip is saved with the exercise. A clip you filmed earlier, or picked from your library, works too: **Form clips → open the clip → 🎯 Track bar path**, scrub to a frame where the plate is clear, tap its edges and press **Track**. **Results:** the path over the first frame (slow parts red, fast parts green, a numbered dot at the top of each rep), the **average speed**, the **best rep**, the **velocity loss** (how much slower the last rep was than the fastest) and the range of motion, then a row per rep with **up speed, peak speed, time up and front-to-back drift**, and a plain line on what the set looked like. **Share picture** makes a card of it. The numbers are saved with the clip and shown under it in the player (**View**, **Track again**). It all happens on the phone: a small tracker written for this app follows the plate frame by frame, so nothing is uploaded and no model has to be downloaded; it works offline. **Tips for good numbers:** film from the side at the height of the plate, keep the phone steady (lean it on something), use even light, and film every set from the same spot so sets can be compared. Phone cameras blur fast bars a little, so compare your own sets filmed the same way rather than other people's numbers. The tracker can lose the plate if something covers it, if it swings a long way out of the picture or if the picture is very dark; it says so and the numbers are marked as rough. A clip recorded inside the app is saved as a WebM or MP4 file, whichever the phone's browser makes.
- **Warm-up generator:** builds warm-up sets for your first lift.
- **Screen stays awake** during a workout, on phones that allow it.
- **Resume:** if you leave the app mid-workout, it picks up where you stopped.

### Say a set (rebuilt in 2.37.0)

The **🎤 Say a set** button on the workout screen fills in a set from your voice. The first version often missed, so it was rebuilt.

- **It understands how people talk in a gym:** "bench 185 for 8", "one eighty five for eight", "two plates for five", "8 reps at 135", "225 x 5", "pull ups 12", "curl forty five pounds ten reps". Phones often write "for" as "4", so "185 4 8" is read as 185 for 8.
- **It never fills a set blind.** A small panel shows what it heard, with the exercise, weight and reps ready to fix and a **Log set** button. Pick a different exercise or change a number, then log.
- **If the phone can't listen** (no internet, microphone blocked, or the iPhone Home Screen app, which does not allow speech input) it says why and lets you type the set in the same panel.
- **Settings → Sound, Voice & Feel → Say a set:** **Ask first** (default), **Log right away** (logs it and shows **Undo**), or **Off** (hides the button).
- **Limits:** most phones send your voice to the phone maker for recognition, so it needs internet and can fail in a basement gym. That is a phone limit, not something the app can fix while staying offline.

### In the gym (new in 2.8.0)

Each of these can be switched off in **Settings → Workout Screen**.

- **Suggested weight.** Under an exercise that has a rep range (like 8-12) and a last time, a small card shows what you did and what to try today, with a **Fill in** button (and an Undo). The rule is the usual one: hit the top of the range on every working set and it suggests a heavier weight; miss the bottom of the range on a set and it keeps the weight; otherwise it asks for one more rep. "Heavier" means the next weight you can really load. A barbell uses the plates from your gym profile, and dumbbells use that gym's dumbbell range, so at the heaviest dumbbell it says to add reps instead. It stays quiet when there is nothing to compare (first time, AMRAP, pyramids, timed sets). **Pre-fill (2.79.0):** the first time you open a day each week, every set is filled in with that suggestion, and a **Fill in suggested weights** button at the top of the workout does the whole day in one tap (with Undo). Settings → Workout screen → **Pre-fill the whole workout** turns the automatic part off.
- **Machine taken? (2.81.0).** Someone is on the lat pulldown? Tap the small **🔁 Taken?** next to the rest time at the top of the exercise (it shows on machines, cables, barbells and the Smith machine). It swaps in the closest match from Similar exercises, one that is not already in the day and, when there is one, on different equipment, in the same spot with the same sets and reps. The card is refilled from the new exercise's own history, and the toast has **Undo**. **🔁** next to it tries the next closest, and **↩ (the original)** goes back. It is a loan for one day: the next day you open the app the original is back by itself, unless you already ticked a set on the swap. The normal swap button stays permanent. Settings → Workout screen → **Machine taken? button** turns it off.
- **Fill in the next set.** Check off a set and the next empty set gets the same weight and reps. Warm-up sets are skipped.
- **One-tap log (new in 2.91.0).** Tap ✓ on a set whose boxes are still empty and it is logged with the grey numbers in the boxes, which are what you did on that set last time (a set past last time's count uses last time's last set). A box you already typed in keeps your number. Warm-up sets only copy a warm-up from last time, and cardio rows are left alone. With no last time, ✓ works as before. **One-tap log** turns it off.
- **Quick +/− buttons (new in 2.91.0).** While you type in a weight or reps box, a slim row under that set has **−5 / +5** (your weight step from Settings) and **−1 / +1** reps. They start from the number in the box, or the grey one, and the keyboard stays open. **Quick +/− buttons** turns them off.
- **Timer starts on your first set.** The workout timer shows **Ready** until you check off a set, so opening a day and getting a coffee doesn't count. Tap the pill to start it early.
- **Look over before saving.** **Finish Workout** shows a short summary first: time, sets, volume compared with the last time you did that day, any new records, and a note if some sets aren't checked off. **Keep going** or **Save workout**. This screen is also the "are you sure?" step: Finish Workout never saves straight away, and **Save workout** ignores taps for the first moment so an accidental double-tap can't save it. Turn the look-over off and Finish Workout asks a plain **Finish workout?** question instead.
- **Favorites and Recent.** In the exercise picker, tap the ☆ next to any exercise to pin it. **★ Favorites** and **Recent** sit at the top of the picker, and the ☆ is also on the exercise's page.
- **Set row options.** Choose what shows on every set: **Last time**, the **warm-up / drop tag**, and **Est. 1RM**. Weight, reps and the check button always show.
- **Left-hand mode** moves the check button and the **+ Set / − Set** buttons to the left side.

### Gyms and equipment (new in 2.8.0)

**Settings → Gyms & Equipment.** Add a profile for each place you train: your home garage, a commercial gym, a hotel gym or bodyweight only. Each one has its own **bar weight, plates and dumbbell range** (smallest, heaviest and step), and a list of **equipment it has** (barbell, EZ-bar, dumbbells, machines, cables, Smith machine, kettlebells, bands, bodyweight and, since 2.97.0, **bench, pull-up bar, suspension trainer (TRX), stability ball, medicine ball, foam roller and sled**). An exercise that needs a bench (bench, incline and decline work, unless it is a machine) or a pull-up bar (pull-ups, chin-ups, hanging work) is left out when the gym has none, even if it has the dumbbells. openGym exercises use openGym's own equipment field rather than a guess from the name.

- The **exercise picker** and the **swap ideas** leave out what the active gym can't do. The picker says what it left out and has **Show all**. Your own exercises are never hidden.
- If a workout has an exercise the active gym can't do, its card says so with **Find a swap**.
- Once you have two gyms, a small **📍 gym chip** at the top of the workout switches between them.
- The plate calculator and the suggested weights follow the active gym. Until you edit anything there is one implicit gym ("My gym") and nothing is hidden.

### Build me a workout (new in 2.19.0, much bigger in 2.21.0)

Home → **Build a Workout** (in the **Start training** row), or **Build a workout** in the side menu. Pick what to train, how long you have and a goal, and it builds a session for you. No account and no internet needed.

- **A different mix every time (2.21.0).** It used to hand out much the same lifts each time. Now every build is a weighted draw from the best choices for each muscle, and it steers away from what it gave you in the last few builds, from exercises you swapped away, and from lifts in your last three saved workouts. Build Push eight times and you get eight different sessions, with no big lift missing and no odd picks.
- **Variety:** **Favourites** leans on lifts you already do and the classics. **Balanced** is a bit of both. **Mix it up** (the default) goes for fresh picks. Hit **Shuffle** for another version.
- **Lock, swap, remove, add (2.21.0).** After it builds, each exercise has a **🔒** (keep it when you Shuffle: **Shuffle the rest**), a **↻** (swap just that one for another exercise for the same muscle) and a **✕** (remove it). **＋ Add an exercise** adds one more for the muscle that has the fewest. The time updates as you change it.
- **What to train:** **Pick for me**, Push, Pull, Legs, Upper body, Lower body, Full body, Chest & back, Shoulders & arms, Arms, Glutes or Core, or tap any muscles yourself (13 to choose from). **Pick for me** looks at your recovery map and this week's sets and chooses the freshest group (Push, Pull or Legs), leaves out a muscle that is still recovering, and tells you why. With no history yet it starts you on Full body.
- **How long:** 15, 20, 30, 45, 60, 75 or 90 minutes. It counts sets and rest times and lands within about 10% of the time you asked for. Short on time, it leaves out the smallest muscles and says so.
- **Goal:** **Build muscle** (big lifts 6-10 reps, isolation 10-15), **Get stronger** (big lifts 3-6 reps with longer rests) or **Tone & endurance** (12-15 and 15-20 reps with shorter rests).
- **More options (2.21.0):** **Equipment**: your gym (default), Dumbbells, Machines & cables, Barbell or Bodyweight, always inside what your active gym has. **Number of exercises**: Auto, or 3, 4, 5, 6 or 8 (if that many will not fit the time, it says how long they take). **Style**: Straight sets, or **Supersets (saves time)**, which pairs opposite muscles (chest with back, biceps with triceps) and fits more into the same time. **Extras**: a **Core finisher** adds one abs exercise at the end.
- **What it picks from:** the exercise library, using each exercise's muscle. It only offers what the **active gym** can do, starts each muscle with a big lift, never picks the same movement twice if there is another choice, favours well-known lifts, and leaves out jumps, carries, stretches and cardio. The first lift of a big muscle gets 4 sets (3 when time is tight).
- **Start workout** opens it as a normal **Freestyle** workout (supersets stay linked), so you can still swap, add, delete, reorder, **Share day** or save it as a routine. If your last Freestyle workout still has exercises it asks before replacing them. The app remembers your last choices. The **Build** and **Shuffle** buttons stay in view at the bottom while you scroll the list.

### Work check-in (new in 2.19.0)

Landscaping, building, moving house: a hard day at work uses the same back, grip and legs you lift with. Home has a one-row **Work today** card with three buttons: **Light or off**, **Normal** and **Heavy**. Tap one at the end of the day (tap it again to clear it, or tap **Yesterday?** to fill in yesterday). It is saved per day and is part of your backup.

- **Only Heavy changes anything.** A heavy day counts in the **Recovery map** as extra hard sets for lower back, forearms and grip, legs, shoulders, traps and back, so the Muscles tab, the "still recovering" line on Up next and **Pick for me** all know your back is tired. Chest and arms are not affected. Light and Normal days are just a record.
- **Suggested weight stays put.** On a heavy day, lifts for those muscles keep their weight instead of suggesting more ("Heavy work day, so keep this weight and add a rep or two"). Chest and arm lifts still go up.
- **Build me a workout goes easy.** It leaves out deadlifts, bent-over rows, shrugs and carries, prefers machines and cables, and builds one exercise fewer.
- **A heavy day reshuffles the week (new in 2.44.0).** If you mark Heavy and the workout up next is hard on those same muscles (Legs, or a back day), the Work card offers a lighter day from the same program to do today instead: *"Heavy work today, and Legs is hard on the same muscles. Chest & Arms is easier on them."* **Do Chest & Arms today** moves it up; **Keep Legs** hides the offer for today. Nothing else changes: no day is marked done, the days keep their order, Legs stays up next once you have done the swapped-in day, and **Back to Legs** puts it back with one tap. How hard a day is on you comes from the same weights as the recovery map (lower back and forearms 4, legs 3, shoulders, traps and back 2, everything else 0), averaged over the day's hard sets. A day is only offered a swap at 1.5 or more, and the day offered has to score at least 1 lower. Not offered for Freestyle, after you have already trained today, in the "Yesterday?" view, or when **Go easier after heavy work days** is off.
- **Switch:** **Settings → Workout Screen → Go easier after heavy work days** (on by default). Turn it off and the check-in only feeds the recovery map. Hide the card with **Settings → Home screen**.

### Pre-workout protocol (new in 2.45.0)

Know when your food has settled and your supplements have kicked in. On a training day Home shows a small **🍌 Pre-workout protocol** row under today's workout (also **Workout → ⋯ More → Pre-workout protocol**). Tap it, then **Start** before you leave. **Don't want it on Home?** Settings → Appearance → Home screen → **Pre-workout protocol** → **Hidden** (new in 2.72.0). The row is gone for good, even while a protocol is running, and the one under Workout → ⋯ More still works.

- **The steps** are two by default: **Eggs + bananas** (60 minutes to settle) and **Creatine + caffeine** (45 minutes to kick in). Tap **Taken** when you have had one and its countdown starts; **earlier…** is for something you took 5 to 45 minutes ago, **undo** for a mis-tap. When a countdown ends you get a chime, a buzz, a spoken line and a message ("Creatine and caffeine are kicking in. Head in and warm up."), plus a notification if the app is in the background and notifications are allowed.
- **Edit** changes the names, icons and minutes (1 to 240) and adds **Pre-workout drink**, **Water**, **Quick carbs**, **Coffee** or **Your own** (up to 8 steps). **Back to the usual** restores the two defaults.
- **Lift at (optional):** set the time you want to be under the bar and each step shows **Take at** (your lift time minus its wait), with a reminder when that time comes.
- The summary at the top says **Ready at 5:42 PM** once every step is taken. While it runs, Home shows the next countdown; when everything has had its time it says **Ready to lift**. A run is dropped after 4 hours.
- **Countdowns follow the clock**, so they are right whenever you open the app, even if the phone slept. A web app cannot ring while it is closed or the phone is asleep, so **Phone alerts** saves a small calendar file (`.ics`) whose alarms do: one at the time each taken step is ready, and take-it reminders plus the lift time if you set one.
- Saved in settings (the steps and the run), so it is in backups. **Stop** clears a run.

### Simpler screens (new in 2.52.0)

Less to read at a glance. One switch, **Settings → Simpler screens** (on by default), controls all three. Nothing is removed or saved differently: it only changes what is shown, and everything folded opens with one tap.

- **Home shows one reminder at a time.** When more than one is waiting (the backup reminder, the easy week card, the report card or monthly recap), only the most important shows, with a small **+ 2 more reminders** line under it. Tap the line to see the rest, and tap it again to tuck them away. When you dismiss one, the next one comes up. Start Workout moves up the page.
- **A finished exercise folds into one line** on the workout screen: its name, how many sets and your best set (for example "3 sets · top 195 lb × 8"). It folds about two seconds after the last set, so you can still add a set or fix a number. Tap the line to open it again. An exercise you opened keeps a slim bar on top ("✓ Exercise done · **Minimize ▴**"): tap it to fold the exercise up again, as many times as you like (new in 2.55.0). Until you minimize it, an opened exercise stays open. **A finished superset or giant set folds as one block (new in 2.56.0):** once every exercise in it is done (all its rounds ticked), the whole group becomes a single line with the names and the rounds, for example "Weighted Chin-Ups + Incline Bench Press · Superset · 5 rounds". It waits the same two seconds, and with only some of the exercises done nothing folds. Tap the line to open the whole group, then use the same **Minimize ▴** bar ("✓ Superset done") to fold it again. Timed (tabata) exercises never fold. Exercises and groups that were already finished fold straight away when you come back to the workout.
- **The day list opens only this week.** The other weeks of a multi-week program are one line each with the number of days ("Weeks 5–8 · Build · 6 days"). Tap a week to open it, and tap this week to fold it.

### Guided mode (sets added in 2.36.0, each-side note in 2.38.0, supersets in 2.51.0)

Tap **Guided mode** on the workout screen for one exercise at a time with big steppers: weight and reps, one big **Log set** button, and **Prev**, **Swap** and **Skip** at the bottom. Chips show every set (✓ with what you lifted, the current one highlighted). It writes into the normal workout screen, so nothing is lost if you switch back. Timed and other special exercises open in the normal view.

- **+ Set and − Set** sit under the chips. **+ Set** adds a set to this exercise. **− Set** takes off the last set you have not logged yet; it will not remove a set you already logged (uncheck it in the normal view first), and an exercise always keeps at least one set. A set removed from the middle moves later logged sets up, so nothing is lost.
- **Extra sets** are the ones you add on top of the program's own. They show with a dashed chip and a **+** (like **S4+**), and the line under the name says "extra set".
- **Skipping an extra set deletes it.** On an extra set the bottom button says **✕ Skip set** and just removes that set, then moves on when the exercise has nothing left to log. On one of the program's own sets, **Skip ▶** skips the exercise as before, and any unlogged extra sets on it go too, so they do not sit there unchecked when you finish.
- **All done screen:** after the last set you can finish the workout or add **one more set** of the last exercise.
- Your **machine setup note** for the exercise shows under its name (see below).
- **Supersets, tri-sets, giant sets and circuits (new in 2.51.0).** Exercises linked with **Superset with next** (the A1 / A2 / A3 groups on the workout screen) now come up as **one screen**. Each exercise in the group has its own card with its own **Weight** and **Reps** (type them or use + and −), a 🔄 button to swap just that one, and its target and last time. One big **✔ Log round 1** button logs set 1 of every exercise in order, through the same buttons as the normal screen, so the rest timer, PRs and history work the same. The rest timer comes up after the last exercise of the round, and the Log button moves up above it so the timer never covers it. Then it moves on to round 2, starting from the weight and reps you just used.
  - The chips show **R1, R2, R3** (a round is done when every exercise has that set). **＋ Round** and **− Round** add or remove one set on every exercise in the group. An extra round shows with a dashed **R6+** chip, and **✕ Skip round** deletes it. **Prev** and **Skip** move a whole group at a time, and the top line says "Exercises 3–4 of 16".
  - If the exercises in a group have different numbers of sets, the later rounds only show the exercises that still have a set; the others say "all 3 sets done". A timed exercise in a group is listed with "timed or tracked differently" and is logged in the normal view, while the rest of the group still logs here.
  - Exercises that are not linked keep the same single screen as before.
  - Guided mode is now readable in the light look too (the title, numbers and buttons were white on white).

### Machine setup notes (new in 2.36.0)

A short note per exercise **and per gym**, like "Seat 4, pin 7, back pad 3", so you do not have to guess next time. Machines, cables, benches and similar exercises show a **⚙ + Setup** button on their card in the workout. Tap it to type a note, or tap **Seat**, **Back pad**, **Leg pad**, **Pin**, **Handle**, **Grip**, **Incline** or **Stance** to start one. Once an exercise has a note, the note shows in its place on the card (and in guided mode) and tapping it changes or clears it. If you use more than one gym, each gym keeps its own notes, and the editor shows your note from your other gyms with a **Use** button. Want the button on every exercise? Settings → **Machine setup notes** → **Every exercise**. Notes are part of your backup.

### Guided mobility (new in 2.36.0)

Hands-free timed flows. Open them from **Programs → Guided mobility (hands-free)**, from the **Guided mobility** button on the finish screen, or from the Home card on a heavy work day.

- **Six routines:** **Back relief** (6 min), **Hips and legs**, **Shoulders and upper back**, **Hands and grip** (forearms and wrists, for tool and hose work), **After-work reset** (a full-body unwind that ends with box breathing) and **Pre-lift warm-up** (dynamic).
- **How it runs:** pick one and put the phone down. A short **Get ready** countdown comes before each move, then the hold. Moves with two sides run **Left side**, a quick **Switch sides**, then **Right side**. Big countdown ring, a one-line cue for the move, **Up next**, and beeps for the last three seconds. The screen stays awake. **Pause**, **◀◀** (restart the move, or go to the previous one), **▶▶** (skip) and **+10 s** are always there. Leaving the app pauses it, and the **✕** asks before ending.
- **Suggested for you:** the first one on the list. A heavy work day (from the Home check-in) picks back relief, a flagged injury picks the matching routine, and otherwise it goes by what you trained most recently and is still recovering.
- **It counts as recovery:** a routine you finish (or get at least 60% of the way through) is saved. For the areas it covers, the **recovery map** shows about 15% less waiting, as long as you did it after the last hard work there (a heavy work day counts as ending about 5 pm, so a stretch at lunch does not count yet). The Pre-lift warm-up is saved but does not change recovery.
- **Home on a heavy work day** shows a card offering back relief until you have done one that day.

### Rest timer

- Starts by itself when you check off a set (you can turn this off in Settings).
- In a superset it waits until the last exercise of the round. It does not start after your final set, and it uses a short rest after warm-up sets.
- **Smart rest times:** heavy lifts get longer rests and small lifts shorter. You can set your own time for any exercise.
- Sound, vibration and optional voice tell you when rest is over.

### Workout timer (top of the screen)

A timer starts when you open a workout. **Tap it** for the controls:

| Option | What it does |
|---|---|
| **Pause / Resume** | For a long break or a phone call. Paused time is not counted. |
| **Stop** | Freezes the time. **Finish Workout** then saves that frozen time, even if you finish later. **Start again** continues from where it stopped. |
| **Fix the time** | Type how long it really took, like `75` or `1:15`. |
| **Start over** | Back to 0:00. |

The little pill shows its state: green dot is running, orange bars is paused, grey square is stopped. Past an hour it reads `1:12:06`. It keeps the right time even if you close the app, and it is separate from the rest timer.

Forgot it? If you tap **Finish Workout** with the timer running and you haven't logged a set for 30 minutes or more, the app asks whether to save the time **up to your last set** instead.

### Tabata timer

An interval timer for HIIT. Open it from the side menu (**Tabata Timer**) or from a Tabata exercise in a program (**Launch Tabata Timer**).

- A ring drains over each part: **Get ready** (amber), **Work** (your accent colour) and **Rest** (blue). Round bars show how many rounds are done, and it tells you what is **next** and how much time is **left**.
- **Pause / Resume**, **start over** (left button) and **skip** to the next part (right button). When all rounds are done, **Go again** runs it once more.
- The sliders button at the top changes the timing: **work, rest, rounds and get-ready time**, or a preset (Classic 20/10 ×8, 30/15, 40/20, 45/15, 30/30). Rest can be 0.
- Opened from the side menu, it remembers your last timing. A program's own Tabata exercise uses the program's numbers, and changes there apply to that run only.
- It beeps at 3, 2, 1 and at each change (following your Sound and Vibrate settings) and keeps the screen on, on phones that allow it. It times itself from the clock, so if your phone sleeps for a bit, it catches up to the right place when you return.
- The layout leaves room for the notch and home bar. That spacing is done the standard way but has not been tried on a real iPhone.

### Plate calculator

Shows which plates to load on each side, including gym plates. Open it from **☰ → Gym tools → Plate Calculator**.

### 1-rep-max (1RM) calculator

Home → **1RM Calculator**. Type a hard set (for example 225 × 5) and it estimates your one-rep max (262.5). Below is a chart from **100% down to 50%**: the weight at each percent and about how many reps that is.

- **Round to the plates I have** (on by default) rounds every weight to what your bar and plates can really load, using the plates from Settings.
- **Tap any row** to open the plate calculator at that weight.
- **Or start from one of my records…** fills in a lift you already have a record for.
- It uses the same Epley formula as your records, so the numbers match everywhere. It also shows Brzycki and Lombardi for comparison, and warns that estimates get less accurate above about 12 reps.
- It remembers your last numbers and follows your kg / lb setting.

### Your own exercises

Missing a lift? Add it from the **Create your own exercise** button in the exercise picker (searching for something that doesn't exist offers it with that name), from the **+ Create your own** button in the Exercise Library (next to the count), or from **My Exercises** on Home.

- **Pick the main muscle** (14 choices). It counts toward your weekly muscle volume and lights up on the muscle map like any built-in exercise. For shoulders, back, abs and forearms it also asks **Which part?** (front, side or rear delts; lats or mid-back; abs, obliques or core stability; forearms, reverse-curl forearms or grip), because that decides which exercises are called similar. A name like "Lateral Raise" starts on the right part for you.
- **Choose similar exercises (optional):** tap **＋ Choose similar exercises** and tick up to 6 lifts that train the same muscle. The list starts with the closest ones for your muscle, and the search box finds any exercise. Your picks come first in this exercise's Similar exercises list (marked "Your pick"), and your exercise is added to theirs too. Whatever you don't pick, the list fills up with other exercises for the same muscle. You can change the picks later with **Edit**.
- **Pick how you log it:** weight × reps, dumbbells, bodyweight ± weight, cardio with distance, or timed.
- Your exercise works everywhere: workouts, programs, charts, records, history and swaps.
- You can't give it a name the list already has, including an exercise's other names (a custom "Barbell Bench Press" is refused because that is Bench Press).
- **Home → My Exercises** lists them. The name is locked after you create it so your history keeps matching. Deleting asks first.
- They are saved in your settings, so backups include them.
- **One-time reset (2.16.0):** the first time 2.16.0 opens on a phone, the exercises added with Create your own exercise are cleared, because the list now has many more built-in ones. You see a short notice when it happens. Your logged workouts, records and programs keep their exercise names. A hidden copy of what was cleared stays in the settings (and in backups). It happens once; anything you add afterwards stays.

---

## Progress and records

The **Progress** screen has six tabs, and every card lives under the tab where you would look for it:

| Tab | What is in it |
|---|---|
| **Overview** | Streak, this week and workouts; weekly goal and streak; deload check; plateau check; your latest records; lifetime totals |
| **Muscles** | Weekly sets per muscle and the recovery map; balance check; physique map |
| **Strength** | Big 3 strength level and the 1,000 lb club; closest to leveling up; strength levels for every exercise; weak points; lift ranks; lift goals; PR attempt planner |
| **History** | Monthly recap; weekly and monthly report cards; year in review; training year calendar; PR timeline |
| **Rewards** | Today card (coins, daily chest, what you are closest to); level and XP; season; weekly quests; challenge; daily check-in; badges; rewards shop; my real rewards |
| **Social** | Boss fight; family board; buddies; wall of fame; family challenge |

Rows that open and close have an icon and a one-line description, so you can see what is inside before you tap.

### Levels, goals and things to chase

- **Level and XP:** every workout, set, personal record, goal week, badge and finished quest earns XP. Your level, title (Rookie, Regular, Grinder, Iron Hand, Veteran, Beast, Legend, Immortal) and a **profile frame** you unlock as you level up show on Home and in Progress. Tap the Home card to open it. **Share my level** sends a picture.
- **Weekly goal ring:** pick 1 to 7 training days a week. The ring on Home fills as you train and turns gold when you hit it. Progress shows your last 12 weeks.
- **Goal streak with freezes:** hit your goal week after week to grow the 🔥 streak. You earn a ❄️ freeze each month (keep up to 2) and one is used automatically if you miss a week.
- **Weekly quests:** three each week, made from your own history (train your days, beat last week's volume, set a PR, hit a muscle group...). Each is worth 100 XP and they refresh on Monday.
- **Lift ranks:** bench, squat, deadlift and overhead press ranked from Untrained up to Elite, using your estimated 1RM against your body weight (from your body log, or enter it). Since 2.53.0 they use the same StrengthLevel numbers as the **Strength level** card, so a lift can no longer be "Advanced" in one place and "Intermediate" in another, and the **Male / Female** switch sets both. Shows how much more to the next rank.
- **Year in review:** your totals, favorite lift, biggest jump, busiest month and day, with a **Share** picture.
- **Family board:** see **Family board** below. It scores everyone against their own goal, so it is fair between people who lift very different weights.
- **Celebrations and sharing:** after a workout you can get a level-up, rank-up, goal-hit or streak screen with confetti, each with a **Share** button that makes a picture.
- **Milestone and secret badges:** 22 bodyweight and total milestones (like 1.5x bodyweight bench) and 9 secret badges that stay hidden until you find them.

### Overview

- **Streak, this week and total workouts** at a glance.
- **Deload check (new in 2.35.0):** counts your hard weeks in a row and the last 8 weeks of hard sets as small bars. It says **Good time for a lighter week** when you have 6 or more weeks in a row, or 4 or more together with a sign of fatigue (lifts that stopped going up, weekly sets jumping 15% or more, or a main lift slipping 5% below your recent best), or 3 together with two signs. Each reason is listed. **Start a deload week** turns on a 7-day deload: the **Last time** hint on each exercise suggests about 10% less weight and one set fewer (the weights round to your plate increment, and **Fill in** only fills the shorter number of sets), and built workouts have a set fewer. Home shows an **Easy week** card with the days left and **End easy week**. A week that is already much lighter than your recent weeks breaks the streak, so the check does not nag after you have already backed off. It is the same switch as the older Home easy-week card, so starting or ending it in either place does the same thing.
- **Plateau check:** lifts that haven't beaten their best in the last few weeks (you choose how many: 2, 3, 4, 6 or 8; it starts at 4), each with a tip (below).
- **Recent PRs:** your 5 latest records, with **Show all** for the rest.
- **Lifetime totals:** total volume, total sets, and the month you started.
- **What you've moved (new in 2.42.0):** under the lifetime totals, your lifetime volume as things you haul for work: "About 1.2 fully loaded semis", then up to three smaller comparisons (mini excavators, pickup trucks, pallets of sod, yards of mulch, bags of concrete and topsoil). The weights are typical round numbers (a bag of topsoil is 40 lb, a yard of mulch about 700 lb, a pallet of sod about 2,000 lb, a pickup about 5,000 lb, a mini excavator about 8,000 lb, a legal semi load 80,000 lb), and kg is converted to pounds first. **Share this** makes a picture for the group chat.

### History

- **Monthly recap:** a card summarising your month (workouts, volume, top muscles, PRs) that you can share as an image.
- **Monthly Wrapped (new in 2.91.0):** your month as a full-screen story, one thing per slide: workouts and days (compared with the month before), weeks on your weekly goal, what you moved (as things you haul), new records and your biggest jump, your go-to lift and most worked muscle, your top three lifts and most worked muscle, your training style (early bird to night owl, from when your workouts start, and your favourite day), and your group's days together with who won weeks. Since 3.33.0 every slide has one plain look: the page colour, white words and the numbers in your accent colour, no emoji. Slides with nothing to show are left out. Tap the right side to go on, the left side to go back, hold to pause. The last slide sums it up with **Share picture** (a story-size image) and **Done**. In the first 10 days of a month the Home banner says **Your October Wrapped is ready** with **Play**; **▶ Play Wrapped** on the monthly recap card plays any month.
- **Yearly Wrapped (new in 3.33.0):** your year as the same story: workouts and days (compared with the year before), a month-by-month chart with your best month, weeks on goal and your longest run of weeks in a row, what you moved, records and your biggest gains of the year (estimated 1RM against before the year), your top five lifts and most worked muscles, your training style, and a summary with **Share picture**. **▶ Play 2026 Wrapped** is in Progress → History → Year in review (for whichever year it shows). In December the Home banner offers this year's (so far), in the first half of January last year's, once a year; the month's banner comes after it.
- **Weekly and monthly report cards, year in review and PR timeline.**
- **Training year calendar (bigger in 2.35.0):** opens as a **month calendar** with large day squares: green for trained days (darker means more volume, ×2 when you trained twice), a ring on today, and arrows to go back and forward. Above it, tiles show your **active days**, **longest run** and **best month**. Switch to **Year** for the full 53 weeks with month and weekday labels; the squares are 20 px, so they are easy to tap, and the strip scrolls sideways and starts on the latest weeks. Tap any day to see what you did, and tap the note (or the day if you did one workout) to open that workout. If you trained twice that day a short list lets you pick one.

### Rewards and Social

- **2.90.0: coins are now dumbbells, and there are loot chests.** Everyone started again at 0 dumbbells when they updated (what you already bought stays yours), and every old source pays half of what it used to: about 1 dumbbell per 20 XP, 5 per record, 12 per weekly quest, 10 per goal week, 50 per challenge, half the daily chest. The big prizes are now **loot chests** (Progress → Rewards → **Loot chests**), earned and opened by hand:
  - **Common:** each week you hit your goal. **Rare:** every 10 new records, a goal streak of 4 or 8 weeks, or the group training 4 days a head in a week. **Epic:** beating the weekly boss, a goal streak of 12 or 26 weeks, or everybody in the group hitting their goal. **Legendary:** a 52 week goal streak, or the group beating 3 bosses in a row.
  - A chest holds dumbbells (common 20 to 40, rare 60 to 100, epic 150 to 250, legendary 500), a streak shield, or a shop item you do not own yet (bigger chests hold pricier items; a legendary chest holds one of the 4 legendary items: the Comet weapon, the Prismatic frame, and the titles Legend of Iron and Unbreakable). The prize is fixed by the chest, so it cannot be re-rolled. Items won from a chest never count as spent. Only things that happened after the switch count.
  - **The shop is bigger:** 7 **boss battle weapons** (🔨 🪓 🗡️ 🔱 ⚡ 🔥 ☄️, shown on every hit in the battle), and high-end frames, banners, titles and colors up to 2,500 dumbbells.
  - **Group rewards** (Progress → Social → Group → **Group rewards**): everybody hits their goal (epic), group grind of 4 days a head (rare), 3 bosses in a row (legendary). Everybody who trained that week gets the chest on their own phone.
- **2.90.0: the weekly goal is 5 days.** Everyone moved to 5 days from the week they updated; past weeks keep the goal they had, so no streak breaks. Change it any time in **Settings → Weekly Goal** or in Progress (both now move together, and both remember the goal per week).
- **Rewards:** a **Today** card (your coins, the **daily chest**, what you are closest to, how coins are earned), your level and XP, the season, weekly quests, challenges, the daily check-in, badges, the **rewards shop** (colors, frames, confetti, titles and Home card banners) and **My real rewards** (prizes you set yourself and save coins for).
- **Streak shields (2.83.0):** in Rewards → Daily check-in. Buy up to 3 shields for 150 coins each. A shield keeps your days-in-a-row streak alive on a day you miss: it is used on its own after a missed day when the streak it saves was 3 days or more, or by hand with **Protect today** on a sick day (it comes back if you show up anyway). It never adds a day, so the milestone badges still need real days.
- **Social:** the group board (called the family board before 2.90.0), buddies, the wall of fame and the group challenge. See **Group board** below.

### Muscles

- **Weekly sets per muscle:** how many hard sets each muscle got (warm-ups left out). Switch between **This week**, **Last week** and **4-wk avg**. A line under the buttons shows the exact dates each one covers. **½ Helpers** counts assisting muscles as half a set.
- **Targets:** each muscle has a target range, the grey zone on its bar. The bar is green inside the range, orange below it and red above it, and the map colours match. Starting ranges come from common training-volume guidelines (for example chest 8–20 sets a week). Tap any muscle to set your own, or **Default** to reset it.
- **Recovery map:** tap **Recovery** at the top of the card. The map turns red (just trained), amber (recovering) or green (ready), and the list shows how long each muscle still needs. It is an estimate based on how many hard sets each muscle got and how long ago, giving bigger muscles and harder sessions more time (about 1 to 3.5 days). Heavy work days from the Home check-in count too (see Work check-in).
- **Muscle map:** a detailed front and back body with 40+ muscles. Tap one to see its sets, or how recovered it is.
- **Balance check:** compares your last 4 weeks: push vs pull, quads vs hamstrings + glutes, and upper vs lower body. If one side is far ahead it says so, with a simple fix (for example "add rows or pulldowns"). It needs about 12 sets of data first. A mismatch isn't automatically bad; it is worth knowing about.

### Strength

- **PR attempt planner (new in 2.36.0):** pick a lift (your best estimated 1RM is shown), a **target for one rep** (it starts a little above your best, in steps of your plate increment, with a plain note on how realistic it is: under 3% above your best is very doable, up to 6% is a real stretch, more is ambitious) and a **test day** (1 to 4 weeks out, or any date). It builds:
  - **The week before:** a **last heavy day** (3 sets of 3 at about 85%, 6 days out), a **light day** (3 sets of 2 or 3 at about 65%, 3 days out) and a **rest day** the day before, with a button for easy mobility. If the date is closer, the heavy day moves in or drops out.
  - **Attempt day:** a warm-up ladder you can tick off (empty bar, then about 40, 55, 70, 80 and 90% of the target), then **Attempt 1 · opener** (about 93%), **Attempt 2** (97%) and **Attempt 3 · goal** (the target). Every step is a weight your gym can actually load, with the **plates per side** and a rest time. For lifts that are not barbell lifts the steps round to your increment. A note says to take attempt 2 only if the opener moved fast and attempt 3 only if attempt 2 was smooth.
  - **Rest timers on the ladder (new in 2.45.0):** ticking a step starts the rest timer for the rest shown on it (a range uses its middle, so 3 to 5 minutes is 4:00). A countdown line stays pinned at the top of the plan while it runs, with **Skip**. The switch **Start the rest timer when I tick a step** (in the Hype track block) turns this off.
  - **Hype track (new in 2.45.0):** the **Hype track** block under the ladder lets you **choose a song from your phone** (any audio file up to 60 MB, such as one from Samsung Music or your downloads). Tick **Attempt 2** and the rest before **Attempt 3** starts; the moment it reaches zero the song plays, from the **Start at** second you set (skip an intro straight to the drop) at the **Volume** you set. A **Stop** button stays on screen while it plays; ticking **Attempt 3** fades it out. Skipping or dismissing the rest early cancels it, and so does starting any other rest timer. **▶ Test** plays 10 seconds. **Change** and **Remove** are there too. If the phone refuses to start sound by itself, a **Play the hype track** button appears. The song is copied into the app on this phone only (not uploaded, not in backups; **Reset everything** removes it, and after a restore you choose it again). Your phone volume still decides how loud it is.
  - It warns you if your recent weeks look heavy (the deload check) and suggests a lighter week first.
  - **Home** shows a reminder in the last 7 days. Log your heaviest single as a normal set; when your best estimate reaches the target the plan shows **Hit it**, and **I hit it** / **Not this time** close it and keep it as your last plan.
- **Closest to leveling up (new in 2.35.0):** the five exercises nearest their next level, with a bar, how far to go ("12 lb to go · 188 lb now, 200 lb needed") and an "est." tag where the level is scaled from another lift. Tap one for the **goal planner**: pick the level you want (Intermediate, Advanced or Elite), and it shows the gap and a simple plan, with how many weeks it should take at a steady pace and the targets along the way. For weight lifts you can tap **Set as a lift goal** to track it with your other lift goals.
- **Weak points (new in 2.35.0, rebuilt muscle by muscle in 2.57.0):** 16 muscles instead of six lumped groups: chest; front, side and rear delts; lats, upper back, traps, lower back; **biceps, triceps and forearms on their own**; abs and core; quads, hamstrings, glutes and calves. Each muscle is scored from **every** graded exercise that trains it, not just the best three: an exercise counts in full for the muscle it mainly trains and only a little for the muscles that help (the bench press barely counts for triceps), estimated standards count a bit less, and lifts you have not done for a few months count less. **One amazing lift cannot make a muscle look strong:** each lift is held to within a level of that muscle's typical level, and a muscle with only one or two exercises is pulled toward your overall level. A muscle with no exercise of its own is shown as not graded instead of being guessed from compound lifts. The card shows the weakest muscle first with a **Find a day for …** button and exercises to add, then every muscle with its level bar (the top six, the rest behind **Show the other N muscles**, a button that moves down to the end of the list when you open it and turns into **Show fewer muscles**). Tap a muscle to see which exercises it was scored from. A muscle is only called "behind" when at least two exercises back it up; with one it says to log another to be sure. If every muscle is close to your average it says there is no weak link. The All-Rounder and No Weak Link badges still use the six broad groups.
- **Level-ups and badges (new in 2.35.0):** after you finish a workout, any exercise that reached a new strength level is shown in the summary. There are also level badges: Intermediate, Advanced and Elite counts, **All-Rounder** (all six groups at Novice or better) and **No Weak Link**. The first time you open the app after updating, your current levels are saved as the starting point, so you are not told about levels you already had.
- **Strength level:** Beginner → Novice → Intermediate → Advanced → Elite for bench, squat and deadlift (Smith machine versions count: whichever is stronger, the barbell lift or its Smith version), based on StrengthLevel.com standards (men and women), plus the **1,000 lb club** total. Right below it, **Strength levels · every exercise** grades everything else you log, with search and muscle filters. Bodyweight moves (pull-ups, dips, push-ups, planks and more) use the published StrengthLevel.com bodyweight tables; estimates are marked "est."
- **Accurate per exercise (new in 2.53.0):** every exercise is graded against its own StrengthLevel.com standard for your body weight and sex, instead of one rule for the whole group. Bench, squat, deadlift and overhead press use their published tables, and dozens of other lifts (dumbbell, machine, cable and Smith versions, curls, rows, pulldowns, lunges, hip thrusts, calf raises and more) use their own ratio for each level, because the gap between Beginner and Elite is not the same size on every lift. Lifts that StrengthLevel does not publish are still scaled from a related lift and are marked **est.**; exercises that cannot be fairly graded by weight (grip tools, band work, lunge holds, negatives, bear crawls) are left out rather than given a wrong level (carries, jumps and bodyweight triceps extensions were left out too until 2.62.0). Sets above 20 reps are graded as if they were 20, so a 50-rep set of light weight no longer looks like a heavy max. The card's **how this was graded** note tells you which table was used.
- **Strength levels follow your choices (new in 2.62.0):** StrengthLevel.com counts a dumbbell move **per hand** and a machine or cable move as the **total** load. Your level now compares the same thing. On a machine or cable with **Each side** picked, the weight is doubled for the level (a 30 lb stack on each side is graded as 60 lb); on dumbbells with **Total** picked, it is halved (both dumbbells together are graded per hand); reps picked as **Total** are halved to the reps of one hand. Barbell, bodyweight, single-arm and single-leg moves are never changed, and your estimated 1RM, records, volume and History still show what you typed. Each set saved from 2.62.0 on remembers how its weight was typed; older sets use the dumbbell count saved with the exercise, so a machine set that was saved as "each side" is read as doubled and older dumbbell sets stay per hand. The detail sheet of an exercise says which one was used, the goal planner shows the weight to type for your choice, and **Settings → Match strength levels** turns the whole thing off (levels then use the number as typed). Older sets can be corrected with **Fix old workouts** (new in 2.63.0): **Settings → Fix old workouts**, the **Older sets look wrong?** link in an exercise's level sheet, or the one-time line on Home. For each exercise with older sets it shows how the app reads them now and lets you tap **Each side** (**Each hand** on dumbbells) or **Total** for the weight, and **Per hand / leg / side** or **Total** for the reps where that button exists. Nothing changes until you tap **Apply**, only the exercises you tapped change, volume is worked out again only where your answer differs from how the app read them, and Home says what changed with **Undo**.
- **A level for nearly every strength exercise (new in 2.62.0):** 7 more exercises use StrengthLevel.com's own tables (**cable crunch, reverse curl, barbell and dumbbell wrist curls, reverse wrist curl, upright row, farmer's walk**), carries (farmer's walk, suitcase, overhead and sandbag carry) are graded by the heaviest weight in each hand, and the machines added in 2.61.0, jump and clap push-ups, ball and slider leg curls, tibialis raises, reverse Nordics and neck crunches get an **est.** level scaled from the closest table. The 77 cardio, stretching and mobility exercises and a handful of others (band-only moves, negatives, bear crawls, wrist roller, hand gripper, plate pinches, pronation and supination) have no level, because there is no one-rep max to compare. StrengthLevel does not publish a table for every exercise in the list, so the rest stay scaled from the closest StrengthLevel exercise and keep the **est.** mark.
### Plateau tips

A lift counts as **stalled** when you've done it **3 or more times in the last few weeks** and none of those sessions beat the best you had before. You pick how many weeks with the **2 wk / 3 wk / 4 wk / 6 wk / 8 wk** buttons on the Plateau check card (Progress → Overview); **4 weeks** to start, and your choice is remembered. Each stuck lift shows how many weeks it has been since your best, for example **6 weeks**. A lift you've stopped doing drops off by itself, and matching your best counts as no improvement. The app then works out why and suggests something that fits:

| What happened | Tip |
|---|---|
| Same weight every session | Add a rep to every set before adding weight, or take a smaller jump (2.5 lb / 1 kg). |
| Reps climbing at the same weight | Keep going. Add weight when you hit the top of your rep range. |
| Added weight but lost reps | Stay at that weight until the reps come back. |
| Down 5% or more from your best | Check sleep and food, and consider a lighter week. |
| Anything else | Try a small weight drop, a different rep range, or a similar exercise for a few weeks. |

The tip shows on the Overview tab, on the exercise card in your workout, and on the exercise's chart screen.

### Records and history

- **Personal records:** new records for weight, estimated 1-rep max and volume are listed in **Progress** (and under **PRs this month** on Home if you switch that card on in Settings → Home screen), and your best lifts are in the **1RM Trophy Room** (also a Home card you can switch on): one quiet line per lift with a thin bar toward your goal. Tap a lift to see its details and to set a goal.
- **Per-exercise charts:** weight, estimated max and rep records over time.
- **Streaks and weekly goal:** set how many days a week you want to train and keep your streak alive. **Settings → Streaks & Time Off** lets you mark **sick days** and **trips**: those days don't break your streak (each one lowers that week's goal by one, and a week fully off is skipped). Cardio counts toward the goal only if you switch on **Count cardio toward my weekly goal** (off by default).
- **Home (shorter in 2.22.0):** it fits on one screen and shows only the daily things, top to bottom: **today's workout** (Start Workout, with a small **Skip this workout** link), **Start training** (**Build a Workout**, **Empty Workout**, **Cardio & Sports**), **This week** (seven days with a dot for lifting, a cardio dot once you have logged cardio, sick or trip days marked, and a line underneath with your streak, active days this month and a **Calendar ›** button), and **Work today** (see Work check-in). Everything else that used to be on Home is one tap away in the **☰ menu** (Programs, History, Progress, Exercise Library, My Exercises, Body & Photos, Cardio & Sports, Search, Plate Calculator, Tabata Timer, 1RM Calculator) and each of these Home cards can be switched back on in **Settings → Home screen**: **Last workout**, **PRs this month**, the **Search** bar, the **Train / Track / Tools** shortcut tiles, the **1RM Trophy Room** and **Consistency**.
- **Up next on Home** includes a line about today's muscles, like "Chest, Shoulders still recovering (ready in about 3 days)" or "✓ Muscles are rested for this day".
- **Calendar and History:** see every past workout. Open one to edit it, **Do Again**, **Share** it, or **Save as Routine**. Tap the **Time** box on a past workout to fix its length.

---

### Group board (rebuilt in 2.53.0, called the family board until 2.90.0)

**Progress → Social.** There is no server of ours, so the board runs either on codes that travel in any chat, or, since 2.89.0, live through a free public relay. The old board only changed when somebody sent a fresh code, and people who had not sent one that week fell off it. Now:

- **Live family board (new in 2.89.0).** Progress → Social → **Family board** now starts with a **Live family board** card. One person taps **Start a board** and sends the **family code** (16 letters and numbers like `K7QM-2XPD-9TRA-HW4C`, with a **Send to the family** button). Everyone else taps **Join with a code** and types it once (small letters, spaces or a whole pasted message are fine). After that everybody's update arrives on its own: when you open the app, when you come back to it, about every 40 seconds while the board is on screen and every 4 minutes otherwise, and your own update goes out after a workout or when something changed (at most once a minute, and again about every 6 hours). The card shows **Live · 2 min ago**, **Can't connect · retrying** or **Offline**, with **Refresh**, **Family code** (shows it again) and **Leave** (forgets the code; the people already on your board stay).
  - **It is off until somebody starts or joins a board.** Until then the app makes no network request for it at all. Offline it does nothing and the old buttons below it (**Send my update**, **Paste update**) keep working; they are now called **Or send by message** when the live board is on, for someone who is not on it.
  - **No accounts and no server of ours.** Phones swap small messages through the free public relay **ntfy.sh**. The family code is never sent: two things are worked out from it on the phone (PBKDF2, 100,000 rounds), a long random-looking mailbox name and an AES-256-GCM key, and every message is encrypted with that key before it leaves the phone. The relay only sees scrambled text, the mailbox name, message sizes, timing and phone network addresses, not names or numbers. A message that does not decrypt (another family, rubbish) is ignored. **Anyone who has the code can read and post updates, so share it only with your family.** A code has 80 bits, which cannot be guessed.
  - **What is sent** is the same update code the board always used (name, level, streak, last 4 weeks, lift bests), so the rankings, **Boss fight** and **Family recap** follow it without changes. Challenges and Buddies workouts still travel by message.
  - **How long updates last (2.89.1).** The relay itself only keeps messages about 12 hours, and that is the relay's own setting, which the app cannot change. So the phones carry the memory: each phone keeps what it has seen, and remembers when it last saw each person in the mailbox. When somebody it knows has had nothing in the mailbox for 6 hours, it puts the latest update it has of them back (scrambled, with their original time stamp, so it never looks newer than the real one; people not seen for 45 days are left out). Whoever opens the app tops it up, so a person's update outlives the 12 hours as long as somebody opens the app now and then, and a new member sees everybody straight away. When a phone sees a name it has never seen before, it also sends its own update again so the newcomer gets it. People who have not opened the app lately show as "updated 3 days ago". ntfy.sh is a free community service with no promise it stays up; if it is down or blocked the card says so and everything else carries on. Live sync needs a current Chrome (it uses the browser's built-in encryption). It could only be tested here against a fake relay that follows ntfy's documented behaviour, so it is the first thing to try on the real phones.

- **One update code carries everything.** Your last four weeks, streak, progress and strength rating are in a single update. **Send my update** shares it in one tap, and **Paste update** reads the one in your clipboard. You can also paste a whole message into the box and tap **Add**.
- **Every workout you send also updates the board.** Sending a finished workout, a card or a challenge to buddies adds your update to the same message, so the messages you already send keep the board current without extra steps.
- **Nobody disappears.** People who have not sent anything this week stay on the board, with how long ago they last updated ("updated 4 days ago"). A stale row has an **Ask for update** button that sends your own update along with a request for theirs.
- **Fair between different people.** Volume and weights are gone, because they depend on how big and strong someone is. The contests are:
  - **Score:** 100 points for hitting **your own** weekly goal, plus 10 for each new record (up to 5). Goals count between 3 and 6 days, so setting a goal of 1 cannot be farmed.
  - **Consistency:** days trained against your own goal.
  - **Streak:** weeks in a row you hit your goal.
  - **Records:** new personal records.
  - **Progress:** how much your main lifts went up over 4 weeks, in percent. A beginner adding 10 lb and an advanced lifter adding 20 lb are compared by percent, not pounds.
  - **Strength:** your StrengthLevel rating out of 100 for your body weight and sex (the average level of your 5 best exercises).
- **Weekly crowns and a season.** The top score of each week earns a 👑, and a table shows crowns and points over the last 8 weeks that had two or more people. **This week / Last week** switches the view.
- **Boss fight (new in 2.82.0):** Progress → Social → Family → **Boss fight**. Every week a new boss shows up (12 rotate, the same for everybody with nothing to send) and the family beats it together. It is worked out from the update codes that already make the board, so **every update anyone sends also hits the boss**. Each day you train hits for **100** (one day over your own weekly goal counts too) and each new record is a **50 critical hit** (up to 3). The boss has **100 HP for every day of everyone's weekly goal**, so it is fair when people train different amounts, and one person doing a day extra can carry someone who had a bad week. Someone who has not sent an update yet still counts in the health and shows as **waiting**, so the bar drops as updates arrive. **Rally the family** shares the boss's health with your update. Every boss you beat in a row makes the next one **10% tougher** (up to +50%); a missed week resets it. A win you landed a hit on is kept, pays **40 coins plus 10 for each other person who hit it** (up to 100), shows in How coins work, and unlocks the titles **Boss Slayer** (1 win), **Boss Hunter** (5) and **Boss Legend** (15). A toast and confetti mark the win. Past bosses show as small ✓ / ✗ tiles.
- **Family recap (new in 2.63.0):** a **Family recap** card sits above the board. It shows who won last week (or this week), everyone's days against their own goal, records and points, a few highlights (most records, longest streak, best progress over 4 weeks, the workouts you did together) and who has not sent an update yet, with the board's **Ask** button. **Share as picture** makes a 1080 × 1350 image for the family chat; **Copy as text** copies the same recap as plain lines. It uses the updates the board already has, so nobody has to send anything new. On Monday and Tuesday Home shows one line when last week's recap is ready (**Open** or **Later**, once per week).
- **Family challenge:** pick a contest for the week (highest score, best consistency or most records), tap **Start a challenge** and **Share challenge + my update**. Challenges started before 2.53.0 (most workouts, volume, sets) still finish and show.
- **Everyone needs 2.53.0 to read the new update.** Old codes (weekly codes, buddy workouts, reactions, wall cards) still work in both directions, but the new update code only shows on phones that have updated. Open the app online once, then close and reopen it.
- Codes only hold names, week totals and ratings. Nothing is stored online unless you start or join a live board; then the relay holds your scrambled updates for about 12 hours.

### Seasons, buddies and report card

Below the usual charts, Progress also has your **level, quests and season**, the **rewards shop**, a **muscle map**, **Buddies** (send and receive finished workouts, cheer with 🔥 💪 👏), the **Wall of fame**, and a **Monthly report card** graded A+ to F. To add a friend, paste the message or code they sent into the box under Buddies or the Family board (or tap **Paste update**). Codes work in any chat app and nothing is stored online.

## Body tracking

- **Weight trend:** each weigh-in is a dot, with a smooth 7-day average line so water and food swings don't fool you.
- **Trend, Pace and Goal:** under the chart you see your trend weight, your pace (lb or kg per week, from the last 4 weeks) and your goal. Tap **Goal** to set one. It is drawn as a dashed line, with how far you have left and about how many weeks that takes at your current pace. Pace needs weigh-ins spanning about a week.
- **Measurements:** chest, waist, arms, legs and more, with charts. Bodyweight and body fat come first in the log; the rest is under **More: measurements & nutrition**.
- **Progress photos:** stored privately on your phone, never uploaded. There is no limit on how many you keep.
- **Studio mode (new in 2.46.0):** in **Guided camera** a **🎬 Studio** button turns on the tools for photos you can compare month to month. A full **rule-of-thirds grid** with the four power points, an optional **centre line** and **head and feet marks**, and a **level** that says how far the phone is tipped forward, back or sideways (on phones that report their tilt). A **light meter** reads the live picture: how bright it is, whether any part is blown out, which side the light comes from, and how it compares with your last photo (**Match 94%**, with a plain hint such as "Brighter than last time. Turn a light off or step back from the window"). **🔒 Lock look** asks the camera to hold exposure, white balance and focus where they are, and remembers them; **↺ Saved look** puts them back next month. Locking needs a phone whose browser lets a web page control the camera (mostly Android Chrome); when it cannot, the camera says so and the meter and checklist still work. **✓ Checklist** is the room, the spot, the phone and you, ticked off for the day (same lights, curtains, mark on the floor, camera height and distance, time of day), with a place to write down your height, distance and light position; **Body → Progress photos → 🎬 Studio setup** opens it without the camera. **☰ Guides** switches each overlay on or off. Photos taken in Studio mode keep their light readings so the next session has something exact to match; photos taken without it are untouched. Everything is on the phone and the choices are in your backup.
- **Physique blueprint (new in 2.44.0):** **Body → Physique blueprint** turns your height, wrist and ankle into a natural ceiling for **chest, arm, forearm, neck, thigh and calf**, plus a ceiling for lean bodyweight, with **Casey Butt's formulas** (from his article *Your Maximum Muscular Bodyweight and Measurements* and his book *Your Muscular Potential*; they work in inches and pounds for lean condition, about 8 to 10% body fat, and cm and kg are converted). Your own numbers sit next to each ceiling with a bar and a percentage: **chest, arm and thigh come from your Body log** (More: measurements), and **forearm, neck and calf are typed in the blueprint** because the Body log does not track them. The part with the lowest percentage is named as furthest behind, with a **Find a day for calf** button that opens Steal a day on that muscle. Tape guide: wrist on the hand side of the bony bump, ankle at its narrowest point above the foot, arm flexed at its biggest. It is a rough guide from one author's formulas, built from drug-free competitors: bones, muscle shape and genetics vary a lot, and few people reach every number. What you type is saved in your settings (so it is in backups).
- **Form clips:** a card under the progress photos opens your clip collection (see Form clips under While you train).

---

## Cardio and sports

A separate place to log runs, rides, swims, classes and every sport. Open it from the **Cardio & Sports** button on Home (in the Start training row) or from the menu (☰) → **Cardio & Sports**.

**It is kept apart from your lifting on purpose.** Cardio and sports sessions do not count toward your sets, volume, records, muscle map, recovery, "Consistency" or the weekly workout goal. They have their own history, stats and weekly goal. Cardio you log inside a lifting workout (for example a treadmill finisher on a program day) still works as before and stays part of that workout.

**Cardio in a workout goes here too (new in 2.102.0).** A cardio row in a workout (Incline Treadmill Walk, the bike, the stairs: anything logged in minutes and distance) is shown with **💓 Goes to Cardio & Sports, not your sets**. It is left out of the workout's set bar and XP, the days list's set count and the **Ready to save** count. When you finish, it is saved here as its own session (the matching activity, your minutes and distance, an estimated calorie count and a note such as "From your workout: Day 4: Core & Cardio") and is not part of the workout in History. A workout that was only cardio is saved only here. A row with no minutes sends nothing. Turn it off in **Settings → Workout screen → Cardio goes to Cardio & Sports** to count cardio rows as sets again.

- **Log a session:** tap **＋ Log one**, pick the activity, then enter the time (hours, minutes, seconds), the distance if it has one, how hard it was (Easy, Moderate or Hard), and optionally a heart rate, calories and a note. Sports also have a **Result** (Win, Loss or Draw). You can log past days too.
- **Live timer:** tap **▶ Start timer**, pick the activity and go. Pause, resume or finish whenever. Finish opens the save form with the time already filled in. The timer is based on the clock, so it keeps counting if your phone locks or you close the app. If you cancel the save form, the timer stays paused instead of being lost.
- **71 activities:** outdoor cardio (Running, Trail Running, Walking, Hiking, Cycling, Mountain Biking, Swimming, Stair Running); **Gym machines** (Treadmill, Incline Treadmill Walk, StairMaster / Stair Climber, Elliptical, Arc Trainer, Stationary Bike, Recumbent Bike, Air Bike, Rowing Machine, SkiErg, VersaClimber, Jacob's Ladder, Mini Stepper, Arm Bike); **Classes & workouts** (HIIT, Jump Rope, Spin Class, Circuit Training, Boot Camp, Battle Ropes, Sled Push / Pull, Kickboxing, Zumba, Water Aerobics, Dance, Barre, Yoga, Pilates and more); and sports from Basketball, Soccer and Football to Tennis, Pickleball, Badminton, Boxing, Martial Arts, Rock Climbing, Skiing, Surfing, Golf and more. The picker also knows other names, so searching "stairmaster", "stepmill", "assault bike" or "cross trainer" finds the right one. Missing one? Use **＋ Add your own activity** in the picker, and choose whether it is cardio or a sport, how hard it usually is, and whether to track distance.
- **Pace and speed:** runs, walks and hikes show pace (min per mile or km), rides and kayaking show speed, swims show time per 100 yd or m, and the rowing machine shows time per 500 m.
- **This week:** sessions, total time, distance and calories, a progress bar toward your weekly goal (150 minutes to start, and you can change it), the week's active days, and last week for comparison. A chart shows the last 8 weeks of minutes.
- **History:** grouped by day, with filters for All, Cardio and Sports. Tap a session to edit or delete it (delete has Undo).
- **Totals & records:** for each activity, how many sessions and how much time and distance, plus your longest session, farthest distance, best pace or fastest speed (only counted over a meaningful distance), and your win-loss record in sports.
- **Calories are an estimate.** They come from the activity, how hard it was, your weight and the time. Your weight is taken from your latest **Body & Photos** entry, or you can type it in Cardio settings. If you have a watch or machine reading, type that number instead.
- **Units:** distance follows your lb / kg setting (miles or kilometres), or you can pick Miles or Kilometres in Cardio settings. Sessions are saved in metres, so changing units never changes what you logged.
- **Backup and export:** cardio and sports are in your backup file, and **Cardio settings → Export** gives a CSV for Excel or Google Sheets.
- **Goals, records & shoes (new in 2.8.0):** a monthly **distance goal** (all cardio, or just runs, walks or rides), your **best 5K and 10K** (from runs and treadmill runs close to those distances, with the time scaled to the exact distance), and **shoe mileage**: add your shoes, pick one on each run, and see miles or kilometres per pair with a warning near the limit (400 mi / 650 km by default; you can set your own and retire a pair).
- **Timer strip:** while a cardio timer is running or paused, a slim strip appears at the top of Home with the time and an **Open** button, so you don't forget it. It disappears when the timer is done.

### Coach mode (new in 2.47.0)

For running a practice from one phone: a team, a class, a group of friends. Open it from **Cardio & Sports → 🧑‍🏫 Coach mode** (the green card under the Start timer buttons). Everything stays on the phone and is in your backup. It is separate from your own lifting, like the rest of Cardio & Sports.

- **Teams and roster.** Add a team (up to 20), then its athletes one at a time or with **Paste list**: one name per line, with a jersey number at the front or the back (`12 Mia Chen`, `Jo Park #7`). Tap an athlete to change their name, number or note (position, injury, parent contact) or take them off the team. Switch teams with the chips at the top.
- **Today.** The practice for the team and the day. **Who is here** (everyone by default, tap to mark people away), then four tools: **Time a drill**, **Group timer**, **Count gear** and **Share summary**. The results of the day are listed under them, each drill ranked best first with a 🏆 for a new personal best, and a **practice note** at the bottom.
- **Time a drill (stopwatch for the whole group).** Pick a drill and who is doing it. **Start all** starts everyone on the same instant (with an optional 3 or 5 second countdown, beeps and a spoken "Ready, go": tap the ⏱ button at the top to choose). **Start next** starts one athlete at a time in roster order, or tap any name to start just that athlete. **Tap a running name to stop it.** Each tap is stamped at the moment your finger goes down, not when it comes up, so a slow press does not add time. Times are to a hundredth of a second and ranked as they come in (🥇🥈🥉). **↶ Undo** puts the last athlete back on the clock if you stopped the wrong one, and **↺** on a finished name resets just that athlete. A tap within a quarter of a second of a start is ignored, so a double tap does not stop someone at 0.1 s. **Save** keeps the finished times (anyone still running is dropped, after asking), shows the board with who set a personal best, and **Another round** starts again. The screen stays awake, and if the app is closed or the phone locks in the middle, opening Coach mode again offers to pick the drill back up with the times still running (kept for three hours).
- **22 drills to start with, and your own.** Stopwatch drills where the fastest wins (40, 20, 60 yard dash, 100 m, 400 m, mile, 5-10-5 shuttle, 3-cone, line sprints, agility ladder, dribble course, 50 m swim); holds where the longest wins (plank, wall sit, dead hang); measured drills you type in, furthest wins (vertical and broad jump, shown in cm or inches to match your lb / kg setting); and counts, most wins (free throws made, push-ups, sit-ups, pull-ups, jump rope). **＋ Your own** makes any of the four kinds. Tap a drill for the team board and the team average by day.
- **Group timer.** One interval clock for the whole group. Set **work** seconds, **rotate** seconds and **rounds**, or start from a preset (**Tabata 20/10 ×8**, **Circuit 40/20 ×6**, **Sprints 30/30 ×10**, **Stations 60/15 ×6**). Add **stations** (one per line) and the athletes who are here are dealt into one group per station (A, B, C…, **Shuffle groups** if you want a different mix) and rotate round them: during work the screen shows which group is at which station, during the rotate it shows where each group goes next. A giant clock, a coloured screen for work and rest, a beep for each of the last three seconds, a different beep to start work and to rotate, a voice call-out ("Work", "Last round. Work", "Rotate. Move to the next station", "Done"), **Pause**, **Skip** and **End**, and a mute button. The screen stays awake. Finished or ended practices are recorded under Today (only the rounds actually done).
- **Gear.** List what you take to practice with how many you own (cones, balls, pinnies, hurdles, ladders, bottles, a first-aid kit; quick-add names to start). **Count before practice** and **Count after practice** with big − / + buttons: anything that did not come back is flagged ("Not everything came back: 3 cones"), you can share the list, and one tap brings your stock up to date. Today shows the result for the day's practice, and the Gear tab keeps the last practice's result until the next one.
- **Share and export.** **Share summary** makes a plain text note for the group chat (who was here, each drill ranked, the group timer, gear not back, your note). **⋯ → Export all results** gives a CSV for Excel or Google Sheets (date, team, athlete, number, drill, result, unit, personal best). **⋯ → Practice history** reopens any past practice. **⋯ → Erase all coach data** wipes it.

---

## Search and name clean-up

**The openGym library (new in 2.96.0, merged in 2.100.0).** Besides PulseTrack's own 635 exercises, the list has **2,591 more** from the open-source [openGym](https://github.com/DuarteSantos8/openGym) app: cable, kettlebell, TRX, machine, Smith and bodyweight variations. Each one sits in its muscle group (Chest, Back, Legs, Shoulders, Biceps ...) next to PulseTrack's own, with **Similar exercises**, its muscle, and a description and steps under **Form tips**. Only useful ones are kept: yoga, pilates, rehab and most stretches, band exercises, rare kit (tyres, mace bells, sandbags), drawing variants ("V. 2", left/right copies), drills with household props, and near-duplicate spellings are left out. Text only: openGym's pictures and animations are licensed separately and are not included. The library loads in the background after the app opens, so start-up is not slower; offline it works once it has been saved.

### Search (new in 2.8.0)

Tap **☰ → Search** (or the **Search** bar on Home, if you switch that card on). Type one or more words (every word has to match) and results come in groups:

- **Exercises**, including their other names ("DB press" finds Dumbbell Press), with how many workouts you have for each.
- **Programs**, by title, day names or an exercise inside.
- **Workouts**, by day name, program, an exercise, or a date: "march 2026", "monday".
- **Notes**: exercise notes, workout notes, the notes you wrote on a finished workout, and cardio notes.
- **Cardio & Sports** sessions.

Matches are highlighted. Each group shows 5 results with **Show all**. Tap a result to open it. From an exercise, **Back** returns to your search. The Search bar is one of the Home cards, so you can hide or move it.

### Clean up exercise names (new in 2.8.0)

Some of the built-in programs spell exercises differently from the standard list ("Barbell Bench Press" instead of **Bench Press**, "Dumbbell Lateral Raises" instead of **Lateral Raises**). The app already understands those names, but the same lift could still show up in two places. **Settings → Data & Backup → Clean Up Exercise Names** fixes that:

- It lists every name that differs, with the standard name below it and how many programs and saved workouts use it. All are ticked. **Tap one to leave it out**.
- **Rename** changes them in your programs, your saved workouts, your PRs, your notes, last-time weights, favorites and per-exercise rest times. Where two spellings were separate, the history is **merged**: nothing is lost, and the best record wins.
- Built-in programs keep the new names when you use **Clear Progress** on a day.
- Dumbbell lifts keep counting the same number of dumbbells they did before, so volume stays right ("Dumbbell Lunges" counts both hands and so does the renamed "Lunges").
- It makes a safety copy first. **Undo** is offered right after, and again in the same screen, **until you save your next workout** (after that it can't go back without losing that workout). Undoing also drops anything else you changed in between, so it asks first. **Export a backup first** is one tap away.
- It is safe to run again whenever you add a program that spells things differently. The button shows how many names can be tidied.

### One exercise with or without weight (new in 3.35.0)

**Russian Twists** and **Weighted Russian Twists** used to be two exercises with two histories, and so did Chest Dips, Push-Ups, Pull-Ups, Back Extensions, Chin-Ups, Triceps Dips, Bench Dips, Crunches, Plank, Sit-Ups and Decline Sit-Ups. Now each is **one exercise under the plain name**. Type **0** for just your body or the weight you hold or wear (History shows **BW+25 × 12**); both versions already read the box that way, so no number changes meaning.

- The old "Weighted …" names still work: search, imports and anything you type find the plain exercise.
- Programs that said "Weighted Chin-Ups" say **Chin-Ups**, with **Add weight.** in the note unless the note already says what to hold. Ilhaan's 3 Day Split says **Decline Sit-Ups** (its note already says to hold a plate or dumbbell).
- Your phone's copy is merged on its own the first time the app opens: programs, saved workouts, PRs, last-time weights, notes, favorites and rest times move to the plain name, the way **Clean Up Exercise Names** does it, so the two histories become one and the best record wins. Logged sets stay ticked. A backup from before that you restore later is merged the same way at the next start.
- openGym's weighted versions join their plain one too when it is an exercise for your own body (Weighted Front Plank is Front Plank, Weighted Plate Push Up is Push-Ups). Ones with no plain twin, or that aren't bodyweight (Weighted Squat), stay. So does PulseTrack's **Weighted Scissor Crunch**, which has no plain version.

---

## Backup and sharing

> 💡 **Back up now and then.** Everything lives on your phone. If you clear browser data or get a new phone, a backup file is how you keep it all.

- **Import from Hevy, Strong or FitNotes (new in 2.98.0):** **Settings → Data & Backup → Import From Hevy, Strong or FitNotes**, then pick the CSV file that app exported (Hevy: Profile → Settings → Export & Import Data → Export workouts; Strong: Settings → Export Strong Data; FitNotes: Settings → Data → Spreadsheet Export → Workout Data). PulseTrack recognises the app from the columns and first shows what it found: workouts, sets, exercises, the dates, how many names match its own, and the weight unit (Strong files don't say, so you pick it). Each workout lands in History on its own date, filed as imported from that app. Warm-up, drop and failure sets keep their tags, distance and time rows become cardio, and weights and distances are converted to your unit. Names that are the same exercise become PulseTrack's (Hevy's "Bench Press (Barbell)" is **Bench Press**); the rest keep their own name. Records and last-time weights are worked out again. Importing the same file twice adds nothing the second time.
- **Backup and Restore:** save all your data to a file (workouts, programs, body entries, your cardio and sports log and your Coach mode teams, results and gear), and load it back on this phone or a new one. Form clips, progress photos and the hype track song are big files that stay on the phone and are not in the backup.
- **Back up to Drive or Files (2.80.0):** the main button is **☁ Back up to Drive / Files**. It opens your phone's share sheet: pick **Drive** (or **Files**) and tap Save. PulseTrack works offline and has no Google sign-in, so it cannot upload by itself; the share sheet is how the file gets to Drive. **Save to Downloads** puts the file straight in the Downloads folder instead. The status line shows the last backup (green up to a week, amber up to a month, red after that or never), the number of workouts and programs, and the size. **Check a backup file** opens a file and tells you whether it is complete and how it compares with this phone (for example "This phone has 3 workouts more than the file"), without changing anything. **Restore Backup** now shows the same comparison, warns when this phone has newer workouts than the file, and saves a safety copy of the phone first (so a wrong file can be undone from **Automatic safety copies**). **Remind me to back up** can be every 3 days, week (default), 2 weeks, month or never; with **Also remind me after a workout** on, a note with a Back up button shows after a workout when one is due, at most once a day.
- **Automatic safety copies (2.24.0):** the first time you open the app each day (after you have a workout saved), PulseTrack keeps a copy of everything on the phone. The newest 8 are kept. **Settings → Data & Backup → Automatic safety copies** lists them (date, number of workouts, version) with **Restore** next to each, and **Make one now**. Going back first saves a copy of how things are right now, so you can undo it. They live on the phone, so they protect against a mistake or a bad update, but clearing the browser's data removes them: a backup file is still the real safety net. The backup reminder on Home now appears after 7 days.
- **Repeat last workout (2.25.0):** **Repeat last workout** in the menu, and **Do this workout again** on the finish screen, fill today's day with the weights and reps from your most recent saved workout.
- **Undo delete (2.24.0):** deleting a workout from History or a body entry shows **Undo** for 10 seconds.
- **No storage cap:** when the normal space fills up, PulseTrack keeps saving in your phone's large storage, for as long as your phone has room. Settings shows **No size limit**.
- **CSV export:** download your workout history for Excel or Google Sheets.
- **Share a program** as a link, or **import** one.
- **Share a workout day** as a link or file (see Make your own), and **Programs → Paste a Share Link** opens a pasted link for a day or a whole program.
- **Share a workout:** after you finish, or from **History → a workout → Share**, you get a picture card (date, time, volume, sets, PRs, the muscles you worked and your best set for each lift, with a gold PR badge and how your estimated max changed). It uses your theme colours and font. **Share image** sends it to Messages, Instagram and so on, **Copy as text** pastes it into any chat, and **Save image to this phone** keeps it.

---

## Settings and looks

Settings is a short list of ten groups: **Workout**; **Workout Screen**; **Gyms & Equipment**; **Streaks & Time Off**; **Sound, Voice & Feel**; **Appearance**; **Mods & Custom CSS** (2.45.0); **Data & Backup**; **App**; and **Danger Zone**. Tap one to open it. Each shows a short summary of your choices, and the app remembers which were open until you close it.

- **Units:** kg or lb. Switching asks whether to **Convert my saved numbers**, **Only change the labels**, or **Cancel**.
- **Text size:** **Normal**, **Large** or **Extra large** (2.24.0).
- **Say a set:** **Ask first**, **Log right away** or **Off** (2.37.0).
- **Each side or total:** set per exercise by tapping the label above the weight box (2.38.0) or from the exercise sheet's **How you type it** card (2.64.0); there is no global switch.
- **Reps per hand or total:** set per exercise by tapping the **Reps** button next to it (2.59.0, on every dumbbell exercise since 2.59.1), on one-sided moves and iso-lateral machines too.
- **Count both dumbbells (2.60.0):** on by default. Volume counts two dumbbells on every dumbbell exercise. Off: one dumbbell on the ones that do not say "dumbbell" in the name (hammer curls, raises, flyes), as before 2.60.0.
- **Typo check (2.60.0):** on by default. Asks before saving a set that looks like a typo.
- **Auto-start Rest Timer:** on or off. The rest timer also has your own times, sounds and voice.
- **Strength level:** men's or women's standards.
- **Weekly goal:** days per week.
- **Week starts on:** Auto, Sunday or Monday. This decides what "This week" and "Last week" mean in Progress, plus the weekly goal and streak. Auto follows your phone's region (Sunday in the US and Canada, Monday in most of Europe). Before 2.6.4 the week always started on Monday, so on a Sunday your Monday–Saturday workouts still showed as "this week".
- **Home screen:** pick which cards show on Home and in what order.

### Appearance

| Setting | Choices |
|---|---|
| **Theme** (304 since 2.71.0) | 304 one-tap looks in 18 groups. **Dark** (9), **Colour** (9), **Neon** (7), **Warm** (6), **Nature** (9), **Light** (12), **Retro** (6) and **Seasons** (7) are from 2.70.0; 2.71.0 adds **Gym** (22: Pump day, Leg day, PR day, Deadlift, Beast mode, Rest day, Chalk bag, WOD and more), **Pastel** (16), **Sweet** (18: Strawberry milk, Mocha latte, Matcha, Bubble tea…), **Gems** (18: Ruby, Emerald city, Opal, Onyx, Jade temple…), **Metal** (13: Gold bar, Silver, Copper pot, Titanium, Chrome…), **Space** (15: Nebula, Mars, Saturn, Northern lights, Starship…), **Mood** (18: Calm, Focus, Rage, Zen, Cozy, Hype…), **Fonts** (26, one for each new font, such as Library, Dev, Opera, Art deco, 8-bit and Handwritten), **Pure dark** (62) and **Pure light** (31): one colour each with a matching background. A theme sets mode, colour, background, effect, font and style together; change any one afterwards and the rest stays. **All 304 themes** opens the gallery (below). |
| **Mode** | **Dark**, **Light**, or **Auto** (follows your phone and switches live). |
| **Neater look** (2.69.0) | **On** (the default) or **Off**. On: cards are filled instead of outlined, the header and tab bar lose their boxes, dashed and coloured outlines go away, helper buttons go quiet, and a long program description folds to two lines with a **More** button. Off brings back the boxed look exactly as it was. It works with every theme, light or dark, and a theme change keeps your choice. |
| **Accent colour** | 110 ready-made colours (42 in 2.70.0, 68 more in 2.71.0: Scarlet, Cherry, Hot pink, Mango, Lemon, Neon green, Acid, Turquoise, Cerulean, Periwinkle, Neon purple, Silver, Terracotta, Coffee and many more), or the rainbow circle for your own: type a **hex code** like `#FF3366` or drag the three sliders. Colours are adjusted per mode so text stays readable. |
| **Background** | **67 dark** and **42 light**. 2.71.0 adds 39 dark (Coal, Smoke, Ash, Gunmetal, Abyss, Evergreen, Chocolate, Burnt, Maroon night, Grape night, Twilight, Cobalt night, Deep teal, Navy ink, Hot coal and more) and 24 light (Pearl, Porcelain, Oat, Almond, Cream, Vanilla, Pistachio, Celadon, Powder, Wisteria, Rose petal, Apricot, Fog, Chalk, Sea glass and more). Or a **custom hex** for either (adjusted to suit the mode). Dark and light remember their own. |
| **Background effect** | 28: **Solid**, **Glow**, **Fade**, **Aurora**, **Gradient** (two colours of your own), **Spotlight**, **Horizon**, **Mesh**, **Dusk**, **Vignette**, **Stripes**, **Dots**, **Grid**, **Stars**, and from 2.71.0 **Rings**, **Checker**, **Sunburst**, **Plaid**, **Corners**, **Sunrise**, **Beams**, **Diamonds**, **Confetti**, **Scanlines**, **Grain**, **Twin glow**, **Waves** and **Prism**. They use your accent colour. |
| **Font** | **40 fonts.** Built in and working offline: System, Poppins, Outfit, Work Sans, Big Shoulders, Tektur, Lora, JetBrains Mono and, new in 2.71.0, **Inter, Bricolage, Instrument Sans, Carlito, National Park, Jura, Smooch Sans, Poiret One, Arsenal SC, Erica One, Boldonse** (sans); **Plex Serif, Crimson, Caladea, Baskerville, Young Serif, Gloock, Instrument Serif, Italiana** (serif); **Plex Mono, Geist Mono, Red Hat Mono, DM Mono, Pixelify, Silkscreen** (mono and pixel); and **Handwriting**. The new ones add about 0.5 MB to the app and are all open-licence (SIL Open Font License). Six more (**Condensed, Rounded, Serif, Mono, Typewriter, Humanist, marked "phone"**) use whatever the phone already has, so they cost nothing and look a little different per phone. Boldonse and Erica One are very wide and heavy; they are for fun. |
| **Corners** | **Square**, **Sharp**, **Normal**, **Round** or **Pill** (Square and Pill are new in 2.71.0). |
| **Card style** (2.70.0) | **Filled** (the default), **Outlined** (a thin line round every card), **Raised** (a soft shadow) or **Glass** (see-through cards that blur the background; best with a background effect). |
| **Buttons** (2.70.0) | The main accent buttons (Start Workout, Save and so on): **Solid**, **Gradient**, **Soft** (a tint with coloured text) or **Outline**. |
| **Tab bar** (2.70.0) | **Labels** (the default), **Icons** (bigger icons, no words) or **Floating** (a rounded bar that hovers above the bottom edge). Under 768 px wide in portrait only; the side rail on wide screens and landscape phones is unchanged. |
| **Text contrast** (2.70.0) | **Soft**, **Normal** or **High**. High makes the small grey text easier to read. |
| **Spacing** (2.70.0) | **Tight**, **Normal** or **Airy**: the gaps between cards and the padding inside them. |
| **Motion** (2.70.0) | **Phone** (follows your phone's reduce-motion setting), **Full**, **Less** (short fades, no confetti) or **Off** (nothing slides or pulses). |
| **Top bar** (2.70.0) | **Full** or **Simple** (hides the small line under each page title). |
| **Row size** | **Compact**, **Normal** or **Roomy** for set rows and check buttons. Roomy is easier with sweaty hands. |

In Light mode the muscle map keeps its dark body figure so the muscles stay easy to see.

**Readable on any colour (2.70.0).** Whatever accent and background you choose, custom hex colours included, accent text and the main buttons are nudged just enough to keep a readable contrast (about 4.5 to 1). The test suite checks every theme at every contrast level, and a few hundred random combinations.

**The theme gallery (2.70.0).** Settings → Appearance → **All 304 themes**.
- **Browse:** group buttons across the top (All, Dark, Light, Colour, Neon, Nature, Warm, Retro, Seasons, Gym, Pastel, Sweet, Gems, Metal, Space, Mood, Fonts, Pure dark, Pure light, Mine), two small previews per row, a ✓ on the one in use. Tap one to use it. The search box and the group buttons stay at the top while you scroll. **Find a theme by name** searches all 304 (and your saved ones).
- **Shuffle only:** change just one thing: **Colour**, **Background**, **Font**, **Effect** or **Corners**, and keep the rest. Tap again to get another.
- **🎲 Surprise:** a random look (colours, font, corners, card, button and effect). **Surprise me** is also on the Themes row in Appearance. Tap **Save** in the message to keep one you like.
- **💾 Save:** names and keeps the look you have made now (up to 40). They show under **Mine**, with a ✕ to delete one. Saved looks are in your settings, so they are in backups and move to a new phone.
- **🔗 Code:** your look as a short code starting `PT1.` to copy and send to anyone with PulseTrack (colours, font and style only, nothing private), and a box to paste a code someone sent you. A code with anything unknown in it is refused.
- **🌗 Day/night:** pick a look for the day and one for the night and the time each starts (for example Paper at 07:00 and Midnight at 19:30). The app switches by itself when the time comes, when you open it and while it is open. A theme you pick in between stays until the next switch. Turning it off, or **Reset look**, keeps your times.

**Reset look** puts colours, background, effect, font, corners, card, button and tab bar styles, contrast, spacing, motion and top bar back to the original. It keeps your saved looks and day/night times. It does not touch your Home layout, your own exercises or your data.

**Home layout** (Settings → Appearance → Home screen): use ▲ ▼ to move a card and **Shown / Hidden** to show or hide it. The cards are the monthly recap banner, today's workout, the Pre-workout protocol row (new in 2.72.0, right under today's workout), Start training, This week and Work check-in (all shown by default), then Last workout, PRs this month, the Search bar, Train / Track / Tools, the 1RM Trophy Room and Consistency (all hidden by default since 2.22.0). **Put the cards back the way they were** resets it to the short Home. When a phone updates to 2.22.0 it gets the short Home once, with a short note saying where things went; any change you make after that is kept.

### Mods and custom CSS (new in 2.45.0)

**Settings → Mods & Custom CSS → Open mod manager.** A mod is a named piece of your own CSS that restyles the app: corners, fonts, colours, backgrounds, animations, anything CSS can change. Mods are listed like a mod list: each has an on/off switch, **↑ ↓** set the load order (a mod lower in the list wins when two change the same thing), and tapping one opens the editor.

- **Editor:** a name and a big CSS box. The change shows **live while you type** and is dropped if you close without saving. The line under the box counts lines and rules and tells you about a missing `{` or `}` or a rule the browser did not understand. **Paste**, **Copy** and **Share file** (a `.css` file with the mod's name) are there too, and **Delete** for a mod you already saved. **Handy hooks** lists the colour variables (`--a500` accent, `--z50` to `--z950` greys), `html[data-mode="light"]`, the screen ids (`#view-home` and so on) and how to match cards.
- **Import a .css file** from the manager adds it as a mod (the name comes from a first-line comment `/* PulseTrack mod: Name */` that Share file writes).
- **Starter mods:** **Square corners**, **Soft and round**, **Accent outlines**, **Accent glow**, **Aurora background** (a slowly moving gradient), **Condensed font** (Oswald) and **No animation**. Adding one gives you a normal mod you can edit.
- **Keep this look?** A mod that is added, saved with changes, imported or switched on has **15 seconds** to be confirmed with **Keep**. If you tap **Undo**, or do nothing, or close the app first, that mod switches itself off (its CSS is kept so you can fix it). That means a stylesheet that hides everything cannot lock you out.
- **Use my mods** (the switch in Settings) turns every mod off at once without deleting them. Opening the app with `#nomods` on the end of the address starts it with mods off.
- **Web fonts:** an `@import` of a Google font works when you are online. The app keeps the font files the first time they load, so the font keeps working offline afterwards. Everything else stays on the phone.
- Mods are saved in your settings, so they are in **backups** and move to a new phone with them.

### The side menu (new layout in 2.21.0, two more entries in 2.22.0)

Tap the ☰ button. Top to bottom: your **current program** (tap it to carry on with the workout, or to pick a day or a program), three **quick actions** (Empty workout, Build a workout, Search), the **Menu** (Home, Programs, History, Progress, Exercise Library, **My Exercises**, Body & Photos, Cardio & Sports, Settings, with the page you are on marked), **Gym tools** (Plate Calculator, Tabata Timer, **1RM Calculator**, and 30/60/90/120-second rest countdowns), and the **Workout calendar**, folded away until you tap it (the **Calendar ›** button on Home opens it for you).

App pop-ups (confirmations, text boxes, lists) match your theme in light or dark, and their buttons say what they do, like **Remove**.

---

## Good to know

**Works offline.** After the first load, everything (programs, exercises, charts, styling, fonts) is stored in the app. Only the YouTube "How to do it" links, getting updates and voice logging on most phones need internet. The family board works offline too: it is made of codes you send each other, with no server of ours behind it, and the optional live board simply waits until you are online again. Close the app and reopen it in airplane mode, or refresh the page offline, and it opens with every feature.

**Offline, in detail (new in 2.58.0).**
- **A weak connection opens the saved app.** A phone with one bar of signal, a gym wifi that has not logged you in, or a dead mobile connection can leave a request hanging for a minute without ever failing, which is not the same as airplane mode. The app used to wait on it. Now, if the network has not answered within 4 seconds, it opens the saved copy and keeps trying in the background to refresh it.
- **A wifi login page can no longer replace the app.** Hotel, gym and airport wifi often answer every address with a login page. The app now checks that what came back is really its own file, and otherwise acts as if it were offline.
- **It tells you.** Settings → App says **Works offline ✓**, the Settings list shows "Version 3.52.0 · works offline ✓", and the side menu has a small "offline ✓" next to the version. When the saved copy is missing (the phone cleaned it up, or the first save never finished) it says **Not saved for offline yet** with a **Save now** button, and it saves the copy again by itself the next time you open the app or come back online.
- **Home screen app:** it asks the phone to keep the saved copy and your data from being cleaned up automatically. Phones allow this for installed apps without asking.
- Saving a new version is all or nothing: the app is only replaced once all three files (`index.html`, `exercises.js`, `programs.js`) came back whole (the openGym library, `opengym-exercises.js`, is saved too but never holds an update back), so you never end up with half of an update.

**iPhone**
- Updates can lag. Close the app fully and reopen it online.
- If you don't use the app for a long time, iPhone may clear its stored files. Keep a backup.
- It has not been tested on a real iPhone.

**The phone closes the app (new in 2.50.1).** Phones close apps they have not used for a while, or when the screen is off and memory is short. Your sets and the workout timer were always saved, but the app used to start again on Home. Now it remembers the screen you were on and how far down you had scrolled, and opens straight back on it. In a workout it keeps your place for 12 hours (the same as the workout timer); on any other page, 3 hours, and after that it opens on Home as usual. If you had just finished a workout it opens on Home, and it only returns to a workout if it is still the same program and day. Turn it off in **Settings → Reopen where I left off**.

**Safety (new in 3.27.0).** PulseTrack has no accounts and keeps your data on your phone. The ways in from outside are what you open
yourself: a shared link, a backup file, a friend's code, the family board, the guide's AI answers and your Mods. All of them are checked
and shown as plain text, and the page only runs its own code: even a booby-trapped name in a link can't run anything. Links you open
don't tell other sites where you came from, and another website can't load PulseTrack inside its own page to trick your taps. A Mod can
only use Google Fonts, not pictures or style sheets from other sites. Details: `docs/SECURITY.md`.

**About the numbers.** Recovery times and target ranges are estimates and typical guidelines, not medical or coaching advice. Form tips are general guidance: if something hurts, stop and ask a coach or doctor.

**What a web app can't do.** Apple Health or Strava sync, a watch app, home-screen widgets, a lock-screen timer, or reminder notifications. Those need a native app or a server.

**About Kris Gethin 12 Weeks to Muscle.** The sets, reps and rest were copied from the plan day by day, with a few gaps filled in: where no rest time was given, 90 seconds is used (60 seconds for 15+ reps); "Seated Calf Raise" on day 19 has no set count, so it uses 3; day 58 is missing the name of one exercise, so it shows as **Exercise of Your Choice**; and a few exercises where the sets and the listed rep targets disagree. Each of these is noted on the exercise, including which number was used. Exercise names were matched to the PulseTrack list, and 26 new exercises were added for moves that did not exist yet.

**About the 12-week programs.** The source plans had a few gaps, handled like this:
- Ferrigno: the heading says weeks 5–8, but the schedule says weeks 7–12.
- Arnold: no phase lengths were given, so each phase is 3 weeks.
- Mountain Dog: one week repeats for 12 weeks.
- Phil Heath Phase 3: cardio has no time listed.
- Ronnie Coleman: crunches have no sets or reps listed.
- Ronnie Coleman 6-On, 1-Off Split: the video report names the muscle groups only, so the exercises, sets and reps come from other write-ups of his training (Generation Iron, Built for Athletes, Fitness Volt, Iron Man magazine, Hunt Fitness). Only the 20 steps on the walking lunges (the sources say about 30 meters a set) and the 12 weeks are ours. Calves sit on his leg day here; in the write-ups they were on Saturday.
- Ronnie Coleman Olympia Powerbuilding: Exercise.com presents it as his regimen and lists it as 4 weeks, but its page shows week 1 only, so that week repeats. Exercise.com gives every exercise 1:00 rest; the sets of 2 on the deadlift and squat get 3 minutes here.
- Ronnie Coleman High-Rep 6-Day Split: it is the routine Jacked Gorilla and DMoose publish; neither names an original source and DMoose calls it 'not an exact replica'. Where a source says '3-4 sets' the lower number is used; rest times and the 12 weeks are ours.
- Ronnie Coleman-Inspired 4-Day Upper/Lower: Set For Set wrote it, not Coleman. The site gives four workouts without weekdays or rest times; both are ours, and so are the 12 weeks.

---

## Managing the project

### Files

Upload these to your GitHub repo, all in the same folder:

| File | What it does |
|---|---|
| `index.html` | The whole app (about 3 MB, including fonts and themes). Built from `src/` since 2.68.0 |
| `programs.js` | The 59 built-in programs |
| `exercises.js` | The 635 exercises, each with its own form tips and the muscle it trains |
| `opengym-exercises.js` | 2,591 more exercises from the openGym library, filed in PulseTrack's muscle groups (text only, about 1.4 MB, new in 2.96.0). Built by `tools/opengym_import.py`; don't edit by hand |
| `LICENSE`, `NOTICE.md` | The licence (GNU AGPL v3.0 since 2.96.0) and the credits for the openGym exercises |
| `exercise-guides.js` | The exercise guides (new in 3.4.0): for each exercise, by its exact name, the equipment and the muscles it works, where those values come from, and (from 3.5.0) its steps. Check it with `python3 tools/validate_guides.py`. `exercises.js` and `opengym-exercises.js` are never changed for it |
| `img/ex/` | PulseTrack's own line drawings for the 6 hand-made exercise guides (new in 3.5.0), drawn by `tools/make_guide_drawings.py`. The movement arrows aren't in the pictures: they're data in `exercise-guides.js`. Every other exercise's drawing is made by the app itself (3.8.0, `src/js/137-...`), so there are no files for those |
| `TERMS.md`, `PRIVACY.md` | The Terms of Service and the Privacy Policy (new in 2.109.0). `tools/build.py` puts them into the app, so edit them here only |
| `sw.js` | Makes it work offline and update |
| `manifest.json` | Lets it install to your home screen. Its icons are the logo (written by `tools/build.py`) |
| `README.md` | This file |
| `src/` | The app's source: the page (`index.template.html`), its 14 style files (`css/`), its 154 scripts (`js/`), the logo (`logo/`, new in 2.86.0) and `VERSION` (new in 2.68.0) |
| `tools/` | `build.py`, `new_module.py`, `bump.py` (new in 2.68.0), `neat_borders.py` (2.69.0), `make_fonts.py` (2.71.0) and `make_logo.py` (2.86.0), `opengym_import.py` (2.96.0), `guides_data.py` and `validate_guides.py` (3.4.0), `make_guide_drawings.py` (3.5.0) |
| `tests/` | The test suite (new in 2.68.0) |

**Update steps:** upload the changed files on GitHub → open the app online → close and reopen.

### Building and testing (new in 2.68.0)

`index.html` used to be made by running about ninety patch scripts one after another, and those scripts were lost. It is now made from plain source files, so a change is an edit to one file:

- **`src/index.template.html`** is the page. Wherever it says `{{file:js/...}}` or `{{file:css/...}}` inside a `<script>` or `<style>` tag, the build puts that file's text there. The order of the lines is the order the scripts run. `{{VERSION}}` is replaced by `src/VERSION`.
- **`src/js/NNN-*.js`** are the scripts, in order. `004-app-core.js` is the app itself; each `v2.xx.x` file is one feature, added on top. The `999-` file always stays last.
- **Build:** `python3 tools/build.py` writes `index.html`; `python3 tools/build.py --check` says whether `index.html` matches `src/` (the first test run checks it too). Never edit `index.html` by hand.
- **New feature:** `python3 tools/new_module.py 2.71.0 "what it does"` makes the next `src/js` file and adds it to the page before the last script. For a change to something that already exists, edit its file.
- **New release:** `python3 tools/bump.py 2.71.0` sets `src/VERSION`, adds one to the cache number in `sw.js` (so phones fetch the new files), changes the version lines at the top of this file, and rebuilds. Then add the version history entry here.
- **Tests:** `python3 tests/run_all.py` runs them all (`smoke.py`, `calendar.py`, `programs.py`, `looks.py`, `themes.py`, `home.py`, `weeks.py`, `fill.py`, `backup.py`, `taken.py`, `ui.py`, `install.py`, `live.py`, `group.py`, `fast.py`, `wrapped.py`, `nofront.py`, `isodip.py`, `split64.py`, `daysdone.py`, `nodips.py`, `opengym.py`, `equipment.py`, `importapps.py`, `smithback.py`, `corecardio.py`, `cardioapart.py`, `stairs.py`, `corerep.py`, `speed.py`, `weekdots.py`, `plain.py`, `legal.py`, `proglist.py`, `histedit.py`, `fillmode.py`, `morethemes.py`, `norewards.py`, `guide.py`, `muscles.py`, `steps.py`, `ollama.py`, `cloud.py`, `drawings.py`, `machines.py`, `starred.py`, `iphonebar.py`, `allmuscles.py`, `moving.py`, `goals.py`, `startdate.py`, `shortcuts.py`, `abtotal.py`, `joints.py`, `demos.py`, `machinedemo.py`, `machinefit.py`, `flyes.py`, `widerow.py`, `benchcount.py`, `ghostweight.py`, `sharmscurl.py`, `threesets.py`, `verticalpreacher.py`, `security.py`, `iphonebars.py`, `gstep.py`, `gedit.py`, `bestsets.py`, `noxp.py`, `drawfix.py`, `drawfix2.py`, `studio.py`, `calm.py`, `peek.py`, `rpe.py`, `picker.py`, `bestmatch.py`, `bigcal.py`, `tidier.py`, `push.py`, `recent.py`, `library.py`, `glook.py`, `giphone.py`, `wrappedyear.py`, `coach.py`, `tour.py`, `oneweighted.py`) in a real Chromium at phone size; each file also runs on its own. They need Python with Playwright installed.
- **The Neater look's outlines:** `src/css/11-pt-neat.css` is written by hand. `src/css/10-pt-neat-borders.css` is generated: after adding a feature that draws its own bordered cards, run `python3 tools/neat_borders.py` and it writes the matching quiet-outline rules. Dark themes give cards the lighter shade in `applyTheme` (`--z900`), which is what lifts them without an outline.
- **Programs and exercises** are still edited in `programs.js` and `exercises.js` (see below). The build does not touch them.

### How program changes reach phones

- A program that is **new** in `programs.js` shows up on phones automatically.
- A program that **already existed** and was edited is *not* replaced on phones, so your progress is safe. To get the changed version, delete the program in the app and use **Add Back a Built-in Program**.
- Two exceptions. **Week info:** if a built-in program is still the same as when you got it but did not yet have week numbers (FST-7 Big and Ripped, Jim Stoppani Shortcut to Shred) or a week plan (Kai Greene, FST-7 Level 1), the app fills that in by itself the next time it opens. Only the missing week numbers are added; exercises, edits and history are never touched, and a program you rebuilt yourself is left alone. A "Week 3" you had typed in before becomes week 3 of the program, once. **Longer programs (2.48.0):** a built-in program that used to be one week on repeat gets its extra weeks added to your copy, as new days after the ones you have, when your copy still has its original days numbered 1 to n. Your own edits to those days stay, and nothing is replaced. If you removed or reordered days in it, it is left as it was. Rest days that an old program had stored as an exercise (USN 5 Day Mass Plan) become real rest days. **Wording:** if a built-in program still carries an old source note, the app swaps in the cleaned text by itself. It only touches text containing an old note, so anything you wrote or edited is never changed, and no exercise, set, rep or logged workout changes.

### Adding programs and exercises

- **Easiest:** build a program inside the app, or import a `.json` file with the Import button.
- **Permanent for everyone:** add it to `programs.js`, one object per program with `id`, `title`, `description`, `tags` and `days`. Each day has `dayNumber`, `title`, `estimatedMinutes` and `exercises` (each with `id`, `name`, `sets`, `reps`, `restSeconds`, `type`, `notes`). For two-a-day programs, title the sessions like `"Mon AM: Chest"` and `"Mon PM: Arms"` (or `"Chest (AM) + Arms (PM)"`) and the app adds the sun and moon look, the AM+PM tag and the Two-a-day shelf by itself; add `"Two-A-Days"` to `tags` too. For the Programs screen to show the athlete, goal and level, add `pro` (a name, or "" for none), `goal` (`"mass"`, `"cutting"`, `"strength"` or `"balanced"`), `level` (`"beginner"`, `"intermediate"` or `"advanced"`) and `perWeek` (workouts a week, or `null`). For a program that lists every week, add `week: 1…12` to every day. For a program whose few days repeat over several weeks, add `weekPlan: [{ weeks: [1, 2, 3], days: [1, 2, 3, 4, 5, 6] }, { weeks: [4, 5, 6], days: [7, 8, 9, 10, 11, 12] }]` to the program itself. Both give it the pinned **Switch week** bar. An empty `exercises` list is a rest day.
- **New exercises:** use **My Exercises** in the app, or add them to `exercises.js` for everyone. One line each: `{ name: "Zercher Deadlift", category: "Back", muscle: "Lower Back" }`. `muscle` is what Similar exercises matches on (the list of muscles is at the top of `exercises.js`). Without it the app works the muscle out from the name, and only falls back to the category when it can't. If the exercise is also known by other names, list them in `aka`: `{ name: "Rope Pushdown", category: "Triceps", aka: ["Triceps Rope Pushdown"] }`. Those names are searchable and count as the same exercise (same muscle group, never suggested as a swap for itself). Only give it its own entry if it really is a different exercise (a straight-bar pushdown is not a rope pushdown). To give an exercise its own form tips, add `tips` (3 or 4 short steps) and `avoid` (the usual mistake): `{ name: "Zercher Deadlift", category: "Back", tips: ["Hold the bar in the crooks of your elbows", "Keep your chest up and your back flat", "Stand up by driving your hips forward"], avoid: "Rounding your back at the start." }`.

Keep every `id` unique. New programs reach phones on the next update.

---

## Licence

PulseTrack is free software under the **GNU Affero General Public License v3.0** (see [`LICENSE`](LICENSE)) since 2.96.0. You may use, change and share it; if you share a changed version, or run one for others over a network, share its source under the same licence. The openGym exercise library and its credits are described in [`NOTICE.md`](NOTICE.md).

Using the app published at https://eelhawn.github.io/pulsetrack is covered by the [Terms of Service](TERMS.md) and the [Privacy Policy](PRIVACY.md). In short: it is a tracking tool, not medical or training advice, you train at your own risk, and nothing you log is ever sent to the developer. The Terms do not limit anything the AGPL lets you do with the source code.

## Version history

**3.52.0**
- **Ilhaan's 3 Day Split:** the four Machine Shoulder Press days (11, 27, 43, 59) now have **Iso-Lateral Plate-Loaded Shoulder Press (Hammer Strength)** from the exercise library (3 x 6-8, 120 s), in the same place. The dumbbell shoulder press days are unchanged. A copy already on your phone is changed once, the same safe way as before (ticked sets move, swaps and removals are kept); Machine Shoulder Press history and notes are left alone.
- New test: `tests/isoshoulder.py` (18 checks).

**3.51.0**
- **Smith hip thrust is one exercise.** The list had both "Smith Machine Hip Thrusts" and openGym's "Smith Hip Thrust". The duplicate is gone; the app keeps Smith Machine Hip Thrusts (the one in Ilhaan's split) and treats "Smith Hip Thrust" as another name for it, so search, history, best sets and swaps see them as the same lift. The Smith kneeling, frog and staggered variants are separate exercises and stay.
- New test: `tests/hipmerge.py` (6 checks).

**3.50.0**
- **Ilhaan's 3 Day Split:** on the eight days with Smith Machine Hip Thrusts (2, 10, 18, 26, 34, 42, 50, 58) the Leg Extension is now **Single-Leg Extension Machine** (3 x 12-15, 60 s), in the same place. The other Leg Extension days (6, 14, ...) are unchanged. A copy already on your phone is changed once, the same safe way as 3.47.0 and 3.49.0 (ticked sets move, swaps and removals are kept); Leg Extension history and notes are left alone.
- New test: `tests/singleleg.py` (23 checks). `tests/bigcal.py` now reads the plan label from the big calendar only (it picked the Home week strip on some weekdays).

**3.49.0**
- **Ilhaan's 3 Day Split:** every Machine Chest Press day (9, 25, 41, 57) now has **Converging Chest Press Machine (Selectorized)** (3 x 8-10, 90 s rest), in the same place. A copy already on your phone is changed once: sets ticked on it move over, a swap you made stays, a removed one stays removed, no second copy on a day that has it. History, records and notes of Machine Chest Press are left alone, since that was another machine.
- New test: `tests/converging.py` (16 checks).

**3.48.0**
- **Work days count as workouts.** A work day (calendar, or tap a day in Home "This week") is now an active day: it adds to that week's workout count and to the streak, instead of only lowering the goal. Home says "workouts and work days" once you have one. Future work days do not count until the day arrives. Sick and trip days still protect the streak by lowering that week's goal.
- New test: `tests/workcounts.py` (6 checks).

**3.47.0**
- **Ilhaan's 3 Day Split:** the eight Legs & Calves days (2, 10, 18, 26, 34, 42, 50, 58) now have **Smith Machine Hip Thrusts** (3 x 12-15, 60 s rest) instead of Glute Kickbacks, in the same place. A copy already on your phone is changed once: ticked sets move with it, a swap you made stays, a removed one stays removed, no second hip thrust on a day that has one, and history, records and notes of Glute Kickbacks are untouched.
- New test: `tests/smithhip.py` (20 checks).

**3.46.0**
(From a review by a second Claude that had never seen the app.)
- **Rest timer** is a slim strip called Rest. It shows only on the workout screen (and Guided), not over History or Progress, and the workout leaves room under the last set so it no longer covers the next set. -15 / +15 are bigger.
- **Finish summary** says **Saved** (no trophy). The old "lifts up" box is gone; one comparison with last time stays. Do again, Stretch and Guided mobility are under **More**, and Done stays at the bottom of the card.
- **Wording.** The side menu says PulseTrack / Workout log (there is no Pro tier). Stock coach lines ("That is the whole secret", "Sleep and protein are half the work", "That is real progress", and similar) are gone; the coach line now only shows facts from your data. Buttons use sentence case (Start workout, Finish workout, Build a workout, Empty workout, Delete workout, Choose a program, Do again).
- **Fresh install.** Progress hides the Deload and Plateau checks until you have 3 saved workouts.
- **Tap areas** for move up/down, Form tips, rest, note, Drop, set tag and − / + Set are bigger without changing how the card looks. Gym mode units no longer wrap ("lb / s") at 360 px.
- Not changed on purpose: the grey default accent (Pewter) and the top glow are Look settings you can change, and your own accent is untouched. The summary buttons keep "lbs".
- New test: `tests/calmer.py` (28 checks); `tests/calm.py` and `tests/ui.py` updated.

**3.45.0**
- **Tidier Home and workout.** Reduce clutter is now on by default: each exercise shows only its main controls, and a **⋯** button next to the name opens the extra tools (Bar path, Clips, Warm-up, Taken). The backup banner is one slim line ("Back up · last: 9 days ago"). A quiet **Backed up N days ago · Back up now** line shows when the banner is not up.
- **Last 4 weeks.** One line on Home says what changed, for example "Barbell Bench Press +25 lb (est. 1RM)", or the volume change if no lift moved.
- **Finish summary compares with last time** on the same day of the same program: volume, sets and time.
- **Work days** from the calendar now use the streak time-off list (Work, Sick, Trip) and you can tap a day in Home "This week" to mark one. Old work days from 3.44.0 are moved over.
- Already there, so not rebuilt: the exercise page (tap an exercise name for charts, records and notes), share-sheet backup in Settings, the "+N more reminders" chip.
- Tests: new `tests/tidier.py` (18 checks); `tests/bigcal.py` now 43 checks; `tests/calm.py` updated for clutter default on.

**3.44.0**
- **Guided mode pushes you.** A **beat-it line** under the weight and reps says how many reps at this weight beat your best set ever, and turns gold when the numbers on screen
  already do. On the last set of an exercise a gold **Last set. Leave nothing.** line sits above the Log button, which glows and buzzes harder. A **pace line** under the progress bar says whether you are ahead
  of or behind your last time on this day.
- **Rest timer.** It shows **PR: 14+ reps at 45** for the set you are about to do (Guided or the normal view), and the last three seconds buzz 3-2-1 with a longer buzz at the end
  (follows the vibration setting).
- **Calendar.** Days still to come show the plan (dashed, with the workout; based on your active program and the weekdays in Add to my calendar, so it is an estimate). Tapping a day
  opens a small sheet with that day's lifts and an **Open in History** button. A **Badges** button jumps to your badges on Progress.
- **Work days on the calendar.** Tap a day you did not train, then **Mark as work day**: it shows as Work, the plan skips it and moves the next workouts forward, and marking
  today also skips today's workout (the same Skip as on Home, so Up next moves on). Nothing is added to History and your streak is untouched. **Remove work day** undoes it.
- **Picker.** A **Your recent** row on top gives the last 8 exercises you did, one tap each.
- Already there, so not rebuilt: smart rest times per kind of lift (Settings), and the badge shelf (Progress > Badges).
- New tests: `tests/push.py`, `tests/recent.py`; `tests/bigcal.py` now has 30 checks.

**3.43.0**
- **Home → Calendar opens a full-screen calendar.** The Calendar link under "This week" used to slide out the side menu with a small month. It now opens a big month that fills the
  screen: trained days are filled and name their workout (with +1 when you did two), today is outlined, the arrows or a swipe change month, **Today** jumps back, and the month's
  workouts, sets and volume sit at the bottom. Tap a trained day to open it in History. The small calendar in the side menu is still there.
- New test: `tests/bigcal.py` (24 checks).

**3.42.1**
- **The exercise picker opens on movements, and typing gives the normal list.** Open Add Exercise, Swap or Add to Program and you see every movement (Bench press, Incline
  press, Decline press, Squat, Curl...) under its muscle, with the count and the equipment each comes in. Tap one, narrow it with the equipment chips, pick. The muscle chips
  narrow the movements, a swap starts on the muscle of the exercise you are replacing, and the star marks movements you already do. As soon as you type, it is the usual list of
  what matches (3.42.0 had it the other way round).
- **Best ever (PR) box counts more.** It only looked at past workouts logged under the exact same name; it now counts the same exercise under any of its other names, and
  today's ticked sets are looked up the way Guided mode logs them, so a new best shows up right away as "New best today".
- New tests: `tests/picker.py` (15 checks) and `tests/bestmatch.py`; `equipment.py` and `opengym.py` follow the new opening view.

**3.42.0**
- **Exercise picker groups a broad search by movement.** Type "bench" in Add Exercise, Swap or Add to Program and, instead of one long list, you see
  movements: Bench press (flat), Incline press, Decline press, Chest fly and so on, each with its count and the equipment it comes in. Tap one, narrow it
  with the equipment chips (Barbell, Dumbbell, Smith machine, Cable...), and pick. A star marks a movement that has an exercise from your current program.
  It only groups when a search matches 10 or more exercises in 2 or more movements; a narrow search such as "incline bench press" stays a plain list, an empty
  search keeps the muscle chips, and **Show the full list** is always there. Nothing is added to a program by itself.
- New test: `tests/picker.py` (15 checks).

**3.41.1**
- **The bottom bar on an iPhone, fixed for the case in the new screenshot.** A friend's iPhone drew the tab bar (and the Guided screen) about a keyboard's
  height up, with the page showing under it. 3.27.1 already moves the bars back down when iOS leaves a gap after the keyboard closes, but it threw
  away any gap bigger than 60% of `innerHeight`, and in this case `innerHeight` was itself stuck short (524 of 852), so the real gap (328) was
  discarded as "too big to be real". The limit is now 60% of the whole screen height. Gaps over that are still ignored.
- `tests/iphonebars.py` has two new checks for it (19 in all).

**3.41.0**
- **Track effort (RPE), off until you switch it on.** Settings → Appearance → **Track effort (RPE)**. When it is on, every set row has a small
  effort box (6 to 10, in halves). The number is saved with the set and shows as @8 in History. Switching it off hides the boxes and keeps what you logged.
  (Until now RPE was left out on purpose; this keeps it out of the way unless you want it.)
- **The plate calculator draws the bar.** Above the list of plates it shows the bar with the plates on it, sized like real plates.
- **An optional evening look.** In the theme gallery, Day/night now has an optional **Evening look** and start time between the day and night
  ones, so the app can go morning, evening, late night. Leave it on None for the old two looks.
- New test: `tests/rpe.py` (17 checks). 3.40.0 and 3.41.0 were released together.

**3.40.0**
- **Hold a theme to peek at it.** In the theme gallery, hold a theme for a moment: the sheet fades away and you see the real screen in that look.
  Let go and your own look comes back. A normal tap still uses the theme.
- **A colour for one program.** Settings → Appearance → **Colour for this program** picks an accent that is used while that program is your current
  one (16 colours, or **Same as theme**). Your theme and its accent are not changed, and other programs keep the theme colour.
- The year heatmap already exists (Progress → Training year → **Year view**), so nothing new was added for it.
- New test: `tests/peek.py` (15 checks).

**3.39.0**
- **Reduce clutter (new, off by default).** Settings → Appearance has a **Reduce clutter** switch. When it is on, each exercise on the workout
  screen hides Bar path, Clips, Warm-up and Taken?. Nothing is deleted; switch it off and they come back.
- **More line icons.** The side menu, the ⋯ More sheet and the section headers on Progress and History use the same small line icons as the
  workout screen instead of emoji.
- **Machine decline press.** A machine decline press now shows the decline press machine; it was drawn with no machine at all.
- Gym mode already gives you huge weight and reps boxes, so there is no separate big-number mode.
- New test: `tests/calm.py` (10 checks).

**3.38.0**
- **The theme gallery is easier to look at.** The 26 group buttons in one long row are now four families: Top picks (Studio, Dark, Light), Colours,
  Nature & sky, and Fun, plus All and Mine. Pick a family and a smaller second row shows just its groups. The gallery opens on Top picks (35 themes)
  instead of all 422; **All** still shows every theme, and the search box still looks through all of them.
- **Outlines fixed.** Gym mode, Say a set and the Programs tool buttons (Create your own, Paste a program, Import a file, Share link, Guided
  mobility, Stretch routine, Steal a day, Playlist) had lost their outline on true black. They have a visible outline and a soft fill again.
- **A new PulseTrack theme, and it is the default for a new install.** Pewter (a silver grey that keeps button text readable) on true black, Spotlight effect, Big Shoulders font, round corners,
  filled cards, solid buttons, labelled tab bar, roomy rows. It is the first one in the Studio group. If you already have saved settings, nothing changes.
- **Settings are easier on the eyes.** The plain checkboxes (Gym mode, Say a set, and the other ones added later) are switches now, with more room
  per row, a clearer title and a softer, slightly larger description.
- Tests: `themes.py` and `morethemes.py` now click through the families; `studio.py` expects 15 Studio themes.

**3.37.0**
- **14 new Studio themes.** A new Studio group in the theme gallery (Appearance → Themes): Obsidian glass, Ember glow, Deep sea, Evergreen, Noir red, Aurora,
  Copper, Twilight, Rose dusk, Steel and Citrus grain (dark), and Paper and ink, Sage paper and Porcelain (light). Each one is a whole look: one calm accent,
  a quiet background, a font that suits it, and matching card, button and tab bar styles. They use the colours, backgrounds and fonts the app
  already had, so the readability checks cover them like any other theme.
- **Calmer workout screen.** Same idea as the Guided mode tidy: the emoji on Gym mode, Say a set, Guided, Taken?, Clips, Bar path, the rest
  timer, the note button and Warm-up are now small line icons that take the text colour, and the rest, note, Warm-up and Taken? buttons are
  quiet grey instead of green, amber and orange, so only the main actions stand out. The Pre-workout protocol row on Home and the Plateau card
  on Progress use line icons too.
- New test: `tests/studio.py` (8 checks).

**3.36.0**
- **Exercise drawings checked.** I looked at the drawing of every exercise (all 546 different pictures behind the 3,100 exercises) and fixed the ones
  that showed the wrong movement: hip extensions were drawn as overhead triceps extensions; ring, suspender and inverted rows were drawn as a
  standing bent-over row (you now hang under the bar or rings); a step-up with a knee raise was drawn on a captain's chair; bodyweight lying
  leg curls were drawn as a standing biceps curl; one-arm kettlebell swings were drawn as a stretch; and decline presses with a Smith bar, a
  cable or an EZ bar floated in the air (they lie on a decline bench now).
- New test: `tests/drawfix2.py` (37 checks).

**3.35.0**
- **One exercise with or without weight.** Russian Twists and Weighted Russian Twists are one exercise now, and so are the other
  eleven pairs (chest dips, push-ups, pull-ups, back extensions, chin-ups, triceps dips, bench dips, crunches, plank, sit-ups,
  decline sit-ups). Type 0 for your body or the weight you add. Your history, PRs and notes for both are merged on the phone.
  See [One exercise with or without weight](#one-exercise-with-or-without-weight-new-in-3350).
- Programs use the plain names, with "Add weight." in the note where the old name was the only hint. Ilhaan's 3 Day Split: Decline
  Sit-Ups. openGym's weighted twins of bodyweight exercises join their plain one.
- The library has 635 of PulseTrack's own exercises (12 fewer).
- New test: `tests/oneweighted.py` (28 checks). The tests that used "Weighted Decline Sit-Ups" use "Decline Sit-Ups".

**3.34.0**
- **AI coach.** Menu > AI coach: a chat that helps with anything and knows your training and body stats. It runs on your own API key
  (Anthropic, OpenAI or Google). It can suggest changes to your workout or program as cards with **Apply**; nothing changes until you
  tap it. See [AI coach](#ai-coach).
- **App tour.** Right after you agree to the Terms the first time, a tour shows how to get around, the main features and how to get an
  API key. Menu > App tour, or Settings > App > Show the app tour, shows it again.
- **Privacy Policy:** a new section, "AI coach, with your own key", and one sentence under Health information. The guide's own cloud
  section is unchanged, so its agreement still stands. You aren't asked to accept the whole policy again: the coach asks for its own
  agreement before anything is sent.
- New tests: `tests/coach.py` (65 checks, with stand-ins for the three services) and `tests/tour.py` (36 checks).

**3.33.0**
- **Wrapped is neater.** Every slide now has one plain look: the page colour, white words, and the numbers in your accent
  colour. No colour changes from slide to slide, no gradients, no emoji. Lists are plain rows with the number on the right. The
  boss fight and loot chest slides are gone, and the go-to lift slide lists your top three. The share picture matches.
- **Yearly Wrapped.** Your year as the same story: workouts, a month-by-month chart, weeks on goal and your longest run of weeks,
  what you moved, records and your biggest gains of the year, your top lifts and muscles, your training style, and a summary with
  a share picture. Play it from **Progress → History → Year in review** (any year), or from the Home banner in December and early
  January.
- New test: `tests/wrappedyear.py` (47 checks); `tests/wrapped.py` updated.

**3.32.1**
- **Guided mode on iPhone.** It scrolled a long way and **Log set** jumped up. **Log set** (with Cancel when you're changing
  a set) now sits in the bottom area with **Prev / Swap / Skip** and never moves; only the part above it scrolls. The rest timer
  card comes up right above that area instead of over it, and you can still scroll the weight and reps above the card. If the
  iPhone gets its screen size wrong after the keyboard (the iOS 26 bug from 3.27.1), Guided mode is laid over the part of the
  screen you can actually see. The workout behind no longer scrolls under your finger, and short screens (smaller iPhones, Safari
  with its bars) get a slightly tighter layout so more fits.
- New test: `tests/giphone.py` (15 checks).

**3.32.0**
- **Guided mode looks better.** The top (close, Exercise 3 of 8, the progress bar) stays put when you scroll. **Last time** and
  **Best ever** share one card, with smaller medal cells. The set chips and **− Set / + Set** share one row. Weight and reps sit
  together in one card, with the **2.5 / 5 / 7.5 / 10** steps on the Weight line. The − and + buttons are as tall as the boxes and
  drawn as matching line icons (in some fonts the minus came out as a thick bar next to a thin plus), and so are Close, Prev, Swap,
  Skip and the tick on **Log set**. On a typical phone it all fits on one screen. The superset screen gets the same top, icons and steps.
- New test: `tests/glook.py` (25 checks).

**3.31.0**
- **The Exercise Library is easier on the eyes.** It was a wall of identical boxes, and only the first 300 of them showed. Now:
  muscle chips under the search (All, Logged, Chest, Back, Legs ...) with how many each has; **Your lifts** first, strongest first,
  with your estimated 1RM and last top set (six, then **Show all**); then every exercise A to Z under letter headings, one quiet
  line each with the muscle on the right. Pick a muscle and the right side shows the equipment instead; a lift you've logged shows
  your 1RM. **Logged** replaces the "Only show exercises with logged data" box, and **+ Create your own** sits next to the count.
- **Drawings fixed.** Incline presses (dumbbell and barbell) started with the weight behind your head and brought it down on your
  face; now the arms go straight up over your chest and the weight comes down to your upper chest. Decline presses come down to the
  lower chest. Overhead presses (dumbbell, Smith, machine) no longer swing the arm back behind your head halfway up. With a bar on
  your back (squats, good mornings, lunges, calf raises) the elbows point down, not up past your head. Dips keep your feet off the
  floor. **Behind-The-Back Barbell Wrist Curls** has its own drawing (standing, bar behind your thighs), and **Weighted Decline
  Sit-Ups** are on the decline bench.
- **No more XP on the workout screen.** The bar over your workout ("3 / 24 sets") still counted up "+59 XP" even though XP and the
  other rewards were taken out in 3.2.0. It's gone: the bar shows the sets you've done, the progress bar and the 🎯 Guided button.
- New tests: `tests/library.py` (29 checks), `tests/drawfix.py` (32 checks), `tests/noxp.py` (8 checks); `tests/plain.py` now
  checks the library too.

**3.30.0**
- **Your best sets, right where you lift.** Every exercise you've done before shows your top 3: the best set from each workout,
  strongest first, with 🥇 🥈 🥉. "Strongest" is the same as for PRs (estimated 1-rep max, so 145×10 beats 150×8), and warm-ups don't
  count. On the workout card it's a short row under the exercise (`Best 🥇145×10 🥈140×10 🥉135×10`). In Guided mode it's a "Best ever"
  box under "Last time" with the date of each. On the superset screen it's your top one.
- **Today counts too.** A set you tick today shows up with a green "today". If it beats all your old ones, it says **New best**.
- Exercises you've never logged, or ones logged in minutes or distance, show nothing.
- In light mode the gold and green are darker so they're easy to read.
- New test: `tests/bestsets.py` (19 checks).

**3.29.0**
- **Change a set you already logged, in Guided mode.** Tap a done set (✓ 140×10) and the weight and reps boxes show what you logged,
  with "Changing set 1", **Save set 1** and **Cancel**. Save puts the new numbers on that set and it stays done, just like changing a
  ticked set on the workout card; nothing else gets logged. Tap the set again, tap Cancel, or move to another exercise to go back.
  On the superset screen, tapping a done round (R1) does the same for the whole round.
- New test: `tests/gedit.py` (18 checks).

**3.28.0**
- **Pick how much − and + change the weight in Guided mode.** A little row of **2.5 · 5 · 7.5 · 10** (lb) sits between the Weight
  label and its − / + buttons. Tap one and it lights up; + then adds that much and − takes that much off (from the grey ghost number
  too). It starts on 5, what − / + did before, and remembers your pick. In kg the row is 1.25 · 2.5 · 5 · 10, and each unit keeps its
  own pick. Reps still go up and down by 1. The superset screen has the row in each weight box (one pick for both).
- New test: `tests/gstep.py` (21 checks).
- Test fix: `tests/wrapped.py` failed in the first days of a month whose last week began the month before. Monthly Wrapped rightly leaves out a week that's still going (and not on goal yet), and the test now does too.

**3.27.1**
- **The bottom bars stay at the bottom on an iPhone.** On iOS 26, after typing a weight, the tab bar and the Finish Workout bar could
  sit in the middle of the screen and slide around while scrolling through the exercises. This is an iPhone bug (WebKit bug 297779):
  after the keyboard closes, the part of the page you see no longer lines up with where the phone pins bottom bars. PulseTrack now
  measures that gap and moves the bars back by exactly that much (the rest timer too). Normally the gap is 0 and nothing moves. It only
  acts on iPhone and iPad, not while you type or pinch-zoom, and waits 150 ms so Safari's toolbar sliding doesn't make the bars jump.
- New test: `tests/iphonebars.py` (17 checks; it fakes the iPhone's numbers, since a computer's browser can't have this bug).
- Test fix: `tests/muscles.py` failed on Sundays (its workouts from 1-3 days ago fell in last week). They're now from a few minutes ago.

**3.27.0**
- **Protection against hacking.** The page now only runs its own code (a Content-Security-Policy: each of its scripts is allowed by
  its exact fingerprint). Text that comes in from outside (a shared program or workout link, a backup file, a code a friend sends) can
  never run as a program, even if it's written to look like one. Before this, a booby-trapped reps text, weight or set tag in a shared
  program or backup could run code on the workout screen. Those are now shown as plain text too.
- **Shared links keep only safe characters in ids.** Names and notes already lost `<` and `>`. Now the hidden ids and types in a shared
  program or workout link keep only letters, digits, `_` and `-`.
- **No more loading PulseTrack inside another website.** A site could have put the app in an invisible frame over its own page to trick
  your taps. Inside another site's frame the app now hides itself and shows a link that opens it on its own.
- **Links don't tell other sites where you came from**, and the app loads no pictures from other sites.
- **Fixes from going through every screen** (every button on every screen, with normal data, with an empty app, and with booby-trapped
  text, at 360 and 390 px wide):
  - On the workout screen, "3 Sets × 6-8" no longer squeezes into a narrow column of four lines next to Form tips, Clips and Bar path.
    The links move to the next line instead.
  - The reps box fits a target like "10-12" (it showed "10-").
  - Goal physique (Body): the Age and Height boxes were unstyled and ran off the right edge of the sheet. They now sit side by side
    like the other boxes.
  - Opening the workout screen with no program or day picked (a fresh app, or a coach tip's Start button) left a blank screen with an
    error. It now goes to the program or day list and says what to pick. Picking an exercise with no day open says so too.
  - A very long word with no spaces in an exercise or day name no longer pushes the workout and day screens sideways.
- New: `docs/SECURITY.md` (what protects each way in) and `tests/security.py` (27 checks).

**3.26.0**
- **Vertical preacher curls, bar and dumbbell kept apart.** On Day 15, 31, 47 and 63, "Preacher Curls (Dumbbell/Bar)" is now **Vertical Preacher Curls (Bar)**. **Vertical Preacher Curls (Dumbbell)** is its own exercise with its own history and last-time weights. It's the first swap offered when you tap Swap on the bar version.
- **The drawing shows it the way you do it:** standing behind the upright side of the preacher pad, chest on the pad, upper arms hanging straight down its front while you curl. The Equipment section shows the upright pad on its post. Plain preacher curls still sit at the slanted pad.
- **The copy on your phone is changed once:** sets you already ticked move with the exercise. Your swaps, removals and notes stay. Your preacher curl workouts from this split move to the bar version, along with last time's weights, note, PRs and rest time. The dumbbell version starts fresh.
- New test: `tests/verticalpreacher.py` (30 checks).

**3.25.0**
- **Cable Wrist Curls on the Shoulders & Arms days.** On Day 15, 31, 47 and 63, the last exercise (EZ-Bar Curls since 3.24.0) is now **Cable Wrist Curls**, 3 sets of 15-20 with 45 s rest. They're the same wrist curls as on Day 3, so last time's weights carry over.
- **Preacher Curls (Dumbbell/Bar).** On the same days, Preacher Curls is now called **Preacher Curls (Dumbbell/Bar)**, so it's easy to tell apart from Machine Preacher Curls. The line under it is gone. It has its own name in the exercise list. Your past workouts of it from this split move to the new name, along with last time's weights, your note, PRs and rest time.
- **Every lift in Ilhaan's 3 Day Split is 3 sets.** Everything that had 4 sets now has 3, including Lat Pulldown, Squat, Leg Press, Deadlift, the presses, shrugs and wrist curls. The ab exercises on the Core & Cardio days stay at 5 sets. Other programs are unchanged.
- **The copy on your phone is changed once:** sets you already ticked move with the exercise. If you had swapped or removed it, your swap or removal stays (it now puts back the new exercise). A note you wrote yourself stays. 4 sets become 3 everywhere in the split, including on exercises you added yourself. A 4th set you already ticked stays logged. Workouts from other programs keep "Preacher Curls".
- New test: `tests/threesets.py` (42 checks).

**3.24.0**
- **Shoulders & Arms curls (Day 15, 31, 47 and 63).** Preacher Curls now says **Dumbbell/bar.** under it instead of "Vertical pad." It's still the same exercise, so its history and last-time weights stay with it. **EZ-Bar Reverse Curls** is now **EZ-Bar Curls**, 3 sets instead of 4, with the same 15 reps and 45 s rest.
- **The copy on your phone is changed once:** sets you already ticked on the reverse curls move to the EZ-bar curls. If you had swapped or removed the reverse curls, your swap or removal stays (it now puts back EZ-Bar Curls). A note you wrote yourself on Preacher Curls is kept, and so is a set count you changed yourself. Past workouts with the reverse curls are left as you logged them.
- New test: `tests/sharmscurl.py` (17 checks).

**3.23.0**
- **Guided mode: the weight is a ghost value.** The weight box now starts empty with a grey number in it: your last set today, or that set last time. Just type your weight and it replaces the grey number, with no deleting first. Tap Log without typing and it logs the grey number, the same as ✓ on an empty set in the workout. −/+ start from the grey number. A weight you already typed for that set in the workout shows as a normal number. It works the same on the superset screen. Reps are filled in as before.
- New test: `tests/ghostweight.py` (15 checks).

**3.22.1**
- **Bench Press and Squat counters use whichever is stronger.** The Bench Press counter on Home counts the barbell bench press or the Smith Machine Flat Press, whichever is heavier. The Squat counter does the same with the barbell back squat and the Smith machine squat. Before, they also counted decline and close-grip bench, front squats and hack squats, so a different lift could end up on the counter. Tap a counter to see which lift it's showing. The Strength level card, lift ranks and badges already counted these same two lifts.
- New test: `tests/benchcount.py` (9 checks).

**3.22.0**
- **Your split uses the cable row you already do.** Day 13, 29, 45 and 61 of Ilhaan's 3 Day Split had Neutral-Grip Seated Cable Row. They now have **Cable Seated Rows (Wide Bar)**, the row already on Day 5, 21, 37 and 53, with the same 3 sets of 10-12 and 75 s rest, so last time's weight carries over. Every other exercise in the split is already one you do.
- **The copy on your phone is changed once:** sets you already ticked on that row move with it. If you had swapped it for something else, your swap stays; if you had removed it, it stays removed. Past workouts with the neutral-grip row are left as you logged them.
- New test: `tests/widerow.py` (20 checks).

**3.21.1**
- **Flyes move the right way.** Seen from the side, a lying or incline fly looked like the arm swinging down past the bench towards your head, like a pullover. Dumbbell and cable flyes on a flat or incline bench are now shown from above, lying on the bench: arms out wide, then the weights come together over your chest.
- **Reverse flyes:** cable rear delt flyes and the reverse pec deck start with your hands in front at shoulder height and open straight out to the sides. Before, they started at your belly and the arms could swing up over your head. The cables cross on the cable crossover, and the reverse pec deck plays on the pec deck. Bent-over dumbbell reverse flyes stay as they were.
- New test: `tests/flyes.py` (25 checks).

**3.21.0**
- **The machines match the drawings now.** The machine demos were redone so the figure uses each machine the way you do:
  - **Lat pulldown:** you sit facing the weight stack with the roller pads on your thighs and pull the bar from overhead to your upper chest. Before, the figure faced away from the stack with the pad behind its back.
  - **Leg press:** the 45° leg press has a real 45° sled with the foot plate square to it, so your feet stay flat on the plate as it slides up the rails. The seated leg press plate now meets your feet and slides away on a rail.
  - **Glute kickbacks:** a new drawing of the standing glute kickback machine (the kind LA Fitness has). You stand on the platform with your chest and forearms on the pads and push the foot plate back and up. Your program's Glute Kickbacks use it, with steps for the machine.
  - **Plate-loaded presses** (Hammer Strength chest, incline, decline and shoulder press): the plates sit behind the back pad instead of on the head.
  - **Rows:** on the Hammer Strength row and the machine row, the chest pad is on your chest.
  - **Assisted pull-up:** you kneel on the pad and it pushes you up.
  - **Calf machine:** the balls of your feet stay on the edge of the block and the pad sits on your shoulders.
  - **Also:** pull-ups finish with your elbows down, the machine shoulder press handles hang from the machine, and EZ-bar preacher curls have smaller plates that don't cover your face. Jacob's Ladder is no longer drawn on a treadmill.
- New test: `tests/machinefit.py` (31 checks).

**3.20.0**
- **The machines are in the demos.** An exercise done on a machine now plays its demo on the same machine the Equipment section draws, about 600 exercises on 45 machines:
  - **Where you sit or stand:** the figure sits on the seat, lies on the bench or stands on the platform, at the same size in every picture.
  - **What moves:** the handles, levers, pads, cables and sleds follow the hands or feet. The weight stack and plates stay with the lever.
  - **Covered:** chest, shoulder and plate-loaded presses, pulldowns and rows, leg extension and leg curls, both leg presses, calf raises, curl and triceps machines, the pec deck, lateral raise and hip machines, cable crossover and the cable station, benches and bench stations, dips and the captain's chair, pull-ups (also assisted), back extension, sit-up bench, ab crunch machine, and the cardio machines (treadmill, bike, rower, arm bike, stair climber).
  - **Still the plain drawing:** free weights, bodyweight moves, the Smith machine and squat rack (the Equipment section draws those from the front), the elliptical, and a few moves that don't read well on a side view of the machine (reverse fly on the pec deck or cables, one-arm rows, cable lateral raises, cable kickbacks, overhead cable extensions, plate-loaded shrugs).
- New test: `tests/machinedemo.py` (16 checks).

**3.19.0**
- **Every exercise moves.** Step by step now plays a demo for all of them, about 3,100 exercises:
  - **Moves** (curls, presses, squats, rows …) go from Start to Halfway and back, as before.
  - **Cardio and crawls loop:** running and the treadmill, walking, the bikes (the pedals go round), the arm bike (the handles turn), the stair climber, swimming, sled pushes, bear crawls and jump rope.
  - **Holds** (planks, side planks, wall sits, dead hangs, stretches) stay still with a **Hold · 0:07** timer counting the seconds, so you can see it's a position to hold.
  - **Exercises with their own pictures** (bench press, squat, deadlift and the other built-in guides) play the drawn figure too. **Pause** shows their own step pictures with the arrows.
- The arm bike's wheel is now within reach of the hands.
- New test: `tests/demos.py` (14 checks). `tests/moving.py` now expects the Play button on exercises with their own pictures.

**3.18.0**
- **Total reps for abs, no counter.** 3.17.0's Count reps sheet is gone: you log the sets as usual (in Guided mode or on the card). Each ab exercise done for reps now shows its running total right under its name: **Total: 95 of 200-300 reps · 2 of 5 sets**, with a bar. The goal is what the sets add up to (5 sets of 40-60 = 200-300), and the number turns green once you're in it. Guided mode shows the same line at the top.
- **No more broken elbows or knees in the drawings.** Some figures had an elbow or knee bending backwards: push-ups and planks, mountain climbers, bench and overhead presses, rows, the support arm of one-arm rows, the back knee of lunges. In the moving drawings, some arms also kinked backwards halfway through a curl or a press.
  - Elbows and knees now only bend the way real joints do.
  - The moving drawings bend each joint from one picture to the next, so a curl folds the forearm forward all the way up.
  - A fully folded arm (hands behind your head, the end of a face pull) is kept as drawn, because from the side it shows an elbow out to the side.
  - Face pulls now slide the elbows out to the sides instead of swinging the arm over the head.
- New tests: `tests/abtotal.py` (16 checks) and `tests/joints.py` (8 checks: every movement and kit an exercise uses, in both pictures and every in-between pose). `tests/repcounter.py` is gone with the counter.

**3.17.0**
- **Count reps for abs.** Every ab exercise you do for reps has a **Count reps** button on its workout card. On the Core & Cardio days that's the decline sit-ups, captain's chair leg raises and Russian twists. Planks and other holds don't get one.
  - The sheet shows the exercise moving and a big number. Tap the number for each rep, and the drawing does one rep with you.
  - **Pace me** counts for you: the drawing does a rep every 3, 2 or 1.5 seconds (Slow, Steady, Quick) and the number goes up. Do your reps with it.
  - It says the count out loud (turn that off with **Say the count out loud**). The phone buzzes when you reach your goal (40 of 40-60) and again at the top of it.
  - **−1** fixes a miscount, and **Start over** goes back to 0.
  - **Save set** puts the count in the next set that isn't ticked and ticks it, so the rest timer starts as usual.
  - The screen stays on while the counter is open.
- New test: `tests/repcounter.py` (29 checks).

**3.16.0**
- **Phone shortcuts.** On Android, touch and hold PulseTrack's icon on your home screen. You get **Start workout** (opens your next workout), **Log a set** (opens it at the next set to fill in, marked with a green outline) and **Today**.
  - They work offline too.
  - Chrome adds them when it next updates the installed app. It checks at most once a day, and builds the update when the app is closed and the phone is charging on Wi-Fi.
  - Each shortcut shows the PulseTrack logo, kept tiny (1 KB) so installing keeps working.
  - iPhones don't offer shortcuts for web apps. Use **Today** in the side menu instead.
- **Today.** A short screen in the side menu, right under Home. It shows:
  - what you finished today;
  - your next workout (with its date if you set a start date), how many exercises, about how long it takes and the first few exercises;
  - **Start workout**, or **Continue workout** with how many sets are done, and **Log a set**;
  - this week against your weekly goal;
  - buttons for Cardio & Sports and an Empty workout.
- New test: `tests/shortcuts.py` (33 checks).

**3.15.0**
- **A start date for the 64 days.** Open Ilhaan's 3 Day Split (its list of days) and tap **Set a start date**. Pick the day you started Day 1 (or will start it). Every day then shows its date ("Day 9 · Tue, Nov 24"), and today's day says **Today**.
  - The picker starts on the date that makes your Up next day today, so most of the time you just tap **Save start date**.
  - A box above the days says when you started and the date of Day 64. It also says whether you're on your dates, or how many days behind or ahead you are.
  - When you're behind or ahead, **Move the dates to match** lines them up with today. Moving the dates never changes which days are done.
  - Home says when your next day is due: "Day 5 of 64 · Today".
  - **Change** picks another date, and **Remove the dates** takes them off. The dates are only a plan: your logs, History and records stay as they are.
- New test: `tests/startdate.py` (28 checks).

**3.14.0**
- **Lift goals with a date.** Progress → Strength → Lift goals: pick a lift, a weight, the reps (225 lb for 1, or 185 for 5) and, if you like, a date ("by March 1").
  - The bar shows how close your best estimated one-rep max is. For more than one rep, the goal counts as its estimated one-rep max, and the sheet says which number that is.
  - With a date it tells you the pace you need ("+3.1 lb a week") and the pace you're on from your last 12 weeks ("+4.7 lb a week"), then **on track**, or **behind** with when you'd get there at this pace. When the date has passed, it says so.
  - Goals now have **Edit** next to **Remove**.
  - Each exercise's own sheet shows its goal and progress, or **Set a goal** once you've logged it.
  - Switching between lb and kg converts your goals too (before, they kept the old number).
- New test: `tests/goals.py` (26 checks).

**3.13.0**
- **Moving drawings.** In Step by step, a drawn exercise now plays its move: from Start to Halfway and back, in a loop.
  - The in-between poses turn each joint, so arms and legs keep their length and the bar stays in your hands.
  - **Pause** shows each step's own picture with its arrows. **Play the move** starts it again, and your choice is kept on this phone.
  - If your phone is set to reduce motion, it starts paused.
  - Held positions, running machines and the exercises with their own pictures (bench press, squat ...) don't move.
- **Stars in more places.** A program's own screen (its list of days) has a star next to Reset All Days. Home shows **Starred plans** right under your current program: tap one to open it. The current one says "Current" and its next day.
- **Rest timer on iPhone.** While you type a set on an iPhone or iPad, the floating rest timer used to slide up the screen with the keyboard, like the Finish bar did. It now hides while you type, and the countdown shows on the exercise card you're typing in instead. It floats again when the keyboard closes. Other phones are unchanged.
- **The name on the machine.** Each exercise's Equipment section has **Add the name on the machine**. Type the name printed on the machine at your gym ("Hammer Strength Iso-Lateral Leg Press"). It shows for every exercise on that machine and in the section's title. Searching the exercise list for it finds those exercises.
- New test: `tests/moving.py` (18 checks). `tests/starred.py` (stars on the program screen and Home), `tests/iphonebar.py` (the rest timer while typing) and `tests/machines.py` (machine names) have new checks. `tests/steps.py` and `tests/drawings.py` pause the moving drawing, since they check each step's own picture.

**3.12.0**
- **Clearer drawings for every exercise.** The figure in Step by step is now a body, not a stick figure:
  - The arms and legs are thicker near the body and taper towards the hands and feet. There's a torso with a chest and a back, a head with an eye and a nose (so you can see which way you're facing), and hands and shoes.
  - Every part has a thin dark outline. That keeps an arm in front of the body easy to see, as in a curl or a press. The far arm and leg are a darker grey behind.
  - **The muscles the exercise works are filled in your theme's colour** on the drawing: the main muscles strong, the helping ones lighter. A curl lights up the upper arm, a bench press the chest, a squat the thighs, a calf stretch the calf.
  - Each picture says **Start** or **Halfway** (where you turn round and come back). A position you hold says **Hold**.
  - The plates on a barbell are see-through, so they no longer hide the body behind them.
  - The upper arm is a little longer, so a straight arm reaches mid-thigh like a real one.
- **Drawings fixed after checking every one:**
  - The deadlift starts with the hips above the knees, not in a squat.
  - The upright row lifts the elbows above the hands.
  - Dumbbell reverse flys are drawn bent over.
  - The calf, quad and hip flexor stretches show the stretched leg in front.
  - The L-sit is on low parallettes.
  - The cable side bend has the free hand on the hip.
- **Every exercise has a drawing now** (all 3,137). New drawings: grip squeezes, neck curls, neck extensions, side neck raises, battle ropes, sled push and pull, swimming, shadow boxing, heavy bag and crucifix extensions. The last odd ones (ab coaster, bottoms up, kick outs, scapular squeezes ...) use the closest movement.
- **Muscles worked for every exercise.** "Muscles worked" used to have muscles for only a few exercises. Now every one shows the body figure with its main and helping muscles.
  - The muscles are worked out from the kind of movement (a flat press, a squat, a row ...) and adjusted for words in the name: close-grip moves work onto the triceps, incline onto the upper chest, sumo onto the inner thighs, hammer curls onto the brachialis.
  - They're checked against the exercise's main muscle in the list.
  - Stretches say **Muscles stretched**. Foam rolling says **Muscles it works on**.
  - They're marked "Estimated from how the movement works, not measured in a study". The exercises with muscles from studies keep those.
  - An exercise you named yourself gets muscles from the words in its name.
  - The guide's "how do I do ..." answers now say which muscles it works too.
- New test: `tests/allmuscles.py` (24 checks). It covers:
  - every exercise has its muscles, with a main muscle that matches the exercise list, plus 42 spot checks;
  - the section in the sheet, and stretches;
  - every exercise has a drawing; the 26 that had none get the right one;
  - every movement with every kit draws a valid, outlined figure inside its frame;
  - the Start / Halfway / Hold labels, the eye, and the filled muscles in the theme's colour;
  - the fixed poses;
  - the guide's answer, the design audit at 360px, and nothing downloaded.
- `tests/drawings.py`, `tests/muscles.py` and `tests/steps.py` were updated: the four exercises that had no drawing on purpose now have one, and every exercise shows muscles.

**3.11.1**
- **The Finish Workout bar stays at the bottom on an iPhone.** On an iPhone the page doesn't get shorter when the keyboard opens. So while you typed a set and scrolled, the bar slid up with the page and ended up in the middle of the screen. On iPhone and iPad the bar now hides while the keyboard is up and comes back when you tap Done or tap away, the way the bottom tab bar already did. Other phones are unchanged.
- New test: `tests/iphonebar.py` (13 checks, on an emulated iPhone 13 and Pixel 7).

**3.11.0**
- **Star programs.** Every program in the Programs list has a star. Tap it and the program moves to a **Starred** group at the top of the list, which starts open. Tap it again to take the star off.
  - A **Starred** filter chip shows only your starred programs, with how many there are.
  - The row's **...** button has **Star it** / **Remove star** too.
  - Tapping the star never opens the program. Your current program can be starred and still shows **Current**.
  - Stars are kept in the app's settings, so they stay after closing the app and are in backups.
- The guide knows about it ("star a program", "favorite program").
- Tests now wait for the app's one-time start-up clean-ups to finish before they begin (`tests/common.py`). On a busy machine `nodips.py` and `split64.py` could start too early and have a clean-up undo their set-up.
- New test: `tests/starred.py` (23 checks: a star on every row, starring from the row and from the ... sheet, the Starred group on top with each program in exactly one group, the Starred chip and its count, after a reload, taking the stars off, the empty Starred message, the design audit at 360px).

**3.10.1**
- **Machine Bicep Curl** is now its own exercise: the seated bicep curl machine. Search "machine bicep curl" or "seated machine bicep curl" and it comes up first, with its own form tips, the biceps curl machine under Equipment and a seated drawing under Step by step.
  - Those names used to point to Machine Preacher Curls. They now point to Machine Bicep Curl, so it's no longer logged as Machine Preacher Curls. Machine Preacher Curls is unchanged, and so are your program and its history.
- `tests/machines.py` checks it (31 checks).

**3.10.0**
- **See the machine.** Every exercise's sheet now starts with **Equipment**: a drawing of the machine, bench, rack, bar or cardio machine it uses, its name ("45° leg press (plate-loaded)", "Pec deck (fly / rear delt machine)") and **how to spot it** ("A low reclined seat facing a sled on angled rails; you push the foot plate up the rails"). When it needs more than one thing it says so ("Adjustable bench with dumbbells").
  - **79 kinds of equipment**, drawn by the app in the same style as the exercise drawings:
    - **Pin-loaded machines:** chest press, pec deck, shoulder press, lateral raise, biceps curl, triceps, leg extension, seated and lying leg curl, seated leg press, hip abductor/adductor, glute, ab crunch, rotary torso, back extension, standing calf, assisted pull-up, row.
    - **Plate-loaded machines:** chest, incline and decline press, shoulder press, high row, low row, pulldown, T-bar row, 45° leg press, hack squat, seated calf.
    - **Cables:** cable column, crossover, lat pulldown, seated cable row.
    - **Benches and racks:** flat, adjustable and decline benches, bench press stations (flat, incline, decline), preacher bench, sit-up bench, back extension bench, captain's chair, dip bars, squat rack, Smith machine, pull-up bar.
    - **Free weights and small kit:** dumbbells, barbell, EZ bar, kettlebell, plate, landmine, medicine and stability balls, bands, suspension straps, ab wheel, foam roller, jump rope, plyo box, battle ropes, sled.
    - **Cardio:** treadmill, elliptical, upright, spin, recumbent and air bikes, stair climber, rower, SkiErg, arm bike, climber.
  - **All 3,136 exercises** show their equipment ("No equipment" with a mat for floor work). A name of your own works too ("My Hammer Strength Chest Press" gets the plate-loaded chest press).
- **Notes for LA Fitness.** Settings > Gyms & Equipment > **Machine notes for: LA Fitness** adds a line under each machine on what it usually is there: Hammer Strength plate-loaded machines, Life Fitness, Matrix or Star Trac pin-loaded machines, dumbbells up to about 120 lb, preloaded EZ and straight bars, bench press stations, Concept2 rowers and Keiser bikes in the cycling studio. Every note ends "Clubs differ, so yours may look a little different." It turns on by itself if the gym you train at is named "LA Fitness", until you pick one. (From a published comparison of LA Fitness and Life Time, powerliftingtechnique.com, and LA Fitness's amenities page.)
- **Add a photo of it at your gym.** Take a photo of the real machine and it replaces the drawing, for every exercise on that machine (a photo of the leg press shows on Leg Press and Leg Press Calf Raise). **My photo / Drawing** switches between them, and **Remove my photo** deletes it. Photos stay on this phone, shrunk to a small JPEG, like step photos (not in backups).
- **No pictures from other sites.** The drawings are original line drawings made by the app, with no logos or brand names in them; no photos of LA Fitness's or any maker's machines are used or downloaded. Under each one: "Drawing: PulseTrack, original drawing made by the app (not a photo of a real machine)".
- The guide knows about it ("what does the machine look like", "la fitness").
- New test: `tests/machines.py` (30 checks: every drawing is a valid picture inside its frame with no images or links, all 3,136 exercises map to equipment, 66 spot checks, the Equipment section, the LA Fitness note on and off, a gym named LA Fitness, a photo added, shared by another exercise on the same machine and removed, the design audit at 360px, nothing downloaded).

**3.9.0**
- **More accurate drawings for PulseTrack's own exercises.** All 644 were checked one by one, and their drawings now show the actual exercise rather than a near match.
  - **Looked up by exact name first:** 181 of them are now matched by exact name to the right movement and kit. The rest already matched correctly by their words.
  - **Wrong movements fixed:**
    - Cable Curls (Straight Bar) and Straight Bar Pushdown were drawn as T-bar rows ("Straigh**t Bar**").
    - Wall Sit had a barbell on the back.
    - Neck Crunches were ab crunches.
    - Waiter Curls were a carry.
    - Snatch-Grip Deadlift had the bar overhead.
    - Toes-to-Bar held a barbell.
    - SkiErg was a rowing machine.
    - Stairmaster was running.
  - **76 new movements**, so exercises stop borrowing a near match:
    - **Calves and legs:** seated calf raise, tibialis raise, Nordic and reverse Nordic, standing leg curl, slider and ball leg curls, pistol, sissy squat, side lunge, single-leg RDL, wall sit, deep squat hold.
    - **Push-up variations:** incline, decline and knee push-ups, handstand and pike push-ups, floor press.
    - **Rows:** chest-supported row, one-arm bench row, renegade row.
    - **Curls:** incline, spider, concentration and seated curls, high cable curl.
    - **Core:** reverse hyper, hollow hold, reverse plank, L-sit, bear crawl, knee tucks, Pallof press, standing and landmine twists.
    - **Shoulders and carries:** Y-raise, external rotation, overhead carry.
    - **Hangs and cardio:** dead hang, burpee, jumping jack, stair climber, arm bike.
    - **Stretches:** a real pose for each: child's pose, cat-cow, hamstring, calf, hip flexor, quad, pigeon, doorway chest, cross-body and triceps stretches, knee to chest, lying twist, world's greatest stretch, wall slides, foam rolling, thoracic rotations, leg swings, inchworms.
    - **Better drawings for:** lying fly (from the side now), Russian twist (a V-sit from the side), running, walking and the exercise bike.
  - **The right kit, held the right way:**
    - A pushdown, pulldown, cable row, face pull or cable fly always shows the cable (the V-Bar Pushdown showed a barbell plate).
    - Barbell and Smith lunges, split squats, step-ups and calf raises carry the bar on the back.
    - Dumbbell squats hold the weights at the sides.
    - A bodyweight squat reaches forward instead of holding an invisible bar.
    - Hack and pendulum squats have the back pad.
    - Weighted crunches hold the plate on the chest.
    - Ring dips hang from the straps.
    - Cable chest presses, overhead extensions and lying extensions pull from behind.
    - The Smith machine rail is drawn behind the body.
- **Step by step shows the finish picture at the right step.** In movements that go down first (bench press, push-ups, Nordic curls, handstand push-ups), a step starting with "Lower ..." showed the start picture again, so the finish was never shown. Now a step that starts with the movement's own word shows the finish, and one that starts with the way back ("Lower" in a curl) shows the start.
- **openGym exercises benefit too:** the new movements also match their names (for example 22 single-leg squats now show a pistol squat, and 14 single-leg deadlifts a single-leg RDL), and a few rules were tightened ("t-bar" no longer matches inside "straight bar"). 3,091 of the 3,136 exercises have a picture (98.6%), drawn from 158 kinds of movement.
- **No drawing on purpose (18 of PulseTrack's own):** grip, neck, battle ropes, sleds, boxing, swimming, 90/90 hip switches and a few unusual ones, where a generic figure would mislead. They keep "No picture yet" and Add my photo.
- `tests/drawings.py` now has 31 checks, including 98 spot checks of movement and kit, a check that every exact name is one of PulseTrack's own exercises, and checks for the bar on the back, the weights at the sides, the rail behind the body and which picture a "Lower ..." step gets.

**3.8.0**
- **A drawing for almost every exercise.** Step by step now shows a picture for 3,094 of the 3,136 exercises in the app (98.7%), not just the 6 with hand-made guides. The app draws them itself: one line figure with the same proportions every time, posed for the kind of movement (82 kinds: flat, incline and decline presses, squats, deadlifts, rows, pulldowns, curls, raises, lunges, hip thrusts, planks, crunches, cardio machines and more) and holding the right kit (barbell, dumbbells, kettlebell, cable, machine, Smith machine, band, suspension straps, landmine, ball).
  - **Two pictures per movement:** where you start and where you finish, with an arrow for the movement ("lower", "press up", "pull"). The first step shows the start; steps that begin with "Lower" or "Return" show the start again; the rest show the finish.
  - **The kit comes from the exercise's name** ("Cable Lateral Raises" gets a cable from a low pulley), then from openGym's equipment field, then from the movement's usual kit.
  - **Same as the hand-made ones:** **Add my photo** on every step, **Move arrows**, **Reset arrows**. Under each picture: "Drawing: PulseTrack, original drawing made by the app for this kind of movement (incline press)".
  - **Free and offline:** nothing is downloaded and no image service is used. The drawings are made on the phone, so they work offline and cost nothing.
  - **No drawing on purpose (42):** grip, neck, battle-rope, sled, boxing and swimming work, where a generic figure would mislead. They keep "No picture yet" and Add my photo.
  - The 6 hand-made guides (Bench Press, Squat, Romanian Deadlift (RDL), Lat Pulldown, Seated Cable Row, Push-Ups) keep their own drawings.
- **The guide** now offers "See the steps with pictures" for every exercise with a drawing.
- **`python3 tools/validate_guides.py`** reports pictures too: how many exercises have a picture (their own or the app's) and which have none. It reads the very same matching rules as the app, so the report and the phone always agree.
- New test: `tests/drawings.py` (24 checks: every movement draws inside the frame, the app and the report agree on all 3,136 exercises, 63 spot checks of movement and kit, and Step by step with the drawings). `tests/steps.py` now checks the placeholder on an exercise that gets no drawing (Hand Gripper Squeezes).

**3.7.0**
- **The guide can use a cloud AI service with your own API key (optional, off unless you turn it on).** Settings > Guide has a third choice, **Cloud AI (your key)**: Anthropic (Claude), OpenAI or Google (Gemini). The app comes with no key: you paste one from your own account with that service, and the service charges your account.
  - **You agree first.** Picking it opens the Privacy Policy's new section, word for word, with **I have read this and agree**. Until you tick it and tap **Turn on**, nothing changes. **What is sent** in the same place shows the section again. If that section of the policy ever changes, the option turns itself off until you agree to the new text.
  - **What is sent:** the same as for Ollama, only when you press Enter or tap a question, straight from your phone to the service (no server of ours in between). Questions about pain, injuries, medicine or doses are never sent.
  - **What was sent** under every answer that used the service shows the exact text that went out (never your key).
  - **Your key** stays on this phone, in its own storage outside the backup file; the screen shows only its last 4 characters. **Forget key** deletes every key and switches the guide back to On this phone.
  - **Models:** Anthropic starts with `claude-haiku-5-5`, OpenAI with `gpt-5-mini`, Google with `gemini-3.5-flash-lite` (small, cheap ones). You can type another.
  - There is no Find models or Test connection button for these services, because the Privacy Policy says a request is sent only when you ask a question. If something is wrong, the phone answers and says why: "Google didn't answer (it refused the API key), so this answer is from the phone."
- **The Privacy Policy has the new section** (exactly the text approved for it) and three small additions: a line under "In short", one under "Health information" and one under "Deleting your data". You aren't asked to accept the whole policy again, because the cloud option asks for its own agreement before anything is sent.
- The legal pages can now show a list inside a list (the build's Markdown handles indented lines). The Terms and the rest of the Privacy Policy come out exactly as before.
- New test: `tests/cloud.py` (60 checks, with stand-ins for the three services).

**3.6.0**
- **The guide can use Ollama on your own computer (optional, off unless you turn it on).** New in Settings: **Guide > Where answers come from**.
  - **On this phone** is the default and works exactly as before: answers are worked out on the phone from the app's own data, and nothing is sent anywhere.
  - **My computer (Ollama)** sends your question and the facts the guide found for it to [Ollama](https://ollama.com) on your own computer, which writes the answer in plain words. The answer keeps the phone's **Take me there** buttons and says which model wrote it.
  - **Setup:** type the computer's address (for example `http://192.168.1.20:11434`), tap **Find models** to pick one, and **Test connection**. When it fails, the message says why in plain words: wrong address, computer not reachable, too slow, Ollama refusing the app (set `OLLAMA_ORIGINS`), or a model it doesn't have. **How to set it up** spells out the steps.
  - **What is sent, and when:** only when you press Enter or tap a suggested question, never while you type. It sends the question and the facts the guide found for it, only to the address you typed: the guide's own answer (for an exercise you have done, that can include your last sets, how many workouts you have done it in and your best estimated 1RM), your program and workout in progress, your last 5 workouts (date, name, number of sets, exercise names; no weights) and kg or lb. Notes, body measurements, photos and form clips are not sent. **Questions about pain, injuries, medicine or doses are never sent**: the phone answers those itself (see a doctor or a trainer).
  - **If the computer doesn't answer** (off, asleep, unreachable, too slow, missing model), the phone answers instead and says so: "Ollama on your computer didn't answer, so this answer is from the phone."
  - **Browser limits:** Chrome asks to allow access to your local network; say yes. Safari on iPhone blocks plain `http://` addresses from an `https://` app, so on an iPhone Ollama needs an `https://` address (for example through Tailscale). Otherwise the phone keeps answering.
- **The Privacy Policy has a new paragraph** describing this. Its date says "Updated November 17, 2026". You aren't asked to agree again, because nothing is sent unless you turn the option on.
- The guide knows where its own setting is ("can the guide use ollama?").
- New test: `tests/ollama.py` (31 checks, with a stand-in Ollama).

**3.5.0**
- **Step by step, with pictures and arrows.** An exercise's sheet now has **Step by step**: one step at a time, with **Back** and **Next** and "Step 2 of 3". Each step has a picture, arrows drawn over it showing the movement ("hips back", "pull down"), and the step's words.
  - **Pictures:** Bench Press, Squat, Romanian Deadlift (RDL), Lat Pulldown, Seated Cable Row and Push-Ups have PulseTrack's own line drawings (12 drawings, 3 steps each). Every exercise without a guide gets its form tips as steps, each with a "No picture yet" placeholder.
  - **Credit:** under every picture it says whose it is and its licence ("Drawing: PulseTrack, original drawing", or "Your photo"). No picture is downloaded from any other site.
  - **Add my photo** is on every step of every exercise. Take a photo or pick one, and it replaces the drawing or placeholder for that step. **Change my photo** and **Remove my photo** are there too.
  - **Move arrows:** drag the round ends of an arrow to fit your own photo. **Reset arrows** puts them back.
  - **Kept on your phone:** your photos and arrows sit on top of the built-in guide, so an update never changes them. Photos are kept in their own storage on the phone, like form clips: they aren't in the backup file (too big), and **Reset everything** removes them.
  - **Offline:** the drawings are saved for offline use once the app has been opened online.
- **The guide uses this too.** "How do I do a Romanian deadlift?" now says which muscles it works (estimates marked), the equipment ("No equipment needed" for push-ups), the steps, and **See the steps with pictures**. It also knows where Step by step and Muscles worked are.
- `tools/validate_guides.py` now also checks every step's picture: that the file exists, and that it has a licence and an author. All 6 samples pass; the other 3,130 exercises still have no guide.
- New test: `tests/steps.py` (173 checks).

**3.4.0**
- **Muscles worked, on a body figure.** An exercise's sheet now has **Muscles worked**. It shows the front and back figure with that exercise's muscles in your theme's colour: strong for the main (primary) muscles, lighter for the helping (secondary) ones, and neutral for muscles it doesn't work, with a legend.
  - Below the figure: the **equipment** ("Barbell, flat bench, rack or safety arms · lying on a flat bench"; for Push-Ups, "Bodyweight, no equipment needed"), the muscles by name, and where the values come from. Tap a muscle to see its name and its share of the work.
  - **Sources:** each value comes from the EMG studies listed under Sources, or is marked **est.** (estimate) when those studies didn't measure that muscle. The 0 to 100 numbers scale the studies' relative results; they aren't measured percentages. They're approximations for a typical lifter.
  - **"I've checked these muscles"** marks them as checked. That's kept on your phone, on top of the built-in data, so an app update never changes it.
  - So far there are 6 exercises: Bench Press, Squat, Romanian Deadlift (RDL), Lat Pulldown, Seated Cable Row and Push-Ups. Other exercises say "Not added yet" with their main muscle. (openGym's "Push-Up" is the same exercise; the app already shows it as Push-Ups.)
- **The body figure is now 26 muscles instead of 13 groups:** neck, traps, front, side and rear delts, upper chest, chest, serratus, biceps, brachialis, triceps, forearm flexors and extensors, abs, obliques, lats, mid back, lower back, glutes, glute medius, hip flexors, adductors, quads, hamstrings, calves and shins.
- **The sets-per-muscle map (Progress > Muscles) changed a little.** It's the same figure, so tapping a shape now names the muscle, e.g. "Front delts (counted in Shoulders) · 6 sets this week". It still counts and colours your sets in the same 13 groups, so its colours and your weekly targets are unchanged.
- **New file `exercise-guides.js`**, keyed by exact exercise name. It's saved for offline use like the openGym library: `sw.js` lists it and accepts it even though it's small (its 20 KB guard is for every other script).
- **New tool `python3 tools/validate_guides.py`.** It checks every built-in exercise for a guide, steps, equipment, a primary muscle, valid muscle ids, intensities from 0 to 100, pictures that exist with their licence and author, and which values are estimates. It prints a coverage report. Today the files have 3,235 exercises and the app shows 3,136 of them (99 openGym entries are another spelling of a PulseTrack exercise and show under its name). 6 have a guide.
- New test: `tests/muscles.py` (95 checks, including that the colours stand out in all 408 themes and that the guides load offline).

**3.3.0**
- **The guide: ask a question in Search.** The Search box (Home, or the side menu) now answers questions as well as finding things. The side menu also has **Guide**, which opens the same box with example questions. Answers come from the app's own data, worked out on the phone with no internet and no AI model:
  - **"How do I do a Romanian deadlift?"** gives the exercise's steps, what it trains and the common mistake. It ends with a plain line that these are general cues, and that anyone with pain or an injury should check with a doctor or a qualified trainer.
  - **"Where do I change my rest timer?"** says where it is. **Take me there** opens that screen or Progress tab, or opens Settings at the right section with the setting outlined. The help index covers 75 screens, settings and tasks.
  - **"What's next in today's workout?"** gives your next unfinished set, with last time's numbers. With no workout open, it gives your program's next day.
  - **"When did I last bench?" / "What's my best squat?"** gives the date, the sets and your best estimated 1RM.
  - **Questions about pain, injuries, medicine or doses** get a short "please see a doctor, physio or qualified trainer". The guide never gives that kind of advice.
  - **Matching is forgiving:** spelling slips ("restt timer", "lat pulldwn"), short names (RDL, OHP, DB) and one-word lifts ("bench" means Bench Press).
  - A plain search ("bench") still just searches. The answer card only shows for a question or a clear match.
- Built so other answer sources can be added later. Every answer goes through one entry point, `PT.guide.answer(question, context)`. This release only has the on-phone search, which is always there to fall back on.
- New test: `tests/guide.py` (48 checks: 21 sample questions, every help entry found by name and opened by Take me there, no network use).

**3.2.0**
- **104 new themes** in six new groups in the theme gallery (Settings > Appearance > Themes). Each group is a button at the top of the gallery, and every theme is readable at every contrast level, in dark and light mode.
  - **Games:** 8-bit hero, 16-bit, Blocky world, Cave, Lava cave, Diamond, Pocket screen, Arcade racer and more.
  - **Sports:** Basketball, Hardwood, Streetball, Race day, Pit lane, Grand Prix night, Checkered flag, Football pitch, Tennis, Hockey, Boxing, Surf and more.
  - **Sky:** Golden hour, Pink sunset, Sunset beach, Desert sunset, Sunset drive, Thunderstorm, Snowfall, Starry night and more.
  - **Places:** Tokyo nights, Miami, Paris, New York, London fog, Iceland and more.
  - **Food:** Espresso, Avocado toast, Pizza night, Sushi, Protein shake and more.
  - **Music:** Lo-fi, Vinyl, Jazz club, Heavy metal, Disco, Techno and more.
  - **New background patterns** made for them: Pixels, Blocks, Court lines, Checkered flag, Speed lines, Pitch stripes, Rain, Net and Snow.
  - The names describe a look. They don't use the names of games, leagues or brands.
- **Rewards are gone, badges stay.**
  - The Progress tab "Rewards" is now **Badges** and shows just your badges.
  - Removed: level and XP, profile frames and titles, coins (dumbbells), the daily chest and loot chests, seasons, weekly quests, challenges, the daily check-in, the shop, your own prizes and streak shields. The boss fight, the boss battle and the group rewards card are gone from Social.
  - Nothing pops up about them after a workout any more (+XP, level up, quest done, chest ready, season tier, boss beaten), and the Home card with your level is gone.
  - **Still there:** badges (and the pop-up when you earn one), strength ranks, the weekly goal and its streak, the group board and weekly recap, records and everything else. Badges that only came from challenges or seasons are hidden unless you already earned them.
  - Nothing you saved was deleted. Your old XP, coins and so on are still stored on the phone, just not shown.
- **Neutral wording.** The group features say group, person or friend everywhere (the last "family" and "Dad" wording is gone, including in the Terms and Privacy Policy).
- New tests: `tests/morethemes.py` (45 checks) and `tests/norewards.py` (36 checks). The tests of the removed features (`battle.py`, `boss.py`, `frames.py`, `rewards.py`, `shield.py`) were retired, and `group.py` keeps its weekly goal and wording checks.

**3.1.0**
- **Edit anything in History.** Open a workout and tap **Edit**:
  - Change its **name**, the **day** and the **time it started**, and **how long** it took.
  - Change any set's weight and reps (or minutes and distance for cardio), **+ Add set** on any exercise (it copies the set above), **+ Add exercise** from the usual exercise list, remove a set or a whole exercise, and edit the notes.
- **Add a past workout.** History has **+ Add a past workout** for one you forgot to log. It opens the same editor, empty.
- **Don't know how long it took?** Leave **"I don't know. Work it out from the sets"** ticked and the time is estimated from what's in the workout: about 40 seconds a set, your own rest times between sets, a minute and a half to change exercise, and cardio's own minutes. The estimate follows along as you add or remove sets, now and on later edits. A time you typed, or one the workout timer measured, never changes unless you change it. Estimated times show with "~" and "(about)".
- The workout's sheet now says when it was, e.g. "Mon, Nov 16, 2026 · 5:30 PM to 6:12 PM".
- Saving works out records, volume and "last time" again, so your next suggestions follow the edit.
- **Fill in uses** (Settings > Workout screen): pick what every Fill in button puts in empty sets. That covers the one on each exercise, the one at the top of the workout, and Pre-fill.
  - **Suggested**: last time plus the usual step up, as before. This is the default.
  - **Last time**: exactly last time's sets, set by set (the grey numbers already in the boxes).
  - **Heaviest set**: every set gets last time's heaviest set, with its reps.
  - **Most reps**: every set gets last time's set with the most reps, with its weight.
  - Heaviest and Most reps leave warm-ups out. Sets you typed are never changed.
- New tests: `tests/histedit.py` (68 checks) and `tests/fillmode.py` (26 checks).

**3.0.0**
- **New numbering.** After 2.109.0 the next release is 3.0.0, not 2.110.0. Updates now count 3.0.x for fixes and 3.1.0, 3.2.0 and so on for new features. Nothing else changes, and your data, settings and backups carry over as they are.
- **The Programs list is grouped.** It used to be one column of 60 programs. Now each group is one row that opens with a tap:
  - **Group by** at the top of the list picks **Days a week** (the default: 3, 4, 5 or 6 days, then other schedules), **Athlete** (Arnold, Ronnie Coleman and so on, A to Z) or **Goal** (mass, strength, cutting, all-round). Your choice is remembered.
  - Each group row says how many programs it has and their days-a-week range. The group with your current program starts open and says **Current**.
  - Searching or tapping a filter chip opens every group, so no match is hidden.
  - **Each program now shows its split** from week 1, e.g. "Back & Biceps · Chest & Triceps · Legs · Shoulders", so you can tell programs apart without opening them. Each day name shows once.
  - Grouped by athlete, the rows drop the repeated athlete badge.
- New test: `tests/proglist.py` (63 checks). `calendar.py`, `programs.py` and `looks.py` open a program's group before tapping its row.

**2.109.0**
- **Terms of Service and Privacy Policy.** The first time the app opens it shows both in one scrolling box. **Enter App** stays greyed out until you tick "I have read and agree to the Terms of Service and Privacy Policy". The box can't be closed or skipped: Escape and taps outside do nothing, and the app behind it can't be reached. Once you agree it is remembered on the phone and not shown again. It only comes back if the terms change or the site's data is cleared.
  - The Terms cover: not medical or training advice, assumption of risk for training (including heavy lifting and high-volume programs), indemnification, no warranty ("as is"), limitation of liability ($0), Washington law with King County courts, severability, and a minimum age of 13 (under 18 needs a parent or guardian).
  - The Privacy Policy says the developer collects nothing and everything stays in the browser on your phone. It also lists the few things that do touch the network: GitHub Pages serving the app, the optional family board's encrypted messages through ntfy.sh, sharing, and links out to YouTube.
  - To read them again: **Settings > App > Terms and Privacy**. It also shows the date you agreed.
  - The text lives in `TERMS.md` and `PRIVACY.md`; `tools/build.py` turns them into HTML inside the app (new `{{md:...}}` slots), so the app and the repo always say the same thing.
- New test: `tests/legal.py` (81 checks). The other tests start as someone who already agreed (`page(terms=False)` to see the first launch).

**2.108.0**
- **A plainer, clearer design.** The default look drops the usual "generated app" habits:
  - **Readable text:** every bit of grey text on the main screens now reads at 4.5:1 or better, in dark and light mode. The dimmest greys were lifted, light mode's mid grey was darkened, and colours meant for a dark page (rarity tags, the AM/PM badge) are darker on a light one. The level ring's numbers follow the theme instead of being white, so they show in light mode too.
  - **No frosted glass:** the header, tab bar, Finish bar and the picker's sticky headings are solid. The opt-in "Glass" card look keeps its blur.
  - **No coloured stripe down the left of cards:** reminders, tips, AM/PM sessions, supersets, grouped exercises and picker rows use a plain border or tint.
  - **No badge above the program name** on Home ("ACTIVE ROUTINE"). The day count now sits under the name.
  - **No icon tiles:** Build a Workout, Empty Workout and Cardio & Sports on Home are one plain bar of three buttons. The Programs screen's tools are plain labels.
  - **Normal-case labels** instead of small tracked capitals ("This week", "Up next").
  - **No emoji in headings:** they came off Start Workout, Finish Workout, "days in a row", "Streak shields" and "What you've moved".
  - **No em dashes** in the app's text or the programs' notes.
  - **No purple or teal gradients** on the AM/PM badges, the two-sessions note or the Finish button. The Platinum level and frame are silver now, not cyan-to-violet.
  - **Plainer words:** the header says today's date on Home instead of "Dashboard", "Records and trends" on Progress instead of "Analytics & PRs", and "Pick a day" / "Pick or build a program" elsewhere.
  - **Even spacing on Home:** an empty reminder slot no longer doubles a gap.
  - Your own look (accent, background pattern, font, frame) is not changed. Collectible frames and banners keep their own colours, and the opt-in Grain and Glass looks are still there if you pick them.
- New test: `tests/plain.py` (38 checks). It scans all eleven main screens in dark and light mode with `tests/fixtures/design_audit.js`.

**2.107.0**
- **Fixed: the dots under each date in This week sat off to the left.** The lifting and cardio dots are small, side by side and centred again. Styles from the streak strip and the colour swatches, which also use dots, were leaking into the week strip and making its dots bigger and stretched. The week strip's dots now have their own scoped style.
- New test: `tests/weekdots.py` (14 checks).

**2.106.0**
- **Faster.** With 300 workouts logged, on a slowed-down phone-speed test: the Progress page draws in about half the time (overview 1.2 s to 0.55 s; Strength, Rewards and Muscles about 1 s to 0.4-0.5 s), Home in half (0.57 s to 0.29 s), the days list and workout screen about a quarter quicker. The cause was questions about an exercise ("is it a bodyweight move?", "what kit does it need?") being worked out again for every set of every past workout on each redraw, and the accent colour being read from the page for every chart point. Those answers are now remembered per name and dropped whenever they could change (settings saved or restored, your own exercises edited, the openGym library arriving, a new accent colour). Month names on the calendar are worked out once.
- The openGym library now loads when the phone has a quiet moment after start-up, so it never gets in the way of a first tap.
- **Junk removed:** three one-time updates that could no longer do anything (2.75.0, 2.92.0 and 2.93.0, which only worked on the old week-plan version of the split) and an unused helper. Nothing you see changes.
- New test: `tests/speed.py` (10 checks: the remembered answers change when they should, and a time budget for Home and Progress).

**2.105.0**
- **A cleaner level card.** Profile frames are now a tidy grid of same-size tiles (4 across, 3 on small phones): a colour swatch and the name, with **On** under the one you wear. Frames you have come first; the rest are tucked behind **"12 more to unlock"**, each with a short price or level (dumbbell 200, Lv 35, Season) instead of "200 dumbbells in the shop". Tapping works as before. The shop's second "Aurora" frame is now called **Borealis**, so no two frames share a name. The "XP: 1,900 workouts · 3,027 sets ..." line is now a small grid ("Where your XP came from").
- New test: `tests/frames.py` (28 checks).

**2.104.0**
- **High-rep Core & Cardio days in Ilhaan's 3 Day Split.** Every Core & Cardio day (Day 4, 8, 12 ... 64) is now **200-300 reps each of Weighted Decline Sit-Ups, Captain's Chair Leg Raises and Russian Twists** (5 sets of 40-60, 45 s rest), then the StairMaster as before (20 min on Day 4, 2.5 min more each Core & Cardio day). A copy already on your phone is changed once; a Core & Cardio day you already ticked sets on stays as it is.
- Fixed: changing the weekly streak goal late in the week (Friday to Sunday) now counts for that week too, not only from the next one.
- New test: `tests/corerep.py` (16 checks). `programs.py`, `split64.py`, `nodips.py`, `corecardio.py` and `cardioapart.py` updated; the old-shape test fixtures rebuild the old leg-day abs themselves.

**2.103.0**
- **A StairMaster climb on Ilhaan's 3 Day Split.** The cardio on the Core & Cardio days is now the StairMaster instead of the incline treadmill walk: **20 minutes on Day 4, then 2.5 minutes more on every Core & Cardio day after it** (22.5 on Day 8, 25 on Day 12 ...), up to **57.5 minutes on Day 64**. The minutes box shows that day's target instead of last time's, and ✓ on an empty box logs the target (with One-tap log on). It still goes to Cardio & Sports when you finish, without a distance. A copy already on your phone is changed once; a cardio row you already ticked stays as it is.
- New test: `tests/stairs.py` (14 checks). `programs.py`, `corecardio.py` and `cardioapart.py` updated.

**2.102.0**
- **Cardio in a workout counts as cardio, not as the workout.** A treadmill, bike or stairs row in a workout no longer counts toward the workout's sets, set bar, XP, the days list's set count or the Ready to save count. When you finish, it goes to **Cardio & Sports** as its own session (activity, minutes, distance, estimated calories, "From your workout: ..."), and History's workout only has your lifting. A workout that was only cardio is saved only as cardio. The cardio card says "💓 Goes to Cardio & Sports, not your sets". **Settings → Workout screen → Cardio goes to Cardio & Sports** (on) turns it off.
- New test: `tests/cardioapart.py` (31 checks).

**2.101.0**
- **My 6-Day Split is now Ilhaan's 3 Day Split, with Core & Cardio days.** The ab exercises left the leg days (now "Legs & Calves") and moved to the next rest day, which is now **Core & Cardio**: the two ab exercises from the leg day before, then 20-30 minutes of Incline Treadmill Walk. So Day 4, 8, 12 ... 64 are Core & Cardio days and there are no plain rest days left. A copy already on your phone is changed once: the name (unless you renamed it yourself), tags and description; the abs move to the Core & Cardio day (an ab exercise you already ticked sets of stays where it is); Core & Cardio days you are past stay ticked and the ones ahead come up.
- **No band exercises.** The 272 band and resistance-band exercises from the openGym library are gone (2,591 left), and so are PulseTrack's own Band Curls and Band Chest Press. Banded Pull-Aparts and Band Shoulder Dislocates stay, because programs and the warm-ups use them.
- New test: `tests/corecardio.py` (26 checks). `programs.py`, `split64.py`, `daysdone.py`, `nodips.py`, `opengym.py`, `equipment.py`, `ui.py` and `smoke.py` updated; the old-shape test fixture puts the abs back for the week-plan tests.

**2.100.0**
- **The openGym exercises are now part of your exercise list.** No separate openGym chip: each exercise sits in its muscle group (Chest, Back, Legs ...) next to PulseTrack's own, with Similar exercises, its muscle, and its description and steps under Form tips. Full-body lifts (cleans, snatches, thrusters) go in the group of the muscle they mainly train.
- **Only the useful ones.** The library went from 5,520 to 2,863: yoga, pilates, rehab and most stretches, rare kit (tyres, mace bells, sandbags, BOSU), drawing variants ("V. 2", "POV", left/right copies), drills with household props (towels, chairs, bottles), over-long variations, and near-duplicate spellings ("Alternating Biceps Curls" = "Alternate Bicep Curl") are left out. The file is about 1.6 MB instead of 3 MB.
- The exercise picker draws its first rows at once and the rest just after, so the bigger list still opens quickly.
- `tests/opengym.py` rewritten (47 checks); `tests/equipment.py` updated; `tests/live.py` no longer trips when the other phone polls at the same moment.

**2.99.0**
- **The Smith Machine Decline Press is back on Day 13 of My 6-Day Split** and on its repeats (Day 29, 45 and 61), in its old place after the Barbell Row, 3 sets of 8-10. A copy already on your phone gets it back once; a day where you had already added it back by hand is left as it is.
- New test: `tests/smithback.py` (12 checks). Counts in `programs.py`, `split64.py`, `weeks.py` and `nodips.py` updated.

**2.98.0**
- **Import your history from Hevy, Strong or FitNotes.** Settings → Data & Backup → **Import From Hevy, Strong or FitNotes**, pick the CSV export, check the preview (workouts, sets, dates, the weight unit) and tap **Import**. Workouts land in History on their own dates with warm-up, drop and failure tags, cardio rows as cardio, everything converted to your unit, and names matched to PulseTrack's where they are the same exercise. Records and last-time weights are worked out again. Importing the same file twice adds nothing.
- New test: `tests/importapps.py` (42 checks) with sample exports in `tests/fixtures/`.

**2.97.0**
- **Equipment filter: more kit.** Each gym (Settings → Gyms & Equipment → Edit) can now also tick **Bench, Pull-up bar, Suspension trainer (TRX), Stability ball, Medicine ball, Foam roller and Sled**. Exercises that need a bench (bench, incline and decline work, not machines) or a pull-up bar (pull-ups, chin-ups, hanging work) are left out of the picker and swap ideas when the gym has none, and a workout card says what is missing ("No bench at Home gym"). openGym library exercises use openGym's exact equipment (resistance band, TRX, stability ball ...). **Show all** in the picker still shows everything. New kit counts as there until you untick it, so nothing changes by itself.
- New test: `tests/equipment.py` (28 checks).

**2.96.0**
- **5,520 more exercises: the openGym library.** The exercise picker also searches the exercise catalogue of [openGym](https://github.com/DuarteSantos8/openGym) (names, muscles, equipment, a description and the steps; no pictures). Matches come after PulseTrack's own, and a last chip, **openGym**, browses the whole library by body part. Picking one makes it a normal exercise (muscle, Similar exercises, records, and its steps under Form tips). The 98 exercises PulseTrack already had are left out. The file, `opengym-exercises.js` (about 3 MB), loads in the background after start-up, and the offline copy saves it without ever letting it hold an update back.
- **Licence: PulseTrack is now free software under the GNU AGPL v3.0** (`LICENSE`), because openGym's catalogue is AGPL. `NOTICE.md` credits openGym and ExerciseDB (MIT) and explains why openGym's pictures and animations (licensed from Gym visual) are not included.
- New: `tools/opengym_import.py` rebuilds the file from a copy of openGym's repo. New test: `tests/opengym.py` (55 checks).

**2.95.0**
- **One of dips / decline on every Chest & Back day of My 6-Day Split.** The first Chest & Back day of each free-weight block (Day 1, 17, 33, 49) no longer has Chest Dips, and the second (Day 5, 21, 37, 53) no longer has Decline Bench Press. In the machine blocks, Day 9 (and 25, 41, 57) never had dips, so it keeps its decline press; on Day 13 (and 29, 45, 61) the Smith Machine Decline Press is gone, so those days have neither. 12 exercises fewer in all (468 left).
- A copy already on your phone is cleaned once. If you already ticked sets of that lift on that day it stays, so a workout you logged is not changed. History, records and last-time weights are not touched, and you can still add either lift by hand.
- New test: `tests/nodips.py` (26 checks). Counts in `programs.py`, `split64.py` and `weeks.py` updated.

**2.94.1**
- **Fixed: My 6-Day Split said 57 days were done when you had done 4.** The 2.94.0 update trusted the old "week 8" counter and ticked every day before it. Now the finished days are the ones whose sets you really ticked (the COMPLETED badge on the days list), plus the rest days between them and days you skipped. It is fixed once, on its own, when you open the app.
- **New: Jump to day** on the days list (where Switch week was, for this program only). Type the day you are on: the days before it are marked done, the ones after it are not. Use it to fix the count any time or to start part-way.
- New test: `tests/daysdone.py` (15 checks).

**2.94.0**
- **My 6-Day Split is now one long program: Day 1 to Day 64, no weeks.** It counts straight through (Day 8 is followed by Day 9, and so on to Day 64): 3 days on, 1 off, 3 on, 1 off, eight times. The odd blocks of 8 use the free-weight days and the even blocks the machine days. There is no "Week 3 of 8", no week row and no switching week; the Home card says "Day 12 of 64" and the row under the title says how many workouts are done. 64 days is nine weeks and a day, so **start on a Saturday or Sunday and Day 64, the last rest day, is a Saturday or Sunday too.**
- A copy already on your phone is changed once. Your 16 days are renumbered to their place in the list (your swaps, sets and reps stay) and Days 17 to 64 are added. Everything filed under a day number moves with it: ticked sets and weights, day notes and finished days. Where you were is kept: the days of the weeks you finished are ticked, so "up next" is where you left off. History, records and last-time weights are not touched.
- Other programs, and the week machinery they use, are not changed.
- Tests: new `tests/split64.py` (50 checks). `split3.py` and `split8.py` (the 8-day-week versions) are gone; `weeks.py`, `fill.py`, `nofront.py` and `isodip.py` now build the old 8-week shape in the test, so the week plan code is still tested; `programs.py` and `ui.py` expect the new program.

**2.93.0**
- **My 6-Day Split now runs 8 weeks (it was 6).** Week A is weeks 1, 3, 5 and 7, Week B is weeks 2, 4, 6 and 8: the same 12 workouts, 48 in all, still 3 days on, 1 off, 8 days a week. 8 weeks of 8 days is 64 days, nine weeks and a day, so the last rest day (Day 8 of week 8) falls on the same weekday you started on: **start on a Saturday or Sunday and it ends on a Saturday or Sunday.** The program doesn't follow the calendar, so that part is up to the day you start (the program's description says so).
- A copy already on your phone is changed once: its length, the week groups, the tag and the description (only if it is still the one that came with the program). Your exercises, swaps, history, records and where you are in the program are not touched.
- New test: `tests/split8.py` (21 checks). `weeks.py`, `programs.py` and `split3.py` now expect 8 weeks.

**2.92.0**
- **My 6-Day Split is now one big 6-week program: 3 days on, 1 day off.** Each week is 8 days: Day 1-3 train, Day 4 rest, Day 5-7 train, Day 8 rest, and it repeats for 6 weeks (Week A and Week B alternate). The days list and Home card count Day 1-8 in each week. A copy already on your phone is upgraded once; your logs, records and history are not touched.
- New test: `tests/split3.py` (44 checks).

**2.91.3**
- **Machine Chest Dips is now Iso-Lateral Plate-Loaded Machine Dip.** The exercise library has it under the new name (Chest, with a description and form tips) and still knows the old names (Machine Chest Dips, Chest Dip Machine, Seated Chest Dip Machine), so they count as the same lift. My 6-Day Split's Day 4 uses the new name. A program, saved workout, record, note or last-time weight that still says Machine Chest Dips is renamed once on start-up, the same way Settings → Clean Up Exercise Names does it, so nothing is lost. Plain Chest Dips is a different exercise and is unchanged.
- New test: `tests/isodip.py` (14 checks: the library, the old names, the plan, an old copy with the old name in the days, the original copy, history and last-time weights, running once, and the Workout screen).

**2.91.2**
- **No front raises on your shoulder days.** My 6-Day Split's three Sharms days (Day 3, Day 6 and Day 10) no longer have front raises, so each has 11 exercises. The copy already on a phone is cleaned once: the front raise comes out of those days, out of the "put the day back the way the program has it" copy and out of the deleted list, so it doesn't come back when the week changes. Logged workouts, records and last-time weights are not touched, and you can still add a front raise by hand (it stays, because the clean-up runs once).
- New test: `tests/nofront.py` (15 checks: the shipped plan, an old copy with front raises in all three places, the kept logged set, running once, the week reset and the Workout screen).

**2.91.1**
- **Wrapped: text always fits.** Big numbers, the month name and lift names now shrink until they fit the screen, so wide fonts (some of the 40 fonts are very wide) and big months like 809,929 lbs no longer run off the edge. They fit again after the phone turns or a font finishes loading.
- `tests/wrapped.py` now has 61 checks: every piece of text on every slide is checked against the screen edge, and a new run uses a very wide font with a month over a million pounds and a long lift name.

**2.91.0**
- **Monthly Wrapped.** Your month as a full-screen story with one big number per slide: workouts, goal weeks, what you moved, records, your go-to lift, your training style, boss fights, chests and your group, then a summary with a story-size share picture. The Home banner early in the month now plays it (it used to scroll to the recap card), and the monthly recap card in Progress → History has **▶ Play Wrapped** for any month.
- **Faster set entry.** **One-tap log:** ✓ on an empty set logs last time's numbers (the grey ones) instead of saving an empty set. **Quick +/− buttons:** while you type a weight or reps, −/+ your weight step and −/+ 1 rep sit right under the set, and the keyboard stays open. Both are on by default and can be turned off in Settings → Workout screen.
- New tests: `tests/fast.py` (46 checks at 390 and 360 px: one-tap log from last time, typed boxes kept, sets past last time's count, no history, warm-ups and bodyweight, the switch, the quick buttons and the focus, Settings) and `tests/wrapped.py` (58 checks: the month's numbers, which slides show, tap, back, hold, keys and auto-play, every slide fitting at 390 and 360 px, the share picture, closing, the recap card button and the Home banner).

**2.90.0**
- **Family is now Group** everywhere in the app (Group board, Live group board, Group challenge, Group recap, Rally the group). Nothing you saved changes.
- **Weekly goal: 5 days for everyone**, with the option to switch in Settings → Weekly Goal (or the goal picker in Progress; they now stay in sync). Past weeks keep the goal they had, so streaks are safe: the Settings streak now remembers the goal per week too.
- **Boss battle mini game.** Progress → Social → Boss fight → **Fight**. Each training day this week gives 3 swings and each record 2 (up to 3). A marker sweeps across a bar: tap **HIT** in the green for a PERFECT (20, a critical), yellow for GOOD (10), red is a MISS and the boss hits back (you lose a heart; 3 hearts a day). Perfect hits in a row build a combo up to ×2, every 4th swing the boss charges (faster, a perfect hit is a COUNTER for double), below 30% health it is enraged (faster, smaller green zone), and tougher bosses are faster. Floating damage numbers, shake, sounds (with a mute button) and a vibration on hits. What the battle adds counts for the whole group, capped at half your workout damage that week, so training still matters most; it travels in your group update (older versions ignore it).
- **Coins are now dumbbells** (with a dumbbell icon). Everyone starts again at 0 and every old source pays half. A one-time "What's new" sheet explains it.
- **Loot chests, a bigger shop and group rewards**: see Rewards and Social. Beating the boss now also gives an epic chest.
- New tests: `tests/group.py` (66 checks: the goal switch keeps streaks, settings in sync, Group wording, the dumbbell restart and half rate, gifts cost nothing, chest sources and prizes, the shop weapons, group rewards, the What's new sheet) and `tests/battle.py` (48 checks: swings, perfect/good/miss, combos, counter, cap, hearts, the damage on the boss and on another phone, the battle screen at 390 and 360 px). `boss.py`, `rewards.py` and `shield.py` were updated for dumbbells and the 5 day goal.

**2.89.1**
- **Live family board: updates now last longer than the relay's 12 hours.** ntfy.sh forgets messages after about 12 hours and that cannot be changed from the app, so the phones now carry the memory themselves. Each phone remembers when it last saw each person in the mailbox. When somebody it knows has had nothing there for 6 hours, it puts the latest update it has of them back (still scrambled, same time stamp, so it never counts as newer than the real one). Whoever opens the app tops the mailbox up, so a person's update outlives the 12 hours as long as somebody opens the app now and then, and a new member sees everybody right away.
- When a phone sees a name it has never seen before, it sends its own update again once (even if nothing changed), so the newcomer gets it. It is kept until sent, so waiting out the one-minute gap does not lose it.
- Limits: at most 4 people put back per round, and updates older than 45 days are not carried. Opening the app is still what refreshes your own update, so if nobody opens it for days, the board shows everyone as "updated 3 days ago" as before.
- `tests/live.py` now has 107 checks (adds putting someone back after the relay forgets, a newcomer seeing a person whose phone is closed with the original time stamp, the one-time hello, and the 45 day cut-off).

**2.89.0**
- **The family board can now update on its own.** Progress → Social → Family board has a new **Live family board** card. One person taps **Start a board** and sends the family code; everyone else taps **Join with a code** and types it once. After that everybody's scores, streaks and the boss fight update without pasting anything, and your own update goes out after a workout.
- **Private and optional.** It is off until somebody starts or joins one (nothing is sent before that). There are no accounts: phones swap messages through the free public relay ntfy.sh, and every message is scrambled on the phone with a key made from the family code, so the relay cannot read names or numbers. **Leave** forgets the code. Offline, nothing breaks and the old **Send my update** and **Paste update** buttons still work.
- Hardening: a pasted update from a family member can no longer carry a name that is a JavaScript internal (`__proto__`, `constructor`).
- New `tests/live.py` (93 checks) runs three phones against a fake relay: code format and reading, the scrambling (same code = same mailbox, wrong key, tampered or rubbish messages refused), off by default with no requests, start, join, updates arriving by themselves, nothing resent when nothing changed, other families and forged messages ignored, offline and back, leave, and the card at 360 px and in the light theme. The real ntfy.sh could not be reached from where the app is built, so a real-phone check is still worth doing.

**2.88.0**
- **My 6-Day Split now shows only the week you are on.** On a Week A week (**1, 3 or 5**) the Days list shows only Days 1-7 under **Weeks 1, 3 & 5 · Week A**, and the Week B days are hidden. On a Week B week (**2, 4 or 6**) it shows only Days 8-14 under **Weeks 2, 4 & 6 · Week B**, and Week A is hidden. Finishing a week (or **Switch week**) flips the list to the other set by itself. The week bar at the top still says **Week 6 of 6 · Week B · 0/6 done**, and **Switch week** still lets you go to any week.
- Other programs with weeks (like the 6-week programs that show **Weeks 1-3** and **Weeks 4-6**) are not changed: they still list every group.
- `tests/weeks.py` now has 143 checks: week 1 to 6 each list only their own seven days and one heading marked "now", the up-next workout is always in the list, finishing week 6 flips back to Week A, other programs hide nothing, and no sideways scroll.

**2.87.0**
- **Switch week no longer wipes your progress.** Before, the app only remembered the week you were on: switching to another week and back (or tapping the week you were already on in a program marked "Just looking") cleared the workouts you had finished, and coming back to a week put its exercises and logged sets back to the original. **Now every week remembers what you finished in it.** Finish Day 1 and Day 2 of week 1, tap **Switch week → 2**, tap **1** again: Day 1 and Day 2 are still done, **Day 3 is up next**, and the sets you logged and the exercises you swapped on Day 3 are still there. Tapping the week you are on changes nothing.
- **The week grid is honest.** A week you stepped out of shows how far you got (**2/6**) instead of a tick, the week you are on says **now**, and the sheet says "Each week keeps the workouts you finished in it."
- **What still starts fresh:** a week you have not been in this round (it begins with the program's original exercises, as since 2.74.0), a week you finish (it does not come back half done, and going back to it does not skip ahead), and a new round after week 6. Weeks 1, 3 and 5 are the same seven days (and 2, 4, 6 the same other seven), so the first time you go into week 3 those days are put back to the original exercises.
- `tests/weeks.py` now has 124 checks: finished days, logged sets and swaps kept across a switch, tapping your own week (also in "Just looking", which then becomes your current program), the 2/6 in the grid, a week's swaps kept on return, a never-visited week still reset, finishing a week and a new round starting clean, no skipping ahead, and the memory surviving closing and reopening the app.

**2.86.1**
- **The install icons are small again.** With 2.86.0 Chrome only made a home-screen **shortcut**, not the installed app. The one thing that had changed since the install that worked (2.85.2) was the icon size: 2.86.0's icons were 15 KB and 56 KB, 2.85.2's were about 1 KB. The new logo's PNG icons are now **2 KB and 7 KB** (flat dark background, no glow, 24 colours) and `manifest.json` went from 94 KB to 12 KB. It is the same logo: the green ring with the white heartbeat line through it.
- The tab icon and the side-menu mark keep the version with the soft glow (`src/logo/logo.svg`); the PNGs are made from `src/logo/icon.svg` (`python3 tools/make_logo.py`, then `python3 tools/build.py`).
- `tests/install.py` (34 checks) now also checks that the icons stay small (under 4 KB and 12 KB) and that `manifest.json` stays under 20 KB, so they cannot grow back by accident.
- **If it still only makes a shortcut:** it is not the icons. The most likely cause is then Google's install service not answering from your phone at that moment (Chrome falls back to a shortcut). Try again on a different connection (Wi-Fi vs mobile data), with no VPN or data saver, and wait a few minutes before retrying.

**2.86.0**
- **A new logo.** A glowing green ring (like a weight plate) with a white heartbeat line cutting straight through it, on a deep green-black background. It is bold enough to read at the tiny size of the side menu and still looks good as a big home-screen icon. It replaces the green "PT" square as the **install icon**, the **home-screen icon**, the **browser tab icon** and the mark at the top of the **side menu** (where the green "P" tile was).
- **Made so Chrome installs it as a real app.** The icons in `manifest.json` are real PNG pictures (192 and 512 px, built into the file, no extra files to upload), because that is what made the real install (the one in your Apps list with **Uninstall**) work in 2.85.2. The picture fills its whole square and keeps everything inside the middle 80%, so Samsung's round or rounded-square shape never cuts into it.
- **To see it:** an app that is already installed gets the new icon by itself in a day or two (Chrome rebuilds it when the manifest changes). To get it now: uninstall PulseTrack, open the site in Chrome online, tap **⋮ → Install app → Install**. Your workouts stay either way.
- **One place for the logo:** `src/logo/logo.svg` is the drawing. `python3 tools/make_logo.py` turns it into the two PNGs (`png192.b64`, `png512.b64`, only needed when the drawing changes), and `python3 tools/build.py` puts them into `index.html` and `manifest.json`; `--check` fails if anything differs.
- `tests/install.py` (31 checks): name, standalone display and start page; both icons are PNG, the right size, and the logo; no icon files added; the tab and home-screen icons are the logo; the picture fills its square, keeps inside the round-icon safe zone, and is centred (both sizes); the menu mark is 32 x 32 and loads; and Chrome's own install check finds nothing in the way and the offline service worker is registered.

**2.85.2**
- **Real PNG icons for installing.** The icon is the same green "PT" square, but `manifest.json` now lists it as two PNG pictures (192 and 512 px, built into the file, no extra files to upload) instead of one drawn SVG. Chrome on Android builds the real installed app (the one in your **Apps list** with **Uninstall**) more reliably from PNG icons than from SVG. If Chrome cannot build it, it falls back to a home-screen shortcut that opens in Chrome.
- **To install:** open the app in Chrome online, wait a few seconds, tap **⋮ → Install app** (or **Add to Home screen**), then **Install** (the top row, not "Create shortcut"). Stay in Chrome for about 30 seconds while it installs. Delete any old shortcut first.
- `tests/install.py` (12 checks): the manifest has the name, standalone display and start page; both icons are PNG, the right size, usable as they are and as a round shape; no icon files were added; the manifest address changed; and Chrome's own install check finds nothing in the way and the offline service worker is registered.

**2.85.1**
- **The old icon is back.** The logo from 2.85.0 is removed: the green square with "PT" is the install icon again, the side menu has its green "P" tile back, and there is no tab icon (as before). `src/logo.svg`, `tests/logo.py` and the logo step in `tools/build.py` are gone. The manifest address changed (`?v=11`) so a phone that already saved the new icon fetches the old one again.
- **If you installed during 2.85.0:** Chrome updates an installed app's icon by itself in a day or two. A home-screen **shortcut** (the kind that opens in Chrome) keeps the icon it was made with, so delete it and install again, choosing **Install** (not "Create shortcut").

**2.85.0** *(logo removed again in 2.85.1)*
- **PulseTrack has a logo.** A green progress ring (like a weight plate with the track it has covered) with a white heartbeat line inside, on the app's dark background. It replaces the plain green square with "PT" on your home screen. The same picture is the **install icon**, the **browser tab icon**, the **home-screen icon** and the small mark at the top of the **side menu** (where the green "P" tile was).
- **Looks right on any phone.** It is a tiny drawn picture (under 1 KB, no text, no font), so it is sharp at every size and works with no internet. It fills its whole square and keeps everything inside the middle 80%, so Samsung's round or rounded-square icon shape never cuts into it.
- **To see it on the home screen:** open the app online once, then fully close and reopen. Android keeps the old icon for an app that is already installed, so if the icon still shows "PT", remove the app from the home screen and add it again (**⋮ → Add to Home screen**). Your workouts stay, they are stored in the app and not in the icon.
- **One place for the logo:** `src/logo.svg`. `python3 tools/build.py` copies it into `index.html` (favicon, home-screen icon, menu mark) and into the icons of `manifest.json`, and `--check` fails if they ever differ.
- `tests/logo.py` (19 checks): the logo is the same in the manifest, tab icon, home-screen icon and menu; the sizes and "maskable" setting are kept; the picture is 512 x 512 with no see-through corners, nothing outside the round-icon safe zone, and centred; the menu mark is 32 x 32 and loads; no page errors.

**2.84.0**
- **A tidier look, no new things to learn.** Same screens, they just fit better on a phone.
- **Workout top bar:** it used to show "Day 1: Ches…" cut off. Now it shows the short name (**Chest & Back**) with **Week 1 · Day 1** under it, and it fits on a 360 px phone too (the full name is still the tooltip).
- **Day card:** a long name such as *Day 1: Chest & Back (Antagonist Power & Volume)* is split into the name and, under it in small grey text, the bracket part. The card is smaller and the **⋯ More** button slimmer.
- **Exercise card:** **🔁 Taken?** (and **↩ original** after a swap) moved up next to the rest time, so the bottom row (rest timer, Last, note, − Set, Drop, + Set) stays on one line. A little less space between the parts of a card, so the first set shows sooner. Set rows are the same size and **Gym mode is untouched**.
- **Home:** Up next now reads **UP NEXT · 9 exercises** on one line with the day name under it (no stray dot when the name wraps, the bracket part in small grey text). The program name wraps evenly and keeps "Chest & Back" together. The backup reminder is two lines ("Saved only on this phone").
- `tests/ui.py` (104 checks): the short title and the split (including odd titles), Up next and the program name on Home, the top bar not cut off at 390 and 360 px in dark and light, the Taken? button in the rest row and the bottom row on one line, set rows still tappable, a swap keeping the layout, no sideways scroll, Gym mode keeping its big buttons, and Freestyle.

**2.83.1**
- **The automatic fill is now off by default.** Opening a day no longer fills every set on its own. The **⚡ Fill in suggested weights** button at the top of the workout still does it when you tap it, and **Settings → Workout screen → Pre-fill the whole workout** turns the automatic version back on. "Machine taken?" only refills the swapped card when that switch is on. (The "Fill in the next set" switch, which fills the next set after you check one off, is separate and unchanged.)

**2.83.0**
- **Streak shields** (new): your days-in-a-row streak (training or checking in, the 🌱 number) no longer breaks on one bad day. Buy shields with coins (**150 each, hold up to 3**) in Progress → Rewards → **Daily check-in**. After a missed day, the next time you open the app a shield is used on its own when the streak it saves was **3 days or more** (up to 3 missed days in a row, and only when you hold enough shields to save the whole streak). On a sick day, **Protect today** uses one by hand and Home stops asking you to check in; if you train or check in on that day after all, the shield comes back. A shield keeps the streak going but **never adds a day** to it, and the 7, 30, 100 and 365 day badges still need real days. Covered days show in amber in the 14 day strip, and the shields you hold show next to the 🌱 on Home and in the Rewards card. How coins work lists the spend. The weekly goal streak is unchanged (it already has its monthly freezes).
- `tests/shield.py` (52 checks): the streak maths (a shield bridges and never adds), using one on its own and the cases where it is not used, by hand and getting it back, buying, the cap, the coin balance, the screen, Home, and a small phone.

**2.82.0**
- **Family boss fight** (new): a weekly boss the family beats together, in Progress → Social → Family. It reads the same update codes as the family board (days trained, records and each person's own weekly goal), so nothing new has to be sent and every update also hits the boss. Damage is 100 per training day (one day over your goal counts) plus 50 per new record (up to 3); health is 100 for each day of everyone's weekly goal, so it is fair between people who train different amounts. People who have not sent yet show as waiting. Wins in a row make the next boss up to 50% tougher; a win you landed a hit on is kept, pays 40 coins (+10 for each other person who hit it, up to 100) and unlocks the titles Boss Slayer, Boss Hunter and Boss Legend. **Rally the family** shares the boss's health and your update. How coins work lists boss wins.
- `tests/boss.py` (52 checks): the weekly boss, damage and health, waiting people, the day-over-goal and record caps, carrying the family, wins kept once and only if you took part, coins and titles, the celebration, the boss level and its reset, the card in Social, Rally, and a small phone.

**2.81.0**
- **"Machine's taken" button** (new): a small **🔁 Taken?** on machine, cable, barbell and Smith machine exercises swaps in the closest match in one tap (not already in the day, on different equipment when there is one; same spot, sets and reps), refills the numbers from the new exercise's history, and offers **Undo**. **🔁** tries the next closest, **↩ (original)** goes back, and the next day the original comes back by itself unless a set was ticked on the swap. A swap with the normal swap button is permanent and cancels the switch back. Settings → Workout screen → **Machine taken? button** (on by default).
- `tests/taken.py` (44 checks): which cards get the button, the swap and what stays the same, Undo, Another and Back, the next-day switch back, a ticked set, a normal swap, the switch, and no ideas.

**2.80.0**
- **Backups are easier to save and safer to restore.** Settings → Data & Backup: the main button is now **☁ Back up to Drive / Files** (the phone's share sheet: choose Drive or Files and tap Save; the app is offline, so it cannot upload to Google Drive itself). **Save to Downloads** saves the file straight to the phone. The status line has a colour dot (green up to 7 days, amber up to 30, red after that or never) and says how many workouts and programs, and how big, the backup will be.
- **Check a backup file** (new): opens a backup without changing anything and says if it is complete or damaged, when it was made, what is in it and how it compares with this phone.
- **Restoring a file is safer:** the question now shows what is in the file against what is on the phone, warns in plain words when the phone has newer workouts than the file, and first saves a safety copy of the phone (before, restoring a file replaced everything with no way back). A damaged file asks again before going on.
- **Reminders you can set:** every 3 days, week (as before), 2 weeks, month or never. A note after a finished workout offers a Back up button when one is due (once a day at most); it can be turned off.
- `tests/backup.py` (41 checks): the status line, Save to Downloads, checking a good, a cut-off and a wrong file, the restore question, the safety copy, and the reminders.

**2.79.0**
- **The whole workout can be filled in with the suggested weights.** Every exercise already showed "Last time ... try ..." with a **Fill in** button. Now, with the switch on (it is off by default since 2.83.1), the first time you open a day in a week every set is pre-filled with that suggestion (the weight and reps), so each week starts from last time's numbers plus the usual step up (the step is your Settings increment; going up only happens when you hit the top of the rep range on every top set, a missed set keeps the weight, and deload weeks and heavy work days are respected). With your A/B split, Week A comes round again in week 3 and is pre-filled from the last time you did each lift. Nothing is checked off for you, numbers you already typed or ticked are never changed, and a toast with **Undo** tells you what was filled.
- **A "Fill in suggested weights" button at the top of the workout** (it says how many exercises) fills in whatever is still empty, with Undo. It goes away when everything is filled. A day you clear on purpose is not pre-filled again that week; the button is still there.
- **Settings → Workout screen → Pre-fill the whole workout** turns the automatic part on or off. It is **off by default since 2.83.1**; the button stays either way.
- It uses exactly the suggestion on each exercise card, which is based on the last time you did that exercise anywhere (so Lat Pulldown on Day 1 and Day 4 share their history).
- `tests/fill.py` (27 checks): the first open, the numbers, typed and ticked sets, a cleared day, the button, Undo, week 3, the switch, no history, and a rest day.

**2.78.0**
- **The Straight-Arm Pulldown is now the very last exercise on Week A's Day 4** (it was second, right after the Lat Pulldown). It is the only day of My 6-Day Split that has one, so no other day changed. Day 4 now goes: Lat Pulldown, Incline Dumbbell Press, Deadlift, Smith Machine Flat Press, Iso-Lateral Low Row, Decline Bench Press, Cable Seated Rows, Machine Chest Dips, Incline Dumbbell Flyes, Straight-Arm Pulldown. Sets, reps and rest are unchanged. The other built-in programs were left as their authors wrote them.
- **A copy already on your phone is moved once** (the same way as 2.76.0): if Day 4 still has exactly the old exercises in the old order, it is re-ordered and ticked sets stay with their exercise; a Day 4 you changed is left alone until its week comes round and puts it back.
- `tests/weeks.py` now has 101 checks.

**2.77.0**
- **Rewards has a Today card at the top.** It shows your coins, your level, goal streak and day streak, the **daily chest**, the things you are closest to (the next season tier, the next level, the next shop item or real reward, your weekly quests) and a **How coins work** list with the exact numbers.
- **Daily chest.** Once you have trained or checked in, you can open one chest a day. The prize is a surprise: mostly small coin prizes (15 to 30), sometimes bigger (40 to 70, 90 to 140), very rarely a legendary one (250 coins and 100 XP). Odds: common 70%, rare 22%, epic 7%, legendary 1%. A streak of 7, 30 or 100 days multiplies the prize by 1.25, 1.5 or 2. The prize for a day is fixed, so reopening the app never rerolls it. A small strip shows this week's chests. On Home, a 🎁 shows next to your streak while a chest is waiting, and after a workout a note tells you it is ready. Tapping the level card on Home now opens the Rewards tab.
- **More coins, so the shop does not run dry.** On top of 1 coin per 10 XP and the season tiers: a new record gives 10 coins, a weekly quest 25, a goal week 20, a finished challenge 100, a badge 10 to 75 (by its tier) and each chest its prize. These are worked out from what you already have saved, so you get coins for your past records, quests, goal weeks and badges once, and a one-time note tells you how many.
- **A bigger shop (50 things, was 13)** with sections: Colors (5 new), Frames (4 new: Candy, Toxic, Rose gold, Regal), Confetti (6 new: Gains, Cheat meal, Money, Skulls, Hearts, Iron), **Titles** (14, for example Sharm Lord, Leg Day Survivor, Built Different, Mass Monster) and **Home card banners** (8 colored backgrounds for the level card on Home). A title replaces your level title on Home, in Level and on share pictures. A row of **earned titles** lets you pick any level title you have reached (or go back to Automatic) and the new **season titles**: tier 6 gives "<season> Veteran" and tier 8 "<season> Champion" (tier 6 used to say Title but gave nothing).
- **My real rewards.** Set a prize you actually want (a cheat meal, a rest day, new gear) with a coin price. A bar shows how close you are; when you have enough, tap **Claim** and the coins are spent. Five ideas are one tap to add, a price can be changed, and claimed prizes stay in a list (with "again"). It is on the honor system.
- Fixed: the coin balance was held at zero before bonuses were added (a purchase made while you had no earned coins would not have been charged); the balance now adds everything first.
- `tests/rewards.py` (80 checks): the Today card, the chest (locked, once a day, odds, streak bonus, XP), the coin sources and the ledger, buying and equipping titles, banners, confetti and frames, My real rewards (add, price, claim, again, remove), the Home gift, and a phone with none of it saved.

**2.76.0**
- **Every day of My 6-Day Split that has a Lat Pulldown now opens with it.** Only Week A's Day 1 changed: it was the third exercise there and is now the first, with the V-Bar Lat Pulldown right after it and then Incline and Decline Bench Press, as before. Days 4, 8 and 11 already opened with the Lat Pulldown, and the other days have none. Sets, reps, rest and the exercises themselves are unchanged.
- **A copy already on your phone is moved once.** If Day 1 still has exactly the 2.75.0 exercises in the 2.75.0 order, they are re-ordered (the exercises keep their ids, so a set you already ticked stays with its exercise). A Day 1 you have changed is left exactly as it is until its week comes round and puts it back. A copy that was never updated to 2.75.0 gets the new order from that update.
- `tests/weeks.py` now has 95 checks: it also checks that every day with a Lat Pulldown opens with it, and the one-time re-order of a copy with the old order.

**2.75.0**
- **My 6-Day Split is now two alternating weeks.** **Week A** (weeks 1, 3 and 5) is the original six workouts plus the rest day (Days 1 to 7). **Week B** (weeks 2, 4 and 6) is the new set you sent (Days 8 to 14): Chest & Back (Machine & Isolation Flow), Legs, Abs & Calves (Hamstring Pre-Exhaust & Mass), Sharms (Cable & Machine Overload), Chest & Back (Free Weight Power Flow), Legs, Abs & Calves (Quad Pre-Exhaust & Squats), Sharms (Shoulders, Traps & Alternating Arms) and a rest day. 120 exercises in all since 2.91.2 (123 before); every set and rep range is as you wrote it. The Days screen shows "Weeks 1, 3 & 5 · Week A" and "Weeks 2, 4 & 6 · Week B", **Switch week** works as before, and the original exercises come back whenever a week starts (2.74.0).
- **Exercises on the same machine, bar or bench now sit next to each other** (in both weeks). Week A: Day 1 has both barbell presses together and Lat Pulldown right before the V-Bar Pulldown; Day 4 has the Straight-Arm Pulldown right after the Lat Pulldown; Day 6 has the two incline-bench curls together and the cable Pushdown next to the cable Hammer Curls. Week B: Day 8 has the two pulldowns together and the three chest machines together; Day 10 has the four cable arm exercises together; Day 11 has the Deadlift next to the Barbell Row and the two dumbbell presses together; Day 13 has the two preacher curls together and Close-Grip Bench next to Skull Crushers. Everything else stays in the order you wrote it, and heavy lifts still come before finishers.
- **Every Week B exercise uses the exact name from the database**, so last time's weight is found: Hammer Strength Incline Press, Machine Chest Press, Iso-Lateral Plate-Loaded Decline Press, Reverse-Grip Lat Pulldown, Reverse-Grip Barbell Rows, Cable Crossovers, Iso-Lateral Plate-Loaded High Row (Hammer Strength), Machine Shoulder Press, Cable Lateral Raises, Reverse Pec Deck, Front Raises, Smith Machine Shrugs, Cable Curls (EZ-Bar Attachment), V-Bar Pushdown, Cable Overhead Extension, Cable Rope Hammer Curls, Machine Triceps Dips, Dumbbell Wrist Curls, Smith Machine Decline Press, Neutral-Grip Seated Cable Row, Incline Dumbbell Flyes, Dumbbell Pullover, Dumbbell Shrugs, Skull Crushers, Preacher Curls, Rope Pushdown, EZ-Bar Reverse Curls. Eight of your names are now also "other names" of those exercises (for example Incline Hammer Strength Machine Press, Hammer Strength / Machine Shoulder Press, Incline Flyes, Vertical Pad Preacher Curls), so searching for them works. No new exercises were needed: the exercises are still 646 and the programs 59. Two notes: Vertical Pad Preacher Curls is the database's Preacher Curls (marked "Vertical pad." in the notes), and Dumbbell Wrist Curls has "Palms up (supinated) and palms down (pronated)." in its notes.
- **A copy already on your phone is brought up to date once** at the first start after this update: days you never changed take the new order (sets you had already ticked on them move with their exercise), days you changed are left exactly as they are until their week comes round and puts them back, Week B is added and the week plan switched on. Exercise ids in the program now come from the exercise name (so they no longer shift when the order changes). If you were already in week 2, its ticks start over because week 2 is now Week B.
- `tests/weeks.py` now has 84 checks: the two-week plan, the database names, the same-machine order, the new-week reset in Week A and Week B, the wrap-around after week 6, and the update of an old copy.

**2.74.0**
- **Each new week of My 6-Day Split starts with the original exercises.** Finishing the last workout of a week, **Switch week**, or starting over after week 6 puts every day of the new week back the way the program has it: swapped exercises come back, deleted ones come back, ones you added go, and sets or reps you changed return to the program's. Inside a week nothing is touched, so a swap you make on Monday is still there on Friday. A new week also starts with empty sets (unless "Finish keeps logged sets" is on). This is a setting of the program itself (`weekReset`), so other programs behave as before.
- **The split now uses the exact names from the exercise database** (Incline Bench Press, Dumbbell Bench Press, Leg Extension, Squat, Triceps Pushdown, Lateral Raises and so on, 25 changes in all), because PulseTrack remembers last time's weight per exercise name. If your phone already has the split under the old names, the first start after this update renames them once and moves your history, PRs, notes and last-time weights with them, the same way **Clean Up Exercise Names** does it (a weight already saved under the standard name is never overwritten), and says so in a message. Phones that never had the old copy just get the right names.
- **Fixed: on Mondays and Tuesdays the "Family recap is ready" banner failed to draw when the app opened** (an error was written to the log and the banner only came after you left Home and came back). It is now drawn a moment after start-up. `tests/home.py` checks it, and `tests/weeks.py` (new, 42 checks) covers the new-week reset, the rename and the "only once" rule.

**2.73.0**
- **New program: My 6-Day Split: Chest & Back, Legs, Sharms.** A 6-week, 6-days-a-week split with Day 7 off, added exactly as written: **Day 1** Chest & Back (antagonist power and volume, 9 exercises), **Day 2** Legs, Abs & Calves (hamstring pre-exhaust, 10), **Day 3** Sharms (shoulders, traps, arms and forearms, 12), **Day 4** Chest & Back (lat pulldown lead and deadlifts, 10), **Day 5** Legs, Abs & Calves (quad pre-exhaust and squats, 10), **Day 6** Sharms (Smith machine heavy, isolated delts and arms, 12) and **Day 7** full rest. 63 exercises, with every set and rep range as given and "per side" / "per leg" in the notes. Rest times were not given, so they are PulseTrack's usual guess (150 to 180 seconds for the heavy compounds, 45 to 90 for the rest). It is the same workouts for all 6 weeks: add weight whenever you hit the top of the reps. It shows up under **Workout → Programs → More programs** on every phone that updates.
- **One new exercise: Machine Chest Dips** (Chest), with a description and form tips. Fourteen exercises also learned the names used in the program, so they count as the same lift in Done before, history and swaps: Incline Barbell Press, Flat Bench Dumbbell Press, V-Bar Pulldown, Hip Adductor, Hip Abductor, Glute Kickback, Dumbbell Rear Delt Flyes, Front Raise, Smith Machine Flat Bench Press, Iso-Lateral Low Row, Wide-Bar Low Cable Row, Straight-Arm Pulldowns, Spider Front Raise and Iso-Lateral Shrug Machine.
- The program count goes from 58 to 59 and the exercises from 645 to 646. The tests check the new program (weeks, days, sets per day, rep ranges, every exercise known to the library); `tests/smoke.py` has the new counts.
- The first paragraph of this README said 13 themes and 8 fonts; it now says 304 themes and 40 fonts.

**2.72.0**
- **The Pre-workout protocol on Home is now your choice.** Settings → Appearance → Home screen has a new **Pre-workout protocol** line with **Shown / Hidden** (and ▲ ▼ to move it). Hidden removes the row from Home completely, including the "running" countdown. Workout → ⋯ More → Pre-workout protocol is still there if you ever want it. It stays shown by default for everyone else, and **Put the cards back the way they were** turns it back on.
- **It now sits where it should:** right under today's workout. Before, it could end up above it once the cards had been put in order.
- `tests/home.py` (new) checks the default, Hidden, Shown again, the running protocol, the saved choice, the older on/off flag and the reset.

**2.71.0**
- **Way more themes: 304** (was 65), in 18 groups. New groups: **Gym** (Pump day, Leg day, PR day, Deadlift, Beast mode, Rest day…), **Pastel**, **Sweet**, **Gems**, **Metal**, **Space**, **Mood**, **Fonts** (a theme for each new font), and **Pure dark** and **Pure light** (one colour each, 93 of them, with a matching background).
- **More colours:** 110 accent colours (was 42), 67 dark and 42 light backgrounds (was 28 and 18).
- **More effects:** 28 (was 14). New: Rings, Checker, Sunburst, Plaid, Corners, Sunrise, Beams, Diamonds, Confetti, Scanlines, Grain, Twin glow, Waves and Prism.
- **26 new fonts, built in** (they work offline): Inter, Bricolage, Instrument Sans, Carlito, National Park, Jura, Smooch Sans, Poiret One, Arsenal SC, Erica One, Boldonse, Plex Serif, Crimson, Caladea, Baskerville, Young Serif, Gloock, Instrument Serif, Italiana, Plex Mono, Geist Mono, Red Hat Mono, DM Mono, Pixelify, Silkscreen and Handwriting. All are open-licence (SIL OFL), cut down to Latin letters and numbers. The app grows from about 2.6 MB to about 3.1 MB. `tools/make_fonts.py` rebuilds them.
- **Two more corner styles:** **Square** (no rounding at all) and **Pill** (very round), next to Sharp, Normal and Round.
- **A better gallery:** a **search box** (find a theme by name), group buttons that stay put while you scroll, and **Shuffle only** buttons that change just the colour, background, font, effect or corners. Surprise now also uses the new fonts, effects and corners.
- **Still readable on any colour:** the automatic contrast fix is a little stronger for the text on Soft and Outline buttons, and the dark end of every new accent is kept dark enough for gradient buttons.
- `tests/themes.py` now checks all 304 themes at every contrast level and with the Gradient, Soft and Outline buttons, 400 random Surprise looks, that every built-in font loads and that none makes a screen scroll sideways, that every effect is valid CSS in dark and light, the new corner styles, the gallery search and Shuffle only.
- The 58 programs and the 645 exercises are unchanged.

**2.70.0**
- **Many more themes: 65 in eight groups** (Dark, Colour, Neon, Warm, Nature, Light, Retro, Seasons), up from 13. Plus 42 accent colours (was 18), 28 dark and 18 light backgrounds (was 8 and 8), 14 background effects (was 5; new: Spotlight, Horizon, Mesh, Dusk, Vignette, Stripes, Dots, Grid, Stars) and six more fonts that use the fonts already on your phone (Condensed, Rounded, Serif, Mono, Typewriter, Humanist).
- **A theme gallery.** Settings → Appearance → **All 304 themes**: browse by group, tap to use, **Surprise** for a random look, **Save** a look you made (up to 40, in backups), share a look as a short **code** and use a code someone sent you, and **Day/night** to switch between two looks at set times.
- **More ways to make it yours.** New Appearance rows: **Card style** (Filled, Outlined, Raised, Glass), **Buttons** (Solid, Gradient, Soft, Outline), **Tab bar** (Labels, Icons, Floating), **Text contrast** (Soft, Normal, High), **Spacing** (Tight, Normal, Airy), **Motion** (Phone, Full, Less, Off) and **Top bar** (Full, Simple). **Reset look** puts all of them back.
- **Readable on any colour.** Accent text and the main buttons are nudged just enough to stay readable on whatever accent and background you pick, custom colours included.
- New `tests/themes.py`: every theme at every contrast level, every button style in light and dark, all the new options, no sideways overflow, the gallery (browse, use, save, delete, code round trip, wrong code refused, Surprise), 160 random Surprise looks, and the day/night times.
- Not added: extra downloaded web fonts. They could not be fetched while building this version, so the new fonts use what is already on the phone. The 58 programs and the 645 exercises are unchanged.

**2.69.0**
- **A neater look, on by default.** The app was a lot of outlined boxes in different styles. Cards are now filled surfaces with no outline (in dark themes they take a slightly lighter shade so they still stand out), the header's buttons and the tab bar lose their boxes, dashed and coloured outlines are gone (a notice keeps a thin accent bar on its left edge), helper buttons such as Gym mode, Say a set and the Programs tools are quiet text, set rows in a workout have fewer lines, and History and Library no longer repeat their page title in a card. It follows every theme, light or dark.
- **Long program descriptions fold.** On the day list a long description shows two lines and a **More** button, so the days start higher on the screen.
- **A switch to go back.** **Settings → Appearance → Neater look**: **On** or **Off**. Off brings back the boxed look exactly as it was. **Reset look** turns it on again. Choosing a theme does not change it.
- New `tests/looks.py`: the switch, the reset, the description button, and no sideways overflow on any of the nine screens in dark and light with the look on and off.
- The 58 programs and the 645 exercises are unchanged.

**2.68.0**
- **Add your training to your phone's calendar.** **⋯** on a program → **Add to my calendar**. Pick the first workout date, the time, a reminder (none, at the start, 15 or 30 minutes, or 1 hour before), how many weeks and which weekdays. It saves a calendar file (`.ics`) with one event per workout: the day's name as the title, and the program, week, day and every exercise with its sets and reps in the notes. Programs that name their weekdays keep them; two-a-day programs put the morning session at 7:00 AM and the evening one at 5:00 PM on the same day. Adding the same program again updates the events instead of doubling them. Your choices are remembered.
- **Under the hood: the app now builds from plain source files.** `index.html` is made from `src/` (the page, 9 style files and 91 scripts, one per feature) by `tools/build.py`, with `tools/new_module.py` and `tools/bump.py` for new features and releases, and a test suite in `tests/` that opens the real app in Chromium and checks every program's calendar file, the Programs screen, the delete-and-Undo flow and all nine screens. The old patch scripts that made `index.html` were lost; the new files rebuild the very same page, letter for letter. Nothing changes in how the app looks or works because of this.
- The 58 programs and the 645 exercises are unchanged.

**2.67.0**
- **Deleting a program is tidy.** **Delete from this phone** used to open the grey browser pop-up ("eelhawn.github.io says..."). It now asks in the app's own dialog, like the rest of the app: **Delete this program?**, the program's name, what happens to it (a built-in one can be added back with **Add Back a Built-in Program**; one you made or imported cannot be added back later), and that saved workouts in History are kept. The buttons are **Keep it** and a red **Delete**.
- **Undo.** Right after a delete, a toast says **Deleted "..."** with an **Undo** button for 10 seconds. Undo puts the program back in the same place in the list, with the week and days you had done, and as your current program again if it was (unless you picked another one in the meantime). This works for every way of deleting a program.
- The 58 programs and the 645 exercises are unchanged.

**2.66.0**
- **Arnold's Blueprint, Phase 1 and Phase 2 in one program.** "Arnold Blueprint to Mass: Phase 1" and "Arnold Blueprint to Cuts: Phase 2" are now one 8-week program: weeks 1-4 are Phase 1 and weeks 5-8 are Phase 2, six days a week. Every exercise, set, rep and rest is exactly as it was. Day titles start with "Phase 1 -" or "Phase 2 -", and Phase 2's "Monday & Thursday" days are now named one day each. The description says that Phase 2 comes from his Blueprint to Cut, so the program builds first and then leans out; the Blueprint to Mass has a Phase 2 of its own that is not in the app.
- A phone that already has the two old Arnold programs keeps them (nothing on a phone is deleted) and gets the combined one next to them; delete the old two from the Programs list when you like. A new phone gets only the combined one.
- **Three more Ronnie Coleman programs.** Olympia Powerbuilding (4 days, Exercise.com's plan with sets of 2 on the deadlift and squat), a High-Rep 6-Day Split (the version Jacked Gorilla and DMoose publish) and a Coleman-Inspired 4-Day Upper/Lower (Set For Set's own adaptation, not his routine). Each description says where its numbers come from and which are ours.
- The program count goes from 56 to 58: three new programs, and two merged into one. The 645 exercises are unchanged.

**2.65.1**
- **More of Ronnie Coleman's own exercises in the 6-On, 1-Off Split.** I searched out what he is documented doing and worked it into the week: 54 exercises now, up from 41. Back days add behind-the-neck pulldowns, pullovers, hammer curls and more curls; chest days add dumbbell flyes on the flat bench, decline dumbbell presses and pushdowns; legs become one full day (leg extension warm-up, a 12-10-8-4-2 squat pyramid, leg press, hack squat, walking lunges, three hamstring lifts, standing and seated calf raises); shoulders now have his machine lateral raise and press superset, rear-delt cable flyes and behind-the-back shrugs. Sources: Generation Iron, Built for Athletes, Fitness Volt, Iron Man magazine (2005) and Hunt Fitness. A phone that already has the 2.65.0 copy gets the new list by itself the next time the app starts online, as long as you have not edited that program; a copy you edited is left alone.
- Built-in programs are copied to a phone once, so this is the first time a built-in program's exercises can be refreshed on a phone that already has it. It only replaces a copy that is still exactly the old one (same exercises, sets and reps), keeps the day numbers so the week and day you are on stay valid, and leaves anything you edited alone.
- The 56 programs and the 645 exercises are unchanged in number.

**2.65.0**
- **New program: Ronnie Coleman, 6-On, 1-Off Split.** Ronnie's own week, as he described it in an Instagram video with Jeremy Ethier (reported by Men's Health UK): Monday back + biceps, Tuesday chest + triceps, Wednesday legs, Thursday shoulders, Friday back + biceps, Saturday chest + triceps, Sunday rest. "Always six days on, one day off." That report only names the muscle groups, so the exercises are our pick from the lifts he is documented using (back and leg days from Fitness Volt, chest, triceps, biceps and shoulders from Built for Athletes, mostly 4-5 sets of 12), and the program says so in its description. It runs 12 weeks with the same week repeated, and adds the weight whenever you hit all the reps. Phones that already have the older programs get it by themselves the next time the app starts online.
- The program count goes from 55 to 56. The 645 exercises are unchanged.

**2.64.0**
- **Change Each side / Total from the exercise.** Tap an exercise and its sheet has a **How you type it** card: **Weight** (Each side / Each hand / Total) and, where it applies, **Reps** (Per hand, leg or side / Total). Same choice as the label in a workout. It says **auto** until you pick one.
- **Change the past ones too.** After you change it, if older workouts of that exercise are counted the other way, the card says how many and offers **Change them too** (volume, records and strength levels follow). **Undo** puts them back. Past workouts stay as they are unless you tap it.
- No new exercises: still 645, and the 55 programs are unchanged.

**2.63.0**
- **Fix old workouts.** Sets saved before 2.62.0 do not say whether you typed each side or the total, so the app guessed. Now you can tell it: **Settings → Fix old workouts**, the **Older sets look wrong?** link in a strength level sheet, or the one-time Home line about old cable and machine sets. Pick **Each side / Each hand / Total** for the weight and **Per hand / Total** for the reps, tap **Apply**, and levels, records and volume follow. Home says what changed, with **Undo**. Nothing changes until you tap Apply, and only the exercises you touched change.
- **Family recap.** A new card in Progress → Social, above the family board: who won the week, everyone's days, records and points, highlights, who still owes an update (with Ask), **Share as picture** and **Copy as text**. On Monday and Tuesday Home says when last week's recap is ready.
- One-arm and one-leg sets now carry a small "checked" mark, so they are not listed as old.
- When Home has more than one reminder, the most useful one is shown first (a backup reminder comes before a one-time question).
- The 55 programs and the 645 exercises are unchanged.

**2.62.0**
- **Strength levels follow "Each side / Total" and "per hand / Total".** A cable crossover with 30 lb on each side is now graded as 60 lb, the way StrengthLevel counts it; two dumbbells typed as one total are graded per hand; reps typed as a total are graded per hand. Barbell, bodyweight and one-arm or one-leg moves do not change. Your estimated 1RM, records, volume and History still show what you typed. Settings → **Match strength levels** switches it off.
- **More exercises have a level.** Cable crunch, reverse curl, wrist curls, reverse wrist curl, upright row and farmer's walk use StrengthLevel.com's own tables; the carries, the machines added in 2.61.0, jump and clap push-ups, ball and slider leg curls, tibialis raises and neck crunches get an **est.** level. Cardio, stretching, mobility and band-only moves have no one-rep max, so they have no level.
- **The goal planner and lift goals show the weight to type** for your Each side / Total choice.
- Nothing else changes: the 55 programs and the 645 exercises are the same.

**2.61.0**
- **19 more machines, with a description and step-by-step instructions.** LA Fitness does not publish a machine list, so these come from the brands it uses (Life Fitness, Hammer Strength, Cybex, Matrix, Precor) and the machines big gyms like it have. Most of what those gyms have was already in the app; these were missing: **Dual-Axis Chest Press Machine**, **Hammer Strength Super Incline Press**, **Hammer Strength Super Fly Machine**, **Dual-Axis Lat Pulldown Machine**, **Iso-Lateral Plate-Loaded Wide Pulldown**, **Hammer Strength D.Y. Row**, **Iso-Lateral Plate-Loaded T-Bar Row**, **Seated Back Extension Machine**, **Seated Triceps Press Machine**, **Plate-Loaded Lateral Raise Machine**, **Glute-Ham Raises**, **Standing Hip Abductor Machine**, **Iso-Lateral Plate-Loaded Leg Extension**, **Plate-Loaded Linear Leg Press**, **Plate-Loaded Squat Press Machine**, **Smith Machine Front Squats, Good Mornings and Reverse Lunges**, and the Precor **Adaptive Motion Trainer (AMT)**. The library is now 645 exercises. Machines vary from club to club, so use the ones yours has.
- **"What it is" in Form tips.** Each of the 19 opens with one or two sentences on what the machine is and what it trains, then five numbered steps (set-up, grip, the movement, the squeeze, the way back) and a line on the mistake to avoid. The other exercises look the same as before.
- **The names on the machine now find the exercise.** Searching the names printed on Life Fitness, Hammer Strength and Cybex machines now finds the exercise you already had: Hip Abduction Machine, Hip Adduction Machine, Torso Rotation, Seated Biceps Curl Machine, Glute Bridge Machine, Glute Press Machine, Seated Leg Press, Vertical Knee Raise, Pectoral Fly Machine, Iso-Lateral Bench Press and Row, Upright Bike, Total Body and Lower Body Arc Trainer, Concept2 Rower, Assist Dip Chin Machine and more. Nothing you logged changes name or meaning.
- **Two-sided machines ask "Each stack or total?"** like the other cable and machine moves; one-load machines (back extension machine, standing hip abductor) and the Smith machine do not.
- The 55 programs are unchanged.

**2.60.3**
- **"Each stack or total?" on every exercise that can have two sides.** Before, only crossovers, flies and cable presses asked, so on a seated cable row with two stacks the box gave no hint whether to type one side or both. Now every cable and machine exercise that can have two stacks or plates on both sides (about 95 of them: seated cable rows, pulldowns, cable curls and pushdowns, the chest, row and shoulder machines, iso-lateral machines, leg presses, hack squats) shows the amber **Each stack or total?** above the weight box until you tap it and choose **Each side** or **Total**. The choice is remembered per exercise, as before. Nothing is counted differently until you choose.
- **Left out on purpose:** single-arm and single-leg moves, and moves that are one load by nature (leg extensions and curls, calf raises, hip abductors and adductors, kickbacks, pull-throughs, crunch, woodchopper and side-bend moves, rotary torso, pec decks, shrugs, pullover machines).
- The 55 programs and 626 exercises are unchanged.

**2.60.2**
- **New exercise: Smith Machine Chest-Supported Row** (626 exercises in all). Lie face down on a bench under the Smith bar with your chest on the pad, grip the bar and row it up to the bench. It is in **Back**, trains the mid-back, has its own form tips, and also answers to Smith Machine Seal Row, Prone Row and Lying Row. It shows up as a swap for Chest-Supported Row, Seal Rows, Helms Row and the Smith Machine Row, and the other way round.
- The 55 programs are unchanged.

**2.60.1**
- **Russian twists work like sit-ups.** Sit-ups, decline sit-ups, weighted sit-ups and weighted decline sit-ups already read the weight box as "0 = just your body, a number = extra weight on top". Russian Twists, Decline Russian Twists and Weighted Russian Twists did not: their box said plain weight, so a 25 counted as only 25 lb. Now they say **Added · Reps** and **+lbs**, a **0** is just your body, and a number is what you hold or wear on top. One exercise does for the plain and the weighted version.
- **The same for the other body-loaded core moves** the Library had filed under "no equipment": Bent-Over Twists, Broomstick Twists, Seated Twists, Ab Wheel Rollouts, Stability Ball Rollouts, Leg Pull-Ins, Incline Leg Pull-Ins, Stability Ball Pull-Ins, Bent-Knee Hip Raises and Bottoms Up. They now also show under the Library's **Bodyweight** filter. Pallof presses, woodchoppers and bear crawls are not changed, and your own exercises keep the kind you picked.
- **Old sets are read the same way as in 2.54.0**, and their totals are worked out again once: sets typed as 0 already counted your body weight and do not change; a number of half your body weight or more is taken as the whole load; a smaller number now counts as body weight plus that number.
- The 55 programs and 625 exercises are unchanged.

**2.60.0**
- **Dumbbell volume fixed.** The weight button on a dumbbell exercise has always said "Each hand", but volume only counted two dumbbells when the exercise name had the word "dumbbell" in it. Hammer curls, lateral raises, front raises, rear delt flyes, flat bench flyes, kickbacks, Zottman curls, V presses and similar (37 exercises) counted one dumbbell, so their volume was half of what you lifted. Now every dumbbell exercise counts both. Goblet squats, pullovers, overhead extensions, side bends, single-arm and one-leg moves, barbell, cable, machine and band moves, and your own exercises are unchanged. Sets you saved with an explicit Each hand / Total choice are never touched. Personal records and estimated 1RM never used the dumbbell count, so they do not move.
- **Old workouts are worked out once.** The first time you open 2.60.0, past sessions are recalculated. Home shows one line, "Dumbbell volume fixed", with how many workouts changed, and **Undo** and **Got it**. **Settings → Count both dumbbells** is the same switch, any time.
- **Typo check.** Logging a set that looks like a slip (an extra or missing zero, 30+ reps at four times your usual, or weight and reps in each other's boxes) shows **Did you mean 70?** with **Use**, **Keep** and **Let me change it**. It also works in Guided mode, only compares with what you did last time, and does not ask about an ordinary jump up. **Settings → Typo check** turns it off.
- The 55 programs and 625 exercises are unchanged.

**2.59.1**
- **The Reps button is on every dumbbell exercise.** In 2.59.0 it only showed on exercises with "dumbbell" in the name, so hammer curls, lateral raises, front raises, rear delt flyes, flat bench flyes, kickbacks, Zottman curls and others had none, and neither did lunges, step-ups, split squats and chest-supported rows. Now every dumbbell exercise has it (about 200 in all), plus one-sided cable and machine moves (single-arm, single-leg, unilateral). Lunges and step-ups say **per leg**. One dumbbell held in both hands (goblet squat, pullover, overhead extension, leg curl) still has none, since there is nothing to split.
- **It says how it is counted today.** Until you pick, the button shows what the app already does for that exercise, in quiet type. Hammer curls and the raises used to count one dumbbell, so they showed **Reps: total**; since 2.60.0 they count both dumbbells like every other dumbbell exercise and show **Reps: per hand** until you pick (tap it and choose **Total** if you add both arms together).
- The 55 programs and 625 exercises are unchanged.

**2.59.0**
- **Reps: per hand or total.** Dumbbell exercises, one-sided moves (single-arm, alternating, one-leg, iso-lateral and the like) and iso-lateral machines now have a **Reps** button right next to the **Each hand / Total** weight button. Tap it to say whether the reps you type are **per hand** (10 on each arm: type 10, volume counts both hands) or **total** (10 on each arm: type 20, volume counts every rep once). The choice is remembered per exercise and saved with each set, so volume, estimated 1RM, PRs, strength levels, History ("30 × 20 total") and Guided mode all read your reps the way you meant them. Nothing changes until you choose, and past sessions are not touched.
- **The Weak points "Show the other N muscles" button moves down.** Opening it used to leave the button sitting in the middle of the screen above the extra muscles. It now goes to the end of the list, and turns into **Show fewer muscles** there.
- The 55 programs and 625 exercises are unchanged.

**2.58.0**
- **Offline hardening.** The app was already built to run with no internet; this makes sure it really opens, and shows you. A connection that never answers (weak signal, gym wifi that has not logged you in) now opens the saved app after 4 seconds instead of hanging, and a wifi login page can no longer be saved in place of the app. Saving an update is all or nothing, so you never get half a version.
- **Offline status.** Settings → App shows **Works offline ✓** (or **Not saved for offline yet** with a **Save now** button), the Settings list shows it under App, and the side menu shows "offline ✓" next to the version. If the saved copy goes missing the app saves it again by itself when you are online. Installed apps ask the phone to keep the saved copy and your data safe from automatic cleanup.
- Tested: first install, update from the previous version, and then airplane mode with a refresh, a full close and reopen, and every screen; a connection that never answers; a wifi login page; a missing copy repairing itself.
- The 55 programs and 625 exercises are unchanged.

**2.57.0**
- **Weak points, muscle by muscle.** The Weak points card no longer lumps biceps, triceps and forearms into "Arms" (or splits the body into six groups at all). It now ranks 16 muscles: chest; front, side and rear delts; lats, upper back, traps and lower back; biceps, triceps and forearms; abs and core; quads, hamstrings, glutes and calves. It names the exact weakest muscle ("Triceps is your weakest muscle"), suggests exercises for that muscle, and the **Find a day for triceps** button opens Steal a day on the matching muscle. Tap any muscle to see the exercises it was scored from.
- **More accurate, and one lift can't carry a muscle.** Every graded exercise counts, not just the three best; a muscle's main exercises count in full and helper muscles only a little; old and estimated lifts count less. Each lift is held to within a level of that muscle's typical level, and a muscle with one or two exercises is pulled toward your overall level, so a single amazing curl no longer makes your biceps look elite. A muscle is only called behind when two or more exercises back it up; with just one the card says to log another to be sure. Muscles with no exercise of their own say "not graded yet".
- The six-group scores behind the All-Rounder and No Weak Link badges are unchanged. The 55 programs and 625 exercises are unchanged.

**2.56.0**
- **A finished superset or giant set minimizes.** When every exercise in a superset or giant set is done, the whole group folds into one line ("Weighted Chin-Ups + Incline Bench Press · Superset · 5 rounds") instead of staying open as several cards. Tap it to open the group; a slim **Minimize ▴** bar on top folds it again. Nothing folds while any exercise in the group still has a set to do, and nothing you logged changes. It is part of Settings → Simpler screens.
- The 55 programs and 625 exercises are unchanged.

**2.55.0**
- **Minimize a finished exercise again.** When a finished exercise has folded into one line and you open it, a slim bar now stays on top of it ("✓ Exercise done · Minimize ▴"). Tap it to fold the exercise back into its one-line summary. Before, once you opened it there was no way to fold it again. An opened exercise stays open until you minimize it, and a minimized one stays minimized when the screen redraws. Nothing you logged changes, and the bar is gone if you turn off Simpler screens.
- The 55 programs and 625 exercises are unchanged.

**2.54.0**
- **On bodyweight exercises, a number is extra weight.** Push-ups, sit-ups, planks, hanging leg raises, back extensions, bench dips, bodyweight squats and the other bodyweight exercises (about 95 in all) now work like pull-ups: **0** is just your body, **30** is your body plus 30 lb (180 + 30 = 210). Before, a 0 counted your whole body but a 30 counted as only 30 lb, so adding weight made a set count for less. The box says **+lbs**, the column says **Added**, a one-line note shows the sum as you type, and History shows **BW+30 × 12**. Volume, estimated 1RM, PRs and strength levels all use it, and old totals are worked out again once. Dumbbell, cable, machine and barbell exercises are unchanged.
- **The Workout tab opens the Programs page.** Before, it opened the day list of the program you had picked. A running workout still opens from another tab, and tapping the tab again on the workout goes to Programs.
- The 55 programs and 625 exercises are unchanged.

**2.53.0**
- **Strength levels are accurate per exercise.** Each exercise is graded against its own StrengthLevel.com standard for your body weight and sex, using that lift's real ratio at every level (not one factor for a whole group). Dozens of lifts changed, including dumbbell, machine, cable and Smith versions, curls, rows, pulldowns, lunges, hip thrusts and calf raises. Dumbbell Romanian deadlifts are no longer graded as a barbell, and wrist curls, lunge holds, bodyweight triceps extensions and rotator-cuff work are no longer given a level at all. Sets above 20 reps count as 20 so light, high-rep sets cannot inflate a level.
- **Lift ranks and the Strength level card now agree.** They use the same thresholds and the same Male / Female switch, and the best matching lift counts for each.
- **The family board stays fresh.** One update code carries a person's last four weeks, streak, progress and strength, it is attached to every workout, card and challenge you share, and **Paste update** reads it from the clipboard in one tap. People who have not sent anything stay on the board with "updated 3 days ago" and an **Ask for update** button.
- **A fair contest.** Volume and weight are gone. Scores are measured against your own weekly goal (100 points for hitting it, 10 per record), plus Consistency, Streak, Records, Progress (% gain on your main lifts over 4 weeks) and Strength rating. There are weekly 👑 crowns and an 8-week season table.
- Family members need 2.53.0 to see the new update; old codes still work. The 55 programs and 625 exercises are unchanged.

**2.52.0**
- **Simpler screens.** Home shows one reminder at a time (with a "+ 2 more reminders" line), finished exercises on the workout screen fold into one line, and the day list opens only this week. All three are on one switch in Settings, and everything folded opens with a tap.
- The 55 programs and 625 exercises are unchanged.

**2.51.1**
- **The light look no longer hides text.** Many numbers and labels were white (or pale yellow) on a white page, so they could not be seen. Fixed on the Progress screen (the Year in review numbers, the month names and day numbers in the training calendar, the Rewards frames and shop names, the deload banner, rank names, "Plateau check"), the workout screen (the "0 / N sets" count, "+XP", "Drop"), the leaderboard search, the mobility session, the one-rep-max attempt card, the stopwatch pause badge and the stretch list. The dark look is exactly as before.
- **Easier to tap.** The small buttons under an exercise name (**Form tips**, **Clips**, **Bar path**) and the **Rest** buttons now have a taller tap area (the look does not change), and so does the ✕ on the "See it" tip.
- The 55 programs and 625 exercises are unchanged.

**2.51.0**
- **Guided mode runs supersets and giant sets as one screen.** Each exercise in the group gets its own weight and reps boxes (with + and −), and one **Log round** button logs the whole round. Before, guided mode walked through each exercise of a superset separately, all its sets, then the next, which is not how a superset is done. Add or remove a round with **＋ Round** / **− Round**, swap one exercise from its own card, and Prev and Skip move a group at a time. The Log button stays above the rest timer. Lone exercises work as before.
- **Guided mode in the light look** now shows its title, weights, reps and buttons (they were white on white).
- The 55 programs and 625 exercises are unchanged.

**2.50.1**
- **Reopen where you left off.** When the phone closed the app, it used to start on Home, even though your sets and the workout timer were still there. Now it opens on the screen you were on (a workout, the list of days, History, Progress and so on) at the same scroll position. Workouts are remembered for 12 hours, other pages for 3. Switch it off in Settings.

**2.50.0**
- **Build me a program: Pick my own muscles.** A new split where you choose the muscles for every day and how many exercises each gets (1 to 8), add rest days where you like, copy a day so it repeats with the very same exercises, and pick the superset pairs (chest ↔ back, biceps ↔ triceps, quads ↔ hamstrings, abs in pairs). Choose Classics, Balanced or Mix it up for the exercises. A preview lets you swap, remove or shuffle before saving. 1 week or 4 weeks with progression. See "Build me a program, pick your own muscles" under Programs.
- **Build me a workout** no longer picks cleans, rollouts or crawls, because those were odd choices for a general session.
- The 55 programs and 625 exercises are unchanged.

**2.49.1**
- **The custom 6-day split from 2.49.0 is removed again.** Phones that received it lose it on the next start; workouts already logged with it stay in History. The new exercise **Decline Russian Twists** stays (625 exercises).

**2.49.0**
- **A custom 6-day split.** New built-in program *Custom 6-Day: Chest & Back, Legs, Sharms*: Sunday is the only rest day; chest and back alternate in back-then-chest supersets (4 chest, 5 back); legs with 7 leg exercises, 2 ab supersets and 2 calf exercises; shoulders (5) with biceps (3), triceps (3) and forearms (1). Each day appears twice a week with the same exercises. The exercises, sets, reps and rests are ours and can be edited. It is listed under More programs, not Pro plans.
- **New exercise: Decline Russian Twists** (625 exercises in all), with form tips.

**2.48.0**
- **Fewer, better programs.** Nine weekly programs of three days or fewer that were not full-body are retired: Mike Mentzer's Heavy Duty, Heavy Duty A / B / C and Ideal Routine, Frank Zane's 3-Workout Rotation, Steve Reeves' Classic Physique 3-Day, Larry Scott's 20-Inch Arms, Jay Cutler's Modern Back & Delts Days, Kris Gethin's Superset Thrasher & Quad Radical and Arnold's Superset Chest & Back (**55 programs** now). A phone that still has one loses it on the next start; logged workouts stay. Kept as full-body: Frank Zane Beginner Full Body, Reg Park 5x5 and Arnold's Golden Six. Steal a day no longer offers days from the retired programs.
- **Longer programs.** 37 programs that were one week on repeat now run for 4 to 12 weeks (see [Programs that run for several weeks](#programs-that-run-for-several-weeks)). Weeks as published are kept as published; the added weeks (Build, Push, Deload) are labelled as ours. Phone copies are upgraded in place without touching your edits or progress. Week plans can now name their phases, and the week bar and days list show them.
- **Exercise names tidied.** 147 names used by programs (Leg Extensions, Lat Pull Down, Pullups, Dips, Butterfly and so on) were not in the exercise library and were only matched by guessing from the name. Each is now a listed alias of the exercise it is, so Done before, similar exercises, records and history group them with the right exercise. Programs and logged history keep their names.
- **Week layout fixed.** USN 5 Day Mass Plan's two rest days were stored as exercises and counted as workouts; Arnold's Blueprint to Cuts phase 2 listed three of its six days; Shred with Buendia's two phases had no weeks.
- The Playlist presets use each program's own length.

**2.47.0**
- **Coach mode.** Cardio & Sports → Coach mode, for running a practice from one phone: teams and rosters (paste a list), a stopwatch that times many athletes at once (Start all with a countdown, Start next, or tap a name; taps stamped at finger-down; undo, reset, ranked live, personal bests flagged, survives the app closing), 22 ready-made drills plus your own (timed, held, measured or counted, in cm or inches), a Group timer with Tabata and circuit presets where named stations rotate groups round the room with beeps, voice and a screen that stays awake, gear counted out before and in after practice with what did not come home flagged, and a text summary and CSV export. All on the phone and in your backup.

**2.46.0**
- **Bar path and bar speed.** A 🎯 Bar path button on barbell lifts: tap the plate's edges, press record, and the path is drawn live while a small on-phone tracker follows the plate. Results show the path over the first frame coloured by speed, average and best speed (m/s), velocity loss, range of motion and per-rep up speed, peak, time up and drift, with a shareable picture. Works on clips you already filmed too (Form clips → Track bar path). Nothing is uploaded and no model is downloaded.
- **Studio mode for progress photos.** In the guided camera: full rule-of-thirds grid, centre line, head and feet marks, a level, a light meter that compares with your last photo, Lock look / Saved look for exposure, white balance and focus (where the phone allows it), and a room-lighting checklist you can also open from Body → Progress photos.
- Form clips: a 🎯 line under each tracked clip, the speed on its card and a "Record with bar tracking" button on every exercise page.

**2.45.0**
- **Mods (your own CSS).** Settings → Mods & Custom CSS: named CSS mods you switch on and off and put in a load order, with a live-preview editor, starter mods (square corners, soft and round, accent outlines, accent glow, aurora background, condensed font, no animation), `.css` import and share, and web fonts that keep working offline. A new or changed mod has 15 seconds to be confirmed with Keep, or it switches itself off, so a bad stylesheet cannot lock you out. "Use my mods" and `#nomods` turn them all off. In backups.
- **Pre-workout protocol.** Tap it on Home before you leave: Taken starts a countdown for each step (eggs + bananas 60 min, creatine + caffeine 45 min by default, both editable), with a chime, buzz and spoken ping when each is ready, an optional lift time that tells you when to take each, and "Phone alerts" to save real alarms to your calendar.
- **Hype track for PR attempts.** Pick a song from your phone; tick Attempt 2 in the PR planner and the rest timer before Attempt 3 starts, and when it hits zero your song plays from the second you chose. Ladder steps now start their own rest timers (a switch turns that off), with a countdown pinned at the top of the plan. The song stays on the phone and is not in backups.

**2.44.0**
- **A heavy work day reshuffles your week.** Mark Heavy with a leg or back day up next and the Work card offers the lightest day left in the program to do today instead (for example Chest & Arms instead of Legs). The skipped-over day stays up next, nothing is marked done, and one tap puts it back.
- **Physique blueprint.** Body → Physique blueprint: Casey Butt's natural ceilings for chest, arm, forearm, neck, thigh, calf and lean bodyweight from your height, wrist and ankle, compared with your own measurements, with a button to find a day for the part that is furthest behind.
- **Form clips.** Film a set (or pick a video), keep it with the exercise on this phone, and watch it slowed down to 0.25×, a frame at a time, or side by side with an older clip. Not part of the backup file.

**2.43.0**
- **Steal a day.** Programs → Steal a day (also on a program's ⋯ menu, the workout screen's ⋯ More, and the Weak points card): pick a muscle or search an athlete and get the best days for it from every program, ranked by how many hard sets hit it. Do the day now as a Freestyle workout, add it to a program you made, or start a new program from it. Built-in programs are never edited.
- **Program playlist.** Programs → Playlist: line up programs and deload weeks with a number of weeks for each (8 weeks CBum push/pull/legs, 1 deload week, 8 weeks Arnold's double split). Each stage becomes your current program at Day 1 when its weeks start; Home shows the stage, the week and what is next; the Training year section on Progress shows the whole chain with dates; Skip, +1 week and Stop are in the playlist sheet.
- **Find a day for your weak point.** The Weak points card on Progress → Strength has a button that opens Steal a day set to your weakest muscle group.

**2.42.0**
- **40-second timers on the right sets.** A timer button now appears only on the sets whose own target is a time: in "8-10, 8-10, 40 sec, 40 sec" just sets 3 and 4. Each set's reps box shows its own target. On weighted sets the timer no longer writes seconds into the reps box (they would have produced a fake 1-rep-max record); it saves the seconds and you type the reps. Planks and other bodyweight holds work as before. This fixes Chris Bumstead's timed sets, which had a timer on every set before.
- **What you've moved:** Progress → Overview shows your lifetime volume as semis, mini excavators, pickup trucks, pallets of sod, yards of mulch and bags of concrete or topsoil, with a Share button.

**2.41.0**
- **Chris Bumstead's push / pull / legs split** (64 programs in all): Push Day 1, Pull Day 1, Legs Day 1, Push Day 2, Pull Day 2, Legs Day 2 and a rest day, with his heavy sets, timed 40-second sets, supersets and drop sets as Fitness Volt reported them from his 2019 video. The description says what is from the source and what is our arrangement. Existing phones get it automatically on the next start; programs you already have are untouched.

**2.40.0**
- **Two-a-day programs, and a Programs screen that opens with them.** Four new programs with morning and evening sessions: Arnold's double split as its own program, Jay Cutler's two-a-day cycle (3 on, 1 off, 2 on, 1 off), Dave Draper's double-split days from his 1964-65 logs, and Lou Ferrigno's peak two-a-days (63 programs in all). Each description says what is from the source and what is our arrangement. Existing phones get them automatically on the next start; programs you already have are untouched.
- **Two-a-day shelf on the Programs screen:** a row of sunrise-to-night cards under your current program, each showing its morning and evening session. New **Two-a-day** filter chip, a small **AM+PM** tag on the rows, and search finds them ("two-a-day"). Franco Columbu's 14-day rotation and the 12-week Arnold plan (weeks 10-12) are on it too.
- **The day list shows the two sessions:** a sun or moon tag with the weekday, a gold bar for morning and an indigo bar for evening, the pair joined into one block, and a short note on how a two-a-day program runs. The progress line says "sessions done". Works for your own programs named like "Mon AM: Chest" / "Mon PM: Arms". Works in light and dark.
- A one-exercise session now says "1 Exercise" instead of "1 Exercises".

**2.39.0**
- **15 more programs from the greats** (59 in all): Dorian Yates' 1987-92 build; three from Mike Mentzer (Heavy Duty A/B/C rotation, the "Ideal Routine", and his traditional 5-day split); Chris Bumstead's 2024 off-season 9-day split; two from Flex Wheeler; Lee Priest's full-body week with his arm day; Ronnie Coleman's back and leg specialization; Jay Cutler's modern back and delts days; Nick Walker's weekly split; Kris Gethin's Superset Thrasher and Quad Radical; Arnold's superset chest and back; Kai Greene's 5-day split; Vince Gironda's 10-8-6-15. Existing phones get them automatically on the next start. Programs you already have are untouched.

**2.38.0**
- **Each side or total weight, per exercise.** Cable, machine and dumbbell exercises get a tappable label above the weight box (**Each side · Reps** / **Total · Reps** / **Each hand · Reps**) and a sheet to choose, with a 25-or-50 example. Volume counts both sides for Each side and once for Total, so 25 each side equals 50 total. Cable crossovers and flies ask (**Each stack or total?**) until you pick. Remembered per exercise, included in backups, kept when exercise names are cleaned up, and shown next to the weight in Guided mode. Only workouts saved from now on use it; past sessions are not changed.

**2.37.0**
- **22 new pro bodybuilder programs** (44 in all): Mike Mentzer's Heavy Duty; three from Frank Zane; Chris Bumstead's off-season 8-day split; Layne Norton's PHAT; Steve Reeves; Lee Haney; Kevin Levrone; Sergio Oliva; Reg Park 5x5; Dave Draper's 1960s journals; Dexter Jackson; Larry Scott (6-day split and 20-inch arms); Vince Gironda's 8x8; Arnold's Golden Six; a Jay Cutler 4-day split; Franco Columbu's 14-day rotation; Big Ramy's 5-day split; and two collections of signature leg days and upper-body days. Each is written from a published source (credited in the table above and in the program's description). They arrive on phones by themselves; a program you deleted stays deleted.
- **The Programs screen is easier on the eyes:** a Current program card, the tools in one compact grid, search (names, athletes, workouts and exercises), filter chips with counts, and one slim row per program with a ⋯ menu for Share, Make current and Delete. Programs are grouped as Your programs, Pro programs and More programs.
- **Say a set rebuilt.** It now understands spoken numbers ("one eighty five for eight"), plates, "225 x 5", bodyweight moves and "for" heard as "4". It shows what it heard and lets you fix the exercise, weight and reps before logging, says plainly why it can't listen when it can't (no internet, mic blocked, iPhone Home Screen app) and lets you type the set instead. Settings has **Ask first**, **Log right away** (with Undo) and **Off**.
- Programs now carry `pro`, `goal`, `level` and `perWeek` labels (also on the 22 older ones).

**2.36.0**
- **Guided mode can add and remove sets.** **+ Set** and **− Set** under the set chips. Sets you add show as dashed **S4+** chips, and **✕ Skip set** on an extra set just deletes it (skipping an exercise also drops its unlogged extra sets). The all-done screen offers one more set. Removing a set from the middle moves later logged sets up.
- **Guided mobility:** six hands-free timed routines (back relief, hips and legs, shoulders and upper back, hands and grip, after-work reset, pre-lift warm-up) with a countdown ring, Get ready, left and right sides, beeps, pause, skip, back and +10 s. A suggestion from your heavy work days, flagged injuries or recent training. A finished routine gives the recovery map about 15% credit for the areas it covers, and Home offers back relief on a heavy work day.
- **PR attempt planner** (Progress → Strength): target and test day, a taper week, and an attempt-day warm-up ladder with plates per side. Home reminder in the last week.
- **Machine setup notes:** a per-exercise, per-gym note ("seat 4, pin 7") on the exercise card and in guided mode. Settings has a switch to show the button on every exercise.
- **Deload check fix:** a week still in progress was compared against full weeks, so two sessions early in the week could look "light" and reset your streak of hard weeks. The current week is no longer judged until it is over.
- **Clean-up:** seven unused helpers removed; "1 sets" style wording fixed in nine places; the two muscle maps no longer share one gradient id (a hidden map could break the other's shading); the Close settings and Close plate calculator buttons now have labels.
- **Offline fix:** the service worker's file list named `icon-512.png`, which is not in the repo. If any listed file is missing, the browser refuses to save the whole list, so nothing is stored for offline use. The list now has only files that exist. (The icon itself is built into `manifest.json` and nothing else used the file.)

**2.35.0**
- **Training year calendar, much bigger:** it was a strip of tiny squares. It now opens as a month calendar with big day squares, a ring on today, month arrows and three tiles (active days, longest run, best month). The **Year** view is back with 20 px squares, month and weekday labels, and it opens scrolled to the latest weeks. Tap a day to see what you did and open that workout.
- **Closest to leveling up and goal planner** on Progress → Strength. See the five exercises nearest their next strength level, tap one to pick Intermediate, Advanced or Elite and get the gap, a weeks estimate, and targets along the way. Weight lifts can be saved as a lift goal.
- **Weak points** on Progress → Strength: muscle groups ranked by strength level, the one that is behind, and exercises to add. Moves that are not in the library are sorted into a muscle group by name so they still count.
- **Level-ups:** the workout summary now lists exercises that reached a new strength level. New badges for Intermediate, Advanced and Elite lifts, **All-Rounder** and **No Weak Link**.
- **Deload check** on Progress → Overview, with a real **deload week**: lighter weights and a set fewer in the Last time hint and in built workouts, a Home card with the days left, and the older easy-week card now shares the same switch (it used to be separate).
- **Busy-season version** of any program: 2 to 4 full-body days of 30 to 60 minutes, saved as a new program.
- Everything stays offline. (RPE/RIR logging was left out on purpose.)

**2.34.0**
- **Progress is organised:** the page now has six tabs (Overview, Muscles, Strength, History, Rewards, Social). Before, about 18 collapsed sections (level, season, quests, badges, buddies, report cards and more) sat under every tab, so you had to scroll past them whichever tab you were on. Each one now lives under the tab where it belongs, in labelled groups. Section rows have an icon tile and a one-line description (the Badges row shows how many you have). Recent PRs moved to Overview, and the monthly recap moved to History. Season starts closed so Rewards is not a wall of cards. The tab bar and rows work at 320 px wide and on a desktop screen, and everything keeps working as before (opening a section, sharing, re-rendering keeps your tab).
- **Plateau check fix:** when nothing was stuck, the Plateau check card showed twice and its fold opened empty. It is now one row that opens to the card.

**2.33.1**
- **Bodyweight strength levels use the real tables:** the "Strength levels · every exercise" card now grades bodyweight moves against the published StrengthLevel.com standards for your body weight (men and women). Pull-ups, chin-ups, dips and muscle-ups are compared by one-rep max with added weight (assisted reps count as negative). Push-ups (and incline, decline, diamond, archer, pike and handstand versions), bench dips, sit-ups, crunches, leg raises, toes to bar, ab wheel, inverted rows, back extensions, bodyweight squats, pistols, calf raises, Russian twists and mountain climbers go by reps, and planks and side planks by time. Added weight counts toward the reps. Lunges, split squats, step-ups and calf raises are graded by reps when you log no weight. Holds without a published table (hollow hold, L-sit, dead hang, wall sit) and a few look-alikes are scaled estimates, marked "est." Carries, bands, negatives, jumps and grip tools stay ungraded.

**2.33.0**
- **Strength levels for every exercise:** on Progress, under Strength, a new card grades each exercise you have logged as Beginner, Novice, Intermediate, Advanced or Elite for your body weight (men or women, same switch as the big-lift card). Search any exercise, filter by muscle group, and tap one to see what each level takes. Bench, squat and deadlift use the StrengthLevel.com tables; every other exercise is an estimate scaled from those (a dumbbell curl is a share of the press, a leg extension a share of the squat). Pull-ups and dips go by bodyweight, and push-ups, sit-ups and similar by reps. Timed holds, carries, bands and jumps are not graded.
- **Big lifts are now the big 3:** overhead press and barbell row are gone from the big-lift goals, the strength card and the lift ranks (overhead press badges stay). Smith machine bench and squat now count on the strength card too.

**2.32.1**
- **Smith machine counts:** Smith machine bench (Smith Machine Flat Press) and Smith machine squats now count as Bench Press and Squat for your estimated one-rep max, lift ranks, strength badges, big-lift goals and the wall of fame.

**2.32.0**
- **Feels better while you train:** after each set you see how many pounds you beat last time, and a new record gets a banner, confetti and a sting. Pick a sound pack (Soft, Arcade or Off) in Settings. The rest timer shows what is up next, a slim session bar shows sets done and XP earned, and **Guided mode** (More menu) walks you through one set at a time with big buttons.
- **Seasons, challenges and rewards:** 12-week seasons with eight reward tiers, five weekly "boss" challenges, a daily check-in streak, and a **rewards shop** where coins buy accent colors, profile frames and confetti styles.
- **Body page:** a guided camera with a ghost outline, grid and self-timer, a weekly photo reminder, a **before/after slider** you can share as a picture, measurement trends with goals and dates, a **goal physique** plan (lean, recomp or bulk) with calories and protein, and a **muscle map** on Progress that shows which areas are lagging, with a one-tap workout for them.
- **Train together (no accounts):** start a **family challenge** on one stat for the week; **Buddies** lets you send a finished workout (with a link so a friend can do the same session), see their results and cheer them on; the **Wall of fame** shows everyone's level, badges, streak and best lifts with a crown for each top lift. Everything travels as codes you paste into any chat.
- **Smart help:** one gentle nudge on Home (a muscle you skipped, one workout from your goal, streak at risk, photo due, challenge ending, welcome back), a short coach message after each workout, and a **monthly report card** with letter grades for consistency, strength and volume plus next month's focus. Nudges live inside the app only. They are not push notifications. Photos stay on your phone.

**2.31.0**
- **Things to chase:** XP and levels with titles and unlockable profile frames, a weekly goal ring, a goal streak with monthly freezes, three weekly quests, lift ranks, milestone and secret badges (109 badges in all), a year in review, and a family head-to-head with weekly 👑 winners.
- **Home:** one compact card shows your weekly ring, level, XP bar, quests and streak. Tap it to open everything on the Progress page.
- **Celebrations:** level-up, rank-up, goal-hit and streak screens with confetti, and a **Share** picture for each (and for any badge).
- **Existing progress is not announced again:** levels, ranks and badges you already have are quietly counted on first launch.

**2.30.0**
- **New badges (76 of them):** every badge has a tier (Bronze, Silver, Gold, Platinum) and its own medal with a ring that fills as you get closer. Lines: workouts, hours trained, big sessions, week streaks, total lifted, personal records, bench/squat/deadlift/press milestones, early bird, night owl, weekend warrior, body weight logs and exercise variety.
- **Progress page → Badges:** an earned/tier count, a **Next up** card for the badge you are closest to, category filters, and a grid showing the date you earned each one. Tap any badge for its details and progress.
- **Unlock celebration:** a full-screen medal reveal when you earn a badge (after a workout). Badges you already had are not announced again.

**2.29.2**
- The drag grip on exercise cards is gone (it was easy to hit while scrolling). Reorder with the up and down arrows.

**2.29.1**
- **Fix:** in Gym mode the exercise name no longer disappears.
- **Tidier workout screen:** Share day, Copy day, Skip day and Clear progress are now behind one **⋯ More** button.
- **Tidier Programs screen:** **Build me a program** on top, then a neat grid: Create your own, Paste a program, Import a file, Stretch routine.

**2.29.0**
- **Bottom tab bar:** Home, Workout, History and Progress along the bottom (the ☰ menu stays at the top). Workout takes you to your current workout, or to the day list or Programs. It hides while you are typing a weight. Turn it off in **Settings → Bottom tab bar**.
- **Landscape and tablets:** on a tablet or with the phone turned sideways, the bar becomes a rail down the left side, the page gets wider, and on a large tablet the exercise cards, Home cards and Progress cards sit in two columns.

**2.28.0**
- **How do you feel today?** (in Build me a workout): sleep, overall soreness and muscles to skip today. Poor sleep or very sore = a set fewer on each; sore muscles are left out. Today's answers reset tomorrow.
- **Injuries** (Settings, and the same block in the build sheet): Shoulder, Elbow, Wrist, Lower back, Knee, Hip. Built workouts leave out exercises that load that joint, until you turn the flag off.
- **Stretch & mobility routine** (Programs screen), and **Stretch for 5 min** on the finish screen. Pick full, upper or lower body and 5 or 10 minutes; each hold has the timer button.
- **Progress page, new sections:** **Weekly report card** (last 7 days vs the 7 before, **Share as picture**), **Badges** (workouts, week streaks, total lifted, PRs, bench/squat/deadlift club milestones; a toast when you earn one), **Lift goals** (pick a lift and a target; shows progress and roughly when you will get there from your last 12 weeks), **Training year** heatmap, **PR timeline**, and **Family board**.
- **Family board:** set your name, **Copy my code** (or Share), and paste the codes your family sends you. It ranks this week or last week by workouts, then volume. No accounts; codes only hold your name, week and totals.

**2.27.0**
- **Build me a program** (Programs screen): pick a split (Push/Pull/Legs, twice a week, Upper/Lower, Full body), 1 or 4 weeks, time, goal and equipment. Every day is filled in by the workout builder and saved in Programs. 4 weeks is a wave: week 2 one more rep, week 3 one more set on the big lifts, week 4 an easy week.
- **Make a 4-week version with progression** on the day list of your own programs.
- **Paste a program** (Programs screen): paste text like "Bench Press 4x8" (a line without sets x reps starts a new day), check the preview, save.
- **Copy day** on the workout screen, (reorder exercises with the up and down arrows).
- **Easy-week suggestion** on Home after 4 steady weeks (2+ workouts each); **Start easy week** makes built workouts one set lighter for 7 days.
- **Suggested today** on Home when you have no program.
- **Training days** (Settings): Home shows a rest day with your recovery, or a training day.

**2.26.0**
- **Build me a workout, more options:**
  - **Goals:** added **Muscle size (volume)**, **Strength-endurance** and **Pump day** (machines and cables, 12 to 20 reps, short rests).
  - **Focus on a weak spot:** pick a muscle, or **Least trained lately**, and it is added to the workout with an extra exercise.
  - **Warm-up** (1 to 2 mobility moves first), **Cool-down stretches** (up to 3, for the muscles you trained) and a **Cardio finisher** (5, 10 or 15 minutes on a machine your gym has).
  - **Circuit** and **HIIT (timed)** styles: every exercise back to back, rest only after the last one, same rounds for all (HIIT is 40 seconds each).
  - **Never show it:** removing or swapping an exercise offers **Never show it**. Hidden exercises are listed in **Settings → Hidden exercises** with **Show again**.

**2.25.0**
- **Finish screen "vs last time":** shows how the volume compares with the last time you did this same day, and how many lifts went up or down.
- **Gym mode:** huge inputs and buttons, high contrast, and only what you need mid-set. Turn it on with the **Gym mode** button at the top of a workout, or in Settings.
- **Timed sets:** planks, holds, hangs and carries (and any exercise with a target like "45s") get a ⏱ button on each set. It counts up, or down from the target, and fills the reps box with the seconds.
- **Drop set button:** **↓ Drop** on an exercise adds a drop set (tagged D) at about 80% of your last weight.
- **Repeat last workout** in the menu and on the finish screen.
- **Voice logging:** **🎤 Say a set** on the workout screen. Say "bench 185 for 8" and the next open set of that exercise is filled in. It needs a browser that supports speech recognition (Chrome on Android does; iPhone Safari may not).
- The plate picture under barbell sets (already there) is unchanged.

**2.24.0**
- **Automatic safety copies.** A copy of your data is kept on the phone once a day (newest 8), with a one-tap Restore in Settings → Data & Backup. Going back saves a copy of the current state first.
- **Backup reminder after 7 days** instead of 14.
- **Undo** after deleting a workout or a body entry (10 seconds).
- **Text size** has three steps: Normal, Large, Extra large.
- **History loads the newest 60 workouts** with **Show 60 more**, so it stays fast with years of workouts.
- **Plateau check folds to one line** on Progress when nothing is stuck.
- **Smaller fixes:** the weight box shows a dash instead of repeating "lbs"; the plate calculator icon steps aside while the timer shows so page titles are not cut off; green buttons are a slightly deeper green so white text is easier to read; future days in This week are easier to read in light mode.

**2.23.0**
- **The rep range in each box is no longer cut off.** On the workout screen the target (for example "10-12" or "12-15") showed as "10-" or "12-". The whole range now fits, on big and small phones.
- **A workout is saved on the day you started it.** Starting at 11:40 pm and finishing at 12:25 am used to put the workout, the calendar mark and the streak on the next day. Now it counts for the day you started. A timer left running for days does not back-date anything.
- **Small buttons are easier to hit.** The set type button (R / W / D / F), move, swap and remove, the rest +/-15 buttons, Select, the month arrows, delete a body entry, and on Home Skip this workout, Calendar and Yesterday? have bigger tap areas. They look the same.
- **Small grey text is a little brighter in dark mode** so labels, dates and hints are easier to read in a bright gym.
- Screen readers now announce the menu close button and the set check button.

**2.22.0**
- **A much shorter Home screen.** Home was about two screens of cards. It now fits on one screen and shows only what you use every day: today's workout (with a small Skip link instead of a big button, and no long description), the **Start training** row as three small buttons, **This week**, and a one-row **Work today**. **Last workout**, **PRs this month**, the **Search** bar, the nine shortcut tiles and the **1RM Trophy Room** are off by default. All of them are still in the ☰ menu or in Progress and History, and each card can be switched back on in Settings → Home screen.
- **The menu has what the tiles had.** **My Exercises** is now a row in the menu and **1RM Calculator** sits next to the Plate Calculator and Tabata Timer under Gym tools.
- **Every phone gets the shorter Home once** when it updates (a saved Home order from 2.21.0 is replaced by the new short one, and a short note says where things went). Your changes after that are kept.
- **Work today** is a single row (the label and the three buttons side by side), and it only adds a line of text on a heavy day.

**2.21.0**
- **A tidier Home screen.** The cards now run in the order you use them: today's workout, a **Start training** row (Build a Workout, Empty Workout, Cardio & Sports), **This week** (with your streak and a Calendar button), Work today, Last workout, PRs, Search, then the shortcuts in three labelled groups (**Train**, **Track**, **Tools**), then the Trophy Room. The two sizes of shortcut tile are now one size, the duplicate Consistency card and Build card are gone, and Work today is one quiet row until you use it. A phone with its own saved Home order is moved to the new order once (hidden cards stay hidden); Settings → Home screen still lets you change it.
- **A tidier side menu.** Your current program is at the top, then three quick actions, one short list of pages with the current page marked, the gym tools, and the calendar folded away until you want it. The program card now says "NO PROGRAM" and "Tap to choose a program" when none is chosen.
- **Build Workout gives a different mix every time.** A weighted draw instead of always the same best picks, steering away from what it handed you recently and what you did in your last three workouts. **Variety**: Favourites, Balanced, Mix it up (default).
- **Build Workout: lock, swap, remove and add** an exercise from the result, and **Shuffle the rest** keeps what you locked.
- **Build Workout: more options.** New things to train (Lower body, Chest & back, Shoulders & arms, Glutes, Core), times from 15 to 90 minutes, a **Tone & endurance** goal, **Equipment** (Dumbbells, Machines & cables, Barbell, Bodyweight), **Number of exercises**, **Supersets**, and a **Core finisher**. Build and Shuffle stay at the bottom of the screen while you scroll.
- Upload `index.html`, `sw.js` and `README.md`. `exercises.js` and `programs.js` are unchanged.

**2.20.0**
- **A weight of 0 now means bodyweight.** Type 0 as the weight of a set on any exercise and the set counts your body weight from Body & Photos as the load, so push-ups, sit-ups, lunges and the like get volume, an estimated 1RM, PRs and a progress chart. The box shows **BW**, History shows **BW × 12**, and "Fill in", "↺ Last" and the next-time suggestion keep it as a bodyweight set. An empty box still counts as nothing. Pull-ups, chin-ups, muscle-ups and dips already worked this way and are unchanged. Log or change your body weight and old bodyweight sets are worked out again.
- Upload `index.html`, `sw.js` and `README.md`. `exercises.js` and `programs.js` are unchanged.

**2.19.0**
- **Share one workout day.** After you edit a day, **Share day** sends it as a link. Whoever opens it picks a program and a day, and that day is replaced with yours. Their own day is kept underneath, so **Clear Progress** (or **Reset All Days**) puts their original back, name and length included. There is also **Programs → Paste a Share Link** (works for a day or a whole program) and a **Just do it once (Freestyle)** option that leaves their programs alone.
- **Build me a workout.** Pick the muscles (or let it pick the freshest), 20 to 75 minutes and a goal, and it builds a session from the library using what your gym has, what you have been doing and how recovered each muscle is. It opens as a normal Freestyle workout. On Home and in the side menu.
- **Work check-in.** A Home card asks how hard work was today (Light or off, Normal, Heavy). A heavy day counts in the recovery map for back, grip and legs, keeps the suggested weight for those lifts where it was, and makes Build me a workout go easier. Switch in Settings → Workout Screen.
- Upload `index.html`, `sw.js` and `README.md`. `exercises.js` and `programs.js` are unchanged.

**2.18.0**
- **Similar exercises now only suggests exercises for the same muscle.** Before, it matched the movement, so a chest dip suggested triceps dips, a push-up suggested diamond push-ups, a barbell row could suggest a shoulder raise and a deadlift suggested Romanian deadlifts. Now every one of the 624 exercises has a muscle (26 in all: chest, lats, mid-back, lower back, front, side and rear delts, traps, biceps, triceps, forearms, quads, hamstrings, glutes, abs, obliques and so on) and the list only offers that muscle. Inside the muscle it is still ordered by movement, equipment and grip, and the muscle is shown above the list.
- **When you create your own exercise you can choose its similar exercises** (up to 6) and, for shoulders, back, abs and forearms, which part of the muscle it works. Your picks come first, marked "Your pick", and your exercise shows up under the ones you picked. Old exercises you made before this update get their muscle worked out from their name.
- Every list was checked by reading it. Fixed on the way: Chest-Supported Dumbbell Front Raises was being read as a row; Reverse Nordic Curls is now matched with sissy squats and leg extensions; "run" was matching "crunch", so Tabata ab circuits were suggested for the treadmill; Prone Trap Raises is now grouped with the other prone raises and rear delt exercises.
- A few muscles have only a few exercises, so their lists are short: adductors (3), neck (2) and reverse curls (5). Add exercises to those and the lists grow.
- Upload `index.html`, `exercises.js`, `sw.js` and `README.md`. `programs.js` is unchanged.

**2.17.1**
- **The side menu now shows the real version.** The text at the bottom left of the menu was written in by hand as "PulseTrack v2.0" and never changed. It now reads the app's version, so it stays right after every update.
- Upload `index.html`, `sw.js` and `README.md`. Nothing else changed.

**2.17.0**
- **Every exercise the built-in programs use is now in the exercise list, with its own form tips** (624 exercises in all). The programs used about 280 exercise names the list didn't have. 35 of them were real exercises of their own and were added: Neutral-Grip Seated Cable Row, Chest-Supported Cable Row, Reverse-Grip Dumbbell Row, Seated Cable Chest Press, Low Incline Dumbbell Press, Single-Arm Low Incline Dumbbell Press, Plate Hammer Curls, EZ-Bar Front Raises, Cable Rope Curls, Seated Cable Lateral Raises, Incline Cable Front Raises, Incline Close-Grip Push-Ups, Incline Elbow-to-Knee Twist Crunch, the 10 Tabata pairs, and the combined and cardio blocks (Dead/Curl/Press, Cable Chest Fly to Cable Press, Barbell Bent Over Row to Straight Leg Deadlift, Steady State Cardio + Twists, Cardio and so on).
- The rest were the same exercise under a different label or spelling ("FST-7 Leg Press", "Squat HIIT 100's (0s Rest)", "Standing Side Raises", "Skullcrushers (Lying Triceps Extension)"). They are now other names of the exercise they are, so searching for them finds it, "also called ..." shows under it, and they show that exercise's tips. Nothing in your workouts, history or records was renamed.
- Only "Rest Day" and "Exercise of Your Choice" are not in the list, because they are placeholders, not exercises.
- Upload `index.html`, `exercises.js`, `sw.js` and `README.md`. `programs.js` is unchanged since 2.11.0.

**2.16.0**
- **44 more exercises, each with its own form tips** (589 in all): Bent-Over Cable Crossover, Pause Bench Press, Barbell Pullover, Reverse-Grip Incline Bench Press, Half-Kneeling Single-Arm Lat Pulldown, Dumbbell Deadlift, Renegade Rows, Smith Machine Row, Hex Bar Row, Smith Machine Deadlifts, Reverse Hack Squat, Barbell Hack Squat, Wedge Squat, Reverse Nordic Curls, Single-Leg Lying Leg Curl, Lateral Step-Ups, Smith Machine Romanian Deadlift, Dumbbell Cleans, Barbell Power Cleans, Bradford Press, Cable Rear Delt Rows, Overhead Carry, Waiter Curls, Dumbbell Preacher Hammer Curls, Bodyweight Triceps Extensions, Barbell High Pulls, Neck Crunches, Plank Shoulder Taps, Plank Jacks, Bear Crawls, Smith Machine Crunches, Sandbag Carry, Rucking, and 11 warm-ups and stretches (Wall Slides, Hip Circles, Ankle Mobility Rocks, Deep Squat Hold, Standing Quad Stretch, Calf Stretch, Doorway Chest Stretch, Cross-Body Shoulder Stretch, Overhead Triceps Stretch, Kneeling Lat Stretch, Knee-to-Chest Stretch).
- **Names you search for now find the exercise.** "Behind The Back Wrist Curls" finds Behind-The-Back Barbell Wrist Curls, "Incline Dumbbell Row" finds Incline Dumbbell Row (Bilateral), "Machine Tricep Dips" finds Machine Triceps Dips, and "Rope Overhead Extension" finds Cable Overhead Extension. Each shows the form tips written for that exercise.
- **Own exercises were reset once for everyone** (see "Your own exercises"). The Create your own exercise feature is unchanged.
- The exercises used inside the built-in programs that have a library version now use it ("Reverse Hack Squats", "Hex bar Row", "Smith Machine Crunch", "Barbell Power Cleans" and a few more).
- Upload `index.html`, `exercises.js`, `sw.js` and `README.md`. `programs.js` is unchanged since 2.11.0.

**2.15.0**
- **Every exercise has its own form tips.** Before, **Form tips ›** showed one of about 170 general checklists, so every curl, every row and every press shared the same cues. Now all 545 exercises in the library have 3 or 4 steps and an "avoid" line written for that exercise: Bench Press, Hammer Curls, Pendlay Row, Cat-Cow, the treadmill and the rest. The 290 or so differently named exercises inside the built-in programs ("FST-7 Leg Press", "Neutral Grip Low Cable Row", "Reverse Hack Squats", the Tabata pairs and so on) are covered too: some have their own tips, the rest show the tips for the exercise they are a version of. Searching by another name still works ("Barbell Bench Press" shows the Bench Press tips).
- Exercises you create yourself have no tips of their own, so they still use the old general checklists when one matches. If you want to give one its own, add `tips` and `avoid` to its line in `exercises.js` (see "Adding programs and exercises").
- These are general guidance written for lifters, not coaching advice. If something hurts, stop and ask a coach or a doctor.
- Upload `index.html`, `exercises.js`, `sw.js` and `README.md`. `programs.js` is unchanged since 2.11.0.

**2.14.0**
- **Plateau check counts weeks, not sessions.** Before, a lift was flagged after 3 saved sessions without a new best, however long those took. Now it is flagged when you've trained it at least 3 times in the last few weeks and none of those sessions beat your earlier best. Pick **2, 3, 4, 6 or 8 weeks** with the buttons on the Plateau check card (4 to start). The card, the tip on the workout screen and the one on the exercise page all say how many weeks the lift has been stuck, and a lift you've stopped doing no longer shows up.
- Upload `index.html`, `sw.js` and `README.md`. `programs.js` and `exercises.js` are unchanged since 2.11.0.

**2.13.0**
- **Move exercises up and down.** Each exercise card now has an up and a down arrow. Tap one to swap the exercise with the one above or below it, for when a machine is busy or you just want a different order. The card stays under your thumb so you can keep tapping. Supersets move as one block. Typed and checked-off sets go with their exercise, the order is saved, and **Clear Progress** restores the original order. Works in every program and in Freestyle.
- Upload `index.html`, `sw.js` and `README.md`. `programs.js` and `exercises.js` are unchanged since 2.11.0.

**2.12.1**
- **Stray `[cite: 197]` tags are gone.** Program text that was copied in with source markers (`[cite: 197]`, `[cite: 12, 13]`, `[cite_start]`, or a bare `cite: 197`) showed them at the end of exercise descriptions. Phones keep their own saved copy of each program, so replacing `programs.js` never removed them. Now, the next time the app opens, the markers (and the space before them) are removed from everything saved on the phone: programs, day titles, exercise descriptions, your exercise notes, history and custom exercises. The rest of the text is left exactly as it was. Programs you import later (from a file or link) are cleaned the same way, and so is a restored backup.
- Upload `index.html`, `sw.js` and `README.md`. `programs.js` and `exercises.js` are unchanged since 2.11.0.

**2.12.0**
- **Skip a workout.** **Skip this workout** on the Home card and **Skip day** on the workout screen move you on to the next day without deleting any exercises or making a rest day. The day counts as done (so the week still advances), nothing is saved to History or your streak, the sets you'd checked off for that day are cleared, and the days list shows it as **SKIPPED**. **Undo** is offered right after, and a skipped day can still be opened and done later.
- Upload `index.html`, `sw.js` and `README.md`. `programs.js` and `exercises.js` are unchanged since 2.11.0.

**2.11.0**
- **Supersets, tri-sets and circuits, one exercise at a time, in every program.** Anything that used to be one card with a single weight box ("Barbell Curl w/ Close Grip Bench Press", "Calves Tri-Set (Donkey, Standing, Seated)", "Giant Abs Set") is now separate exercises, each with its own sets, reps and weight, linked as A1/A2 (A1/A2/A3 for tri-sets). Done in Arnold Blueprint to Mass and to Cuts, Bulk with Buendia, Shred with Buendia, Kris Gethin's Legacy 12-Week (its circuits) and FST-7: Hard Body Blueprint Level 1 (its ab circuits), on top of Super Shredded 8 from 2.10.0. The Tabata blocks stay as they were.
- **Supersets that were already separate exercises are now linked:** Kris Gethin DTP 4-Day Split, Kris Gethin's Legacy 12-Week and FST-7: Big and Ripped. The two (or three) exercises now show as one group, with the rest timer waiting for the last one.
- **Phones that already have these programs update themselves** the next time the app opens: only combined cards you haven't changed are replaced (if you changed the sets, every part follows; a card you swapped is left alone), and your progress, history and checked-off sets stay. Pairs are linked once; if you unlink one, it stays unlinked.
- 8 more exercises (545 in all) and 21 more alternate names: Incline Close-Grip Dumbbell Press, Lying Lateral Raises, Front and Back Barbell Press, Cable Fly Ladders, Triceps Rockers, Between-The-Legs Cable Curls, Plate Preacher Curls, Row Curls.
- Upload `index.html`, `programs.js`, `exercises.js`, `sw.js` and `README.md`.

**2.10.0**
- **Super Shredded 8 supersets, one exercise at a time.** Each superset used to be one card ("Bench Press / Dumbbell Flye") with a single weight box. Now every half is its own exercise with its own sets, reps and weight, linked as A1/A2. The rest comes after the second one. The Tabata blocks are unchanged. On phones that already have the program it updates itself the next time the app opens: only cards you haven't changed are replaced (if you changed the sets, both halves follow). Your progress, history, and anything you swapped stay as they are.
- **Simpler superset button.** The chain icon in the corner of each exercise is gone. Between two exercises there is now a clearly labelled button: **+ Superset with next** to link them, **Superset with next · Unlink** to separate them.
- 8 more exercises (537 in all) and 9 more alternate names: Seated Barbell Curls, Low and High Cable Crossovers, Smith Machine Behind-The-Neck Press, Lying Cable Rear Delt Raises, Oblique Cable Crunches, Standing Lat Pulldown, Smith Machine Behind-The-Back Shrugs.
- Upload `index.html`, `programs.js`, `exercises.js`, `sw.js` and `README.md`.

**2.9.1**
- **Finish Workout always asks first.** With the look-over turned on (the default) you get the "Ready to save?" screen, and its **Save workout** button ignores taps for the first moment after the screen opens, so a second tap meant for Finish (or lifting straps brushing the screen) can't save the workout. With the look-over turned off (Settings → Workout Screen) you now get a **Finish workout?** question with **Not yet** and **Finish workout**. A workout with nothing checked off already asked "Finish anyway?".
- Upload `index.html`, `sw.js` and `README.md`. `programs.js` and `exercises.js` are unchanged since 2.9.0.

**2.9.0**
- **Kris Gethin: 12 Weeks to Muscle** is now a built-in program (84 days, 450 exercises). It arrives on phones by itself on the next update.
- **Switch week at the very top.** A week bar is pinned under the header of the Days screen, so you no longer scroll to find it. **Switch week** opens a grid of weeks and one tap puts you there. It works for every multi-week program, including FST-7 Big and Ripped and Jim Stoppani's Shortcut to Shred, which only had a plain counter before.
- **Kai Greene 6 weeks** and **FST-7 Hard Body Blueprint Level 1** now know which days belong to which weeks. Before, finishing days 1-6 sent you straight to the Weeks 4-6 days; now the plan stays on its first days for the weeks they are meant for. Their day titles lose the repeated "[W1-3]" and "W1 & W3 -" prefixes, because the headers say it.
- **Works on phones that already have the app.** Nothing is reset. The next time the app opens it adds the new program, fills in the missing week info on your existing copies of the built-in programs (only if they are unchanged), and converts a week counter you had typed in, once. Your progress, history, PRs and your own programs are not touched, and programs you deleted stay deleted.
- 26 new exercises (529 in all) and 70 more alternate names for existing ones, so the 12-week program's moves match your list: Cuban Press, Dumbbell Squats, Seated Cable Shoulder Press, Bent-Over Dumbbell Rows, Jackknife Sit-Ups, Cable Reverse Crunches and more.
- Upload `index.html`, `programs.js`, `exercises.js`, `sw.js` and `README.md`.

**2.8.2**
- **A calmer Home screen.** It was too busy, so the cards are now quiet:
  - **Last workout** is one row: the day, how long, sets, volume and any PRs. The list of exercises is gone (tap the row to open the workout).
  - **PRs this month** is one row with the count and the first two names. Tap it for the full list; tap a record to open that exercise, and **Back to PRs** brings you back. It is hidden completely when you have no new records.
  - **1RM Trophy Room** is one line per lift (name, thin bar, best / goal). The extra lines ("est. 1RM", "Next milestone") moved into the goal screen you get when you tap a lift. Lifts with no record yet are dimmed.
  - **This week** shows only the lifting dot until you have logged cardio, and the Lifting / Cardio key appears then too.
  - Softer look: small grey headings instead of bold titles, one colour for the shortcut icons, no glow on the routine card, no description under the program name, and a slimmer Consistency card.
- The exercise screen's **Back** button now says where it goes ("Back to search", "Back to PRs").
- Upload `index.html` and `sw.js`. `exercises.js` and `programs.js` are unchanged.

**2.8.1**
- **More cardio machines.** Cardio & Sports now has a **Gym machines** group: Treadmill, Incline Treadmill Walk, **StairMaster / Stair Climber**, Elliptical, Arc Trainer, Stationary and Recumbent Bike, Air Bike (Assault / Echo), Rowing Machine, SkiErg, VersaClimber, Jacob's Ladder, Mini Stepper and Arm Bike. There are also Trail Running, Mountain Biking, Stair Running, Spin Class, Circuit Training, Boot Camp, Battle Ropes, Sled Push / Pull, Kickboxing, Zumba, Water Aerobics and Barre (71 activities in all). The picker search understands other names ("stairmaster", "stepmill", "assault bike") and several words at once. Distance goals and shoe tracking include the new running, walking and cycling kinds.
- The exercise list has 5 more cardio machines (Arc Trainer, Recumbent Bike, VersaClimber, Jacob's Ladder, Arm Bike) and Stairmaster also answers to StepMill and Stair Climber (503 exercises).
- Upload `index.html`, `exercises.js` and `sw.js`. `programs.js` is unchanged.

**2.8.0**
- **In the gym:** suggested weight for next time with one-tap fill, the next set fills itself in, the workout timer waits for your first set, a look-over screen before saving (time, volume vs last time, new records), and favorites and recent exercises at the top of the picker.
- **Gym profiles:** bar, plates, dumbbell range and equipment for each place you train. The picker and swap ideas hide what the gym can't do.
- **Home:** a Search bar, **This week**, **Last workout** and **PRs this month** cards, all of which you can hide or reorder.
- **Set rows:** choose what shows (last time, tag, est. 1RM) and a left-hand mode. There is no RPE column, because RPE tracking wasn't added.
- **Streaks:** sick days and trips don't break your streak, and an optional switch counts cardio toward the weekly goal (off by default).
- **Cardio:** monthly distance goal, best 5K and 10K, and shoe mileage.
- **Clean Up Exercise Names:** one tap renames the built-in programs' alternate spellings (about 220) to the standard names and merges history and PRs, with Undo.
- **Search** across exercises, programs, workouts, notes and cardio.
- A small fix: Bodyweight Squats no longer get the long rest meant for heavy barbell squats.
- Upload `index.html` and `sw.js`. `exercises.js` and `programs.js` are unchanged since 2.6.5.

**2.7.0**
- **Cardio & Sports**, a separate log for runs, rides, swims, classes and sports (see Cardio and sports). It has a live timer, 50 activities plus your own, pace and speed, a weekly minutes goal with an 8-week chart, history with filters, totals and records, win-loss records for sports, and calorie estimates. It is completely separate from lifting: your sets, volume, records, muscle map and Consistency are not affected. It has a tile on Home and an entry in the menu, and a slim strip on Home while a timer is running. It is included in backups.
- Upload `index.html` and `sw.js`. `exercises.js` and `programs.js` are unchanged since 2.6.5.

**2.6.5**
- **Duplicate exercises are merged.** Names that were the same exercise are now one entry, and the shorter name is kept: "Triceps Rope Pushdown" and "Rope Pushdown" became **Rope Pushdown**, "Barbell Bench Press" became **Bench Press**, and so on (111 merged). Real variants stay separate (Straight Bar Pushdown, Reverse-Grip Cable Pushdown, Incline Bench Press, Dumbbell Bench Press and so on). The old names are not lost: they are kept as other names in `exercises.js`, so searching for them still finds the exercise.
- **135 new exercises**, including **Machine Triceps Dips**, more machine and cable moves, specialty bars, unilateral and tempo variations, cardio, and warm-up and mobility drills. The list is now 498.
- **Swap suggestions now really suggest similar exercises.** The old version only matched by muscle group. The new one compares the movement (a pushdown, a row, a fly, a press), the equipment, and the grip, angle or one-sided versions, and shows why each one was picked. It also works for exercise names that a program uses but that are not in the exercise list.
- A **Similar exercises** list is on every exercise page, and tapping one opens it.
- Searching in the picker and the Library also looks at an exercise's other names, and the best match comes first.
- **Your history is safe.** Nothing in your programs or logged workouts was renamed. If you logged an exercise under its old name, picking it from the list keeps using that name so your records and "last time" numbers stay together. The Library shows an old name with its own history as "same as …", and old names with no history of their own are no longer listed as extra exercises. To combine them yourself, open the old name and tap **Merge history into another exercise** at the bottom of its page.
- Upload `index.html`, `exercises.js` and `sw.js`.

**2.6.4**
- **Week starts on** setting (see Settings). The week used to always start on Monday, so a Sunday-start user saw last week's sets under "This week". Now it follows your phone's region by default, and you can pick Sunday or Monday. Progress also shows the dates covered.
- Cleaned the built-in programs' text: website names and "the PDF says…" notes are gone from 7 descriptions and 159 exercise notes, and the HIIT 100's title no longer ends in "(Exact 36 Workouts)". No exercise was removed or changed (all 5,916 are there with the same sets, reps and rest). Phones that already have the programs are tidied automatically. Upload `programs.js` along with `index.html`.

**2.6.3**
- The Tabata timer was rebuilt: centred, with room for the notch and home bar, a progress ring, round bars, next-up and time left, pause, skip and restart, adjustable timing with presets, and a done screen.

**2.6.2**
- You choose your current program with **Select**. Looking at a program or workout no longer picks it. If you used an older version, the program that was already current stays current until you select another.

**2.6.1**
- The workout timer is a button with Pause, Resume, Stop, Fix the time and Start over. A forgotten timer is caught at Finish, and you can fix a past workout's time in History.

**2.6**
- New: recovery map, editable weekly target ranges, plateau tips, balance check, body-weight trend, pace and goal, form tips, and a richer workout share card with copy-as-text.
- Tidier: Progress in tabs, Settings in six groups, Home with one banner at a time and smaller tiles, quieter workout cards, a shorter Body log form, and a shorter Recent PRs list.

**2.5**
- New: light mode and Auto, 13 themes, light and custom backgrounds, background effects, corners, row size, a Home layout editor, your own exercises, and the 1RM calculator. Your look is applied before the app draws, so a light theme doesn't flash dark. A phone that never changed its look stays dark Classic.

**2.4**
- The app stopped picking a program for you (your own earlier choice was kept; a deleted program isn't replaced). Fonts are built into the app.

**2.2**
- Volume was recalculated once: dumbbells count ×2, and pull-ups and dips use body weight. Old totals may look different.

Updates never touch your saved data, photos or settings. New settings (target ranges, goal weight) are saved with your other settings and included in backups.

---

*Built for lifting. Lift heavy, log everything, beat last week.* 🏋️
