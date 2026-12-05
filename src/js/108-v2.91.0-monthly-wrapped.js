/* =====================================================================
 * PulseTrack 2.91.0: Monthly Wrapped.
 *  Your month as a full-screen story, one thing per slide, like the year-end recaps on music apps:
 *  workouts and days, weekly goal weeks, what you moved (as things you haul), records and the biggest jump, your go-to lift,
 *  your training style (early bird or night owl, favourite day), boss fights and battle damage, loot chests, and your group.
 *  Slides with nothing to show are left out. The last slide is a summary with a Share picture (a 1080 × 1920 story image).
 *  - Tap the right side for the next slide, the left side to go back, hold to pause. Arrow keys and Escape work too.
 *  - Opens from the Home banner in the first 10 days of a month ("Your October Wrapped is ready", which used to scroll to the
 *    monthly recap), and from a "Play Wrapped" button on the monthly recap card in Progress → History, for any month.
 *  Big numbers and titles shrink to fit the screen, so very wide fonts and huge months stay on screen (2.91.1).
 *  Nothing new is stored except settings.recapSeen (as before) once you open it from the banner.
 *
 *  3.33.0 (the owner: "fix the wrapped like the monthly one remove the boss fight make it much more neat like there's just 1 color and
 *  numbers and add a yearly wrapped"):
 *   - One look for every slide: the page colour, white words, and the numbers in your accent colour. No gradients, no colour per
 *     slide, no emoji. Lists are plain rows with the number on the right.
 *   - The boss fight and loot chest slides are gone (rewards were taken out in 3.2.0). Your go-to lift now lists your top three.
 *   - Yearly Wrapped: your year as the same story. Workouts, a month-by-month chart, weeks on goal and the longest run of weeks
 *     in a row, what you moved, records and your biggest gains of the year, your top lifts and muscles, your training style, and a
 *     summary with a share picture. Opens from "Play 2026 Wrapped" in Progress > History > Year in review, and from a Home banner
 *     in December (the year so far) and the first half of January (the year before), once per year (settings.wrappedYearSeen).
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const proto = ApplicationUI.prototype;
  const A = () => window.app;
  const $ = id => document.getElementById(id);
  const esc = s => PT.esc(s);
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
  const DAY = 86400000, PER = 6000;
  const fmtInt = n => Math.round(n).toLocaleString();
  const keyOf = m0 => m0.getFullYear() + "-" + String(m0.getMonth() + 1).padStart(2, "0");
  const fromKey = k => { const m = /^(\d{4})-(\d{2})$/.exec(String(k || "")); return m ? new Date(+m[1], +m[2] - 1, 1) : null; };
  const hm = sec => { const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60); return h ? h + " h" + (m ? " " + m + " min" : "") : m + " min"; };
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  /* ============================================================== the numbers */
  /** the Mondays of the weeks that start in this month (and have started), oldest first */
  function mondays(m0, m1) {
    const K = PT.famKit, out = [];
    if (K && K.wkMon) { for (let i = 0; i < 80; i++) { const t = K.wkMon(i); if (t < m0.getTime()) break; if (t < m1.getTime()) out.push(t); } return out.reverse(); }
    const d = new Date(m0); d.setDate(d.getDate() + ((8 - d.getDay()) % 7));
    for (; d < m1 && d.getTime() <= Date.now(); d.setDate(d.getDate() + 7)) out.push(d.getTime());
    return out;
  }
  function styleOf(hours) {
    if (!hours.length) return null;
    const h = hours.slice().sort((x, y) => x - y)[Math.floor(hours.length / 2)];
    const name = h < 9 ? ["Early bird", "🌅"] : h < 12 ? ["Morning lifter", "☀️"] : h < 17 ? ["Afternoon lifter", "🌤️"] : h < 21 ? ["Evening lifter", "🌆"] : ["Night owl", "🦉"];
    const ampm = x => { const q = Math.round(x * 2) / 2, r = Math.floor(q) % 24, half = q % 1 ? ":30" : ""; return (r % 12 || 12) + half + (r < 12 ? " am" : " pm"); };
    return { name: name[0], ico: name[1], at: ampm(h) };
  }

  function data(a, m0) {
    if (!a.monthStats) return null;
    const S = a.monthStats(m0); if (!S || !S.workouts) return null;
    const m1 = S.m1, now = Date.now(), done = now >= m1.getTime();
    const u = a.wLabel(), monthName = m0.toLocaleDateString(undefined, { month: "long" }), prevName = new Date(m0.getFullYear(), m0.getMonth() - 1, 1).toLocaleDateString(undefined, { month: "long" });
    // weekly goal
    const W = PT.weeksOf ? PT.weeksOf(a) : new Map();
    const weeks = mondays(m0, m1).map(t => { const o = W.get(t), d = o ? o.days.size : 0, g = PT.goalFor ? PT.goalFor(a, t) : 3, cur = now < t + 7 * DAY; return { t, d, g, hit: d >= g, cur }; });
    const goalWeeks = weeks.filter(w => !w.cur || w.hit);
    // style
    const hours = [], wd = [0, 0, 0, 0, 0, 0, 0]; let longest = 0;
    S.cur.forEach(s => {
      const t = num(s.ts); if (t > 0) { const d = new Date(t - num(s.dur) * 1000); hours.push(d.getHours() + d.getMinutes() / 60); }
      const day = PT.fromDs(s.date); wd[day.getDay()]++; longest = Math.max(longest, num(s.dur));
    });
    const topDay = wd.indexOf(Math.max(...wd));
    // lifts and muscles
    const topEx = Object.keys(S.exSets).filter(n => !(PT.cardioKind && PT.cardioKind(n))).sort((x, y) => S.exSets[y] - S.exSets[x])[0] || null;
    const mus = Object.keys(S.muscles).filter(k => k !== "Other" && k !== "Cardio").sort((x, y) => S.muscles[y] - S.muscles[x])[0] || null;
    // what you moved, as things you haul (module 060)
    let haul = null; try { if (PT.haul) { const h = PT.haul({ sessions: S.cur, unit: () => a.unit() }); haul = h.big ? h.big.text : null; } } catch (e) { haul = null; }
    // the group (module 076)
    let group = null;
    try {
      const K = PT.famKit;
      if (K) {
        const wids = weeks.map(w => K.dsOf(w.t)), ppl = Object.values(K.people(a));
        const rows = ppl.map(p => ({ n: p.n, me: !!p.me, d: wids.reduce((s, w) => s + num(p.wk[w] && p.wk[w].d), 0), crowns: 0 })).filter(r => r.d > 0);
        wids.forEach((w, i) => {
          if (weeks[i].cur) return;
          const l = ppl.filter(p => p.wk[w]).map(p => ({ n: p.n, sc: K.score(p.wk[w]) })).sort((x, y) => y.sc - x.sc);
          if (l.length >= 2 && l[0].sc > 0 && l[0].sc > l[1].sc) { const r = rows.find(x => x.n === l[0].n); if (r) r.crowns++; }
        });
        if (rows.length >= 2) group = { rows: rows.sort((x, y) => y.d - x.d || y.crowns - x.crowns), days: rows.reduce((s, r) => s + r.d, 0) };
      }
    } catch (e) { group = null; }
    const tops = Object.keys(S.exSets).filter(n => !(PT.cardioKind && PT.cardioKind(n))).sort((x, y) => S.exSets[y] - S.exSets[x]).slice(0, 3).map(n => ({ n, v: S.exSets[n] }));
    return { kind: "month", S, m0, m1, done, u, monthName, prevName, title: monthName, weeks, goalHit: goalWeeks.filter(w => w.hit).length, goalOf: goalWeeks.length, style: styleOf(hours), topDay: wd[topDay] ? { name: DAYS[topDay], n: wd[topDay] } : null,
      longest, topEx, tops, mus, haul, group };
  }

  /* ============================================================== the year's numbers (3.33.0) */
  function yearData(a, y) {
    y = parseInt(y, 10); if (!(y > 1900)) return null;
    const y0 = new Date(y, 0, 1), y1 = new Date(y + 1, 0, 1), now = Date.now(), done = now >= y1.getTime(), u = a.wLabel();
    const inY = (s, yy) => { const t = PT.fromDs(s.date); return t && t.getFullYear() === yy; };
    const cur = (a.sessions || []).filter(s => inY(s, y)); if (!cur.length) return null;
    const prevWorkouts = (a.sessions || []).filter(s => inY(s, y - 1)).length;
    const sum = f => cur.reduce((t, s) => t + (f(s) || 0), 0);
    const exSets = {}, muscles = {}, months = Array(12).fill(0), hours = [], wd = [0, 0, 0, 0, 0, 0, 0], prNames = [];
    let reps = 0, longest = 0;
    cur.forEach(s => {
      const d = PT.fromDs(s.date); months[d.getMonth()]++; wd[d.getDay()]++; longest = Math.max(longest, num(s.dur));
      const t = num(s.ts); if (t > 0) { const st = new Date(t - num(s.dur) * 1000); hours.push(st.getHours() + st.getMinutes() / 60); }
      (s.prs || []).forEach(n => { if (!prNames.includes(n)) prNames.push(n); });
      (s.ex || []).forEach(e => {
        const work = (e.sets || []).filter(x => x && x.t !== "W"); if (!work.length) return;
        exSets[e.name] = (exSets[e.name] || 0) + work.length;
        const c = PT.category ? PT.category(e.name) : "Other"; muscles[c] = (muscles[c] || 0) + work.length;
        work.forEach(x => { reps += num(x.r != null ? x.r : x.reps); });
      });
    });
    const S = { workouts: cur.length, prevWorkouts, days: new Set(cur.map(s => s.date)).size, dur: sum(s => num(s.dur)), vol: sum(s => num(s.vol)), sets: sum(s => num(s.sets)), reps,
      prCount: sum(s => (s.prs || []).length), prNames, exSets, muscles, cur };
    // weeks that start in the year: on goal, and the longest run of weeks in a row with a workout
    const W = PT.weeksOf ? PT.weeksOf(a) : new Map(), wks = [];
    const d = new Date(y0); d.setDate(d.getDate() + ((8 - d.getDay()) % 7));
    for (; d < y1 && d.getTime() <= now; d.setDate(d.getDate() + 7)) {
      const t = d.getTime(), o = W.get(t), n = o ? o.days.size : 0, g = PT.goalFor ? PT.goalFor(a, t) : 3;
      wks.push({ t, d: n, g, hit: n >= g, cur: now < t + 7 * DAY, any: n > 0 });
    }
    const counted = wks.filter(w => !w.cur || w.hit);
    let streak = 0, run = 0; wks.forEach(w => { run = w.any ? run + 1 : (w.cur ? run : 0); streak = Math.max(streak, run); });
    // the best of each lift this year against before it (estimated 1 rep max, as records)
    const before = {}, during = {};
    (a.sessions || []).forEach(s => {
      const t = PT.fromDs(s.date); if (!t || t >= y1) return;
      const bucket = t < y0 ? before : during;
      (s.ex || []).forEach(e => (e.sets || []).forEach(x => { if (!x || x.t === "W") return; const v = a.setE1rm ? a.setE1rm(e.name, x, s.date) : 0; if (v > (bucket[e.name] || 0)) bucket[e.name] = v; }));
    });
    const gains = Object.keys(during).filter(n => before[n] > 0 && during[n] > before[n]).map(n => ({ n, from: before[n], to: during[n], gain: (during[n] - before[n]) / before[n] })).sort((x, z) => z.gain - x.gain).slice(0, 3);
    const strongest = Object.keys(during).sort((x, z) => during[z] - during[x]).slice(0, 3).map(n => ({ n, to: during[n] }));
    const lifts = Object.keys(exSets).filter(n => !(PT.cardioKind && PT.cardioKind(n))), tops = lifts.sort((x, z) => exSets[z] - exSets[x]).slice(0, 5).map(n => ({ n, v: exSets[n] }));
    const mus = Object.keys(muscles).filter(k => k !== "Other" && k !== "Cardio").sort((x, z) => muscles[z] - muscles[x]).slice(0, 3).map(n => ({ n, v: muscles[n] }));
    let haul = null; try { if (PT.haul) { const h = PT.haul({ sessions: cur, unit: () => a.unit() }); haul = h.big ? h.big.text : null; } } catch (e) { haul = null; }
    const bm = months.indexOf(Math.max(...months)), topDay = wd.indexOf(Math.max(...wd));
    const mName = i => new Date(y, i, 1).toLocaleDateString(undefined, { month: "long" });
    return { kind: "year", y, y0, y1, done, u, S, title: String(y), months, bestMonth: { name: mName(bm), n: months[bm] }, mName,
      weeks: wks, goalHit: counted.filter(w => w.hit).length, goalOf: counted.length, streak, gains, strongest, tops, topEx: tops[0] ? tops[0].n : null, mus,
      style: styleOf(hours), topDay: wd[topDay] ? { name: DAYS[topDay], n: wd[topDay] } : null, longest, haul };
  }

  /* ============================================================== the slides */
  // 3.33.0: one look. A small label, the number in the accent colour, a word under it, and at most a line or two of plain text.
  const N = (v, kind) => `<span class="pt-wr-n" data-to="${v}" data-k="${kind || "int"}">${kind === "dec" ? PT.num(v, 1) : fmtInt(v)}</span>`;
  const rowsHtml = list => `<ul class="pt-wr-rows">${list.map(r => `<li${r.me ? ' class="me"' : ""}><span>${esc(r.n)}</span><b>${r.v}</b></li>`).join("")}</ul>`;
  const kick = t => `<p class="pt-wr-kick">${t}</p>`;
  const big = (n, unit, small) => `<div class="pt-wr-big">${n}${small ? `<small>${small}</small>` : ""}</div>${unit ? `<p class="pt-wr-unit">${unit}</p>` : ""}`;
  const line = (t, dim) => `<p class="pt-wr-line${dim ? " pt-wr-dim" : ""}">${t}</p>`;
  const pl = (n, w, ws) => n === 1 ? w : (ws || w + "s");
  const weekStrip = D => `<div class="pt-wr-wks">${D.weeks.map(w => `<span class="pt-wr-wk${w.hit ? " on" : ""}${w.cur && !w.hit ? " cur" : ""}" title="${esc(PT.fmtDate(PT.ds(new Date(w.t)), { month: "short", day: "numeric" }))}: ${w.d}/${w.g}"></span>`).join("")}</div>`;
  function summary(D, tiles, extra) {
    const t = tiles.map(([l, v]) => `<div><i>${l}</i><b>${v}</b></div>`).join("");
    return { k: "sum", end: true, html: `${kick(esc(D.title) + (D.kind === "year" ? " in one look" : " in one look"))}<div class="pt-wr-grid">${t}</div>${extra || ""}<div class="pt-wr-acts"><button type="button" id="pt-wr-share" class="tap-active">Share picture</button><button type="button" id="pt-wr-done" class="tap-active">Done</button></div>` };
  }
  function slides(D) {
    if (D.kind === "year") return yearSlides(D);
    const S = D.S, out = [], u = D.u, M = esc(D.monthName);
    out.push({ k: "intro", html: `${kick("PulseTrack Wrapped")}<h2 class="pt-wr-month">${M}</h2><p class="pt-wr-sub">${D.m0.getFullYear()}${D.done ? "" : ", so far"}</p><p class="pt-wr-hint">Tap to go on, hold to pause</p>` });
    let vs = "";
    if (S.prevWorkouts) { const d = S.workouts - S.prevWorkouts; vs = d > 0 ? `${d} more than ${esc(D.prevName)}.` : d < 0 ? `${-d} fewer than ${esc(D.prevName)}.` : `Same as ${esc(D.prevName)}.`; }
    out.push({ k: "showed", html: kick("You showed up") + big(N(S.workouts), pl(S.workouts, "workout")) + line(`On ${S.days} ${pl(S.days, "day")}, ${esc(hm(S.dur))} in all.`) + (vs ? line(vs, true) : "") });
    if (D.goalOf) {
      const t = D.goalHit === D.goalOf ? "Every single week." : D.goalHit === 0 ? "Next month is a fresh start." : D.goalHit / D.goalOf >= 0.5 ? "More often than not." : "Room to grow next month.";
      out.push({ k: "goal", html: kick("Your weekly goal") + big(N(D.goalHit), pl(D.goalOf, "week") + " on goal", " of " + D.goalOf) + weekStrip(D) + line(t, true) });
    }
    if (S.vol > 0) out.push({ k: "moved", html: kick("You moved") + big(N(Math.round(S.vol)), esc(u)) + (D.haul ? line(`About ${esc(D.haul)}.`) : "") + line(`${fmtInt(S.sets)} sets, weight × reps added up.`, true) });
    if (S.prCount || S.improved) {
      const rows = S.prNames.slice(0, 3).map(n => ({ n, v: "" }));
      const imp = S.improved ? line(`Biggest jump: <b>${esc(S.improved.name)}</b>, <span class="pt-wr-acc">+${PT.num(S.improved.gain * 100, 1)}%</span> (est. 1RM ${PT.num(S.improved.from, 0)} to ${PT.num(S.improved.to, 0)} ${esc(u)})`) : "";
      out.push({ k: "prs", html: kick("New records") + big(N(S.prCount), pl(S.prCount, "record")) + (rows.length ? rowsHtml(rows) + (S.prNames.length > 3 ? line(`and ${S.prNames.length - 3} more`, true) : "") : "") + imp });
    }
    if (D.topEx) out.push({ k: "lift", html: kick("Your go-to lifts") + rowsHtml(D.tops.map(r => ({ n: r.n, v: r.v + " sets" }))) + (D.mus ? line(`Most worked: <b>${esc(D.mus)}</b>, <span class="pt-wr-acc">${S.muscles[D.mus]}</span> sets.`) : "") });
    if (D.style) out.push({ k: "style", html: styleHtml(D) });
    if (D.group) {
      const rows = D.group.rows.slice(0, 4).map(r => ({ n: r.me ? r.n + " (you)" : r.n, v: r.d + " " + pl(r.d, "day") + (r.crowns ? ", won " + r.crowns + " " + pl(r.crowns, "week") : ""), me: r.me }));
      out.push({ k: "group", html: kick("Your group") + big(N(D.group.days), "days trained together") + rowsHtml(rows) });
    }
    out.push(summary(D, [["Workouts", S.workouts], ["Days", S.days], ["Records", S.prCount], ["Goal weeks", D.goalOf ? D.goalHit + "/" + D.goalOf : "–"], ["Moved", fmtInt(S.vol) + " " + esc(u)], ["Time", esc(hm(S.dur))]],
      (D.topEx ? line(`Go-to lift: <b>${esc(D.topEx)}</b>`) : "") + (D.style ? line(esc(D.style.name)) : "")));
    return out;
  }
  function styleHtml(D) {
    return kick("Your training style") + `<h2 class="pt-wr-name">${esc(D.style.name)}</h2>` + line(`Most workouts started around <span class="pt-wr-acc">${esc(D.style.at)}</span>.`)
      + (D.topDay ? line(`Favourite day: <b>${esc(D.topDay.name)}</b> (<span class="pt-wr-acc">${D.topDay.n}</span>).`) : "") + (D.longest >= 600 ? line(`Longest workout: ${esc(hm(D.longest))}.`, true) : "");
  }
  function yearSlides(D) {
    const S = D.S, out = [], u = D.u, Y = esc(D.title);
    out.push({ k: "intro", html: `${kick("PulseTrack Wrapped")}<h2 class="pt-wr-month">${Y}</h2><p class="pt-wr-sub">${D.done ? "Your year in lifting." : "Your year so far."}</p><p class="pt-wr-hint">Tap to go on, hold to pause</p>` });
    let vs = "";
    if (S.prevWorkouts) { const d = S.workouts - S.prevWorkouts; vs = d > 0 ? `${d} more than ${D.y - 1}.` : d < 0 ? `${-d} fewer than ${D.y - 1}.` : `Same as ${D.y - 1}.`; }
    out.push({ k: "showed", html: kick("You showed up") + big(N(S.workouts), pl(S.workouts, "workout")) + line(`On ${S.days} ${pl(S.days, "day")}, ${esc(hm(S.dur))} in all.`) + (vs ? line(vs, true) : "") });
    const mx = Math.max(1, ...D.months), now = new Date();
    const bars = D.months.map((n, i) => { const fut = D.y === now.getFullYear() && i > now.getMonth(); return `<span class="pt-wr-mo${n === D.bestMonth.n && n > 0 ? " top" : ""}${fut ? " fut" : ""}" title="${esc(D.mName(i))}: ${n}"><i style="height:${Math.max(n ? 6 : 2, Math.round(n / mx * 100))}%"></i><b>${esc(D.mName(i).slice(0, 1))}</b></span>`; }).join("");
    out.push({ k: "months", html: kick("Month by month") + `<div class="pt-wr-chart" aria-label="Workouts each month">${bars}</div>` + line(`Best month: <b>${esc(D.bestMonth.name)}</b>, <span class="pt-wr-acc">${D.bestMonth.n}</span> ${pl(D.bestMonth.n, "workout")}.`) });
    if (D.goalOf) out.push({ k: "weeks", html: kick("Your weeks") + big(N(D.goalHit), pl(D.goalOf, "week") + " on goal", " of " + D.goalOf) + weekStrip(D) + (D.streak > 1 ? line(`Longest run: <span class="pt-wr-acc">${D.streak}</span> weeks in a row with a workout.`) : "") });
    if (S.vol > 0) out.push({ k: "moved", html: kick("You moved") + big(N(Math.round(S.vol)), esc(u)) + (D.haul ? line(`About ${esc(D.haul)}.`) : "") + line(`${fmtInt(S.sets)} sets and ${fmtInt(S.reps)} reps.`, true) });
    if (S.prCount || D.gains.length) {
      const rows = D.gains.length ? D.gains.map(g => ({ n: g.n, v: "+" + PT.num(g.gain * 100, 0) + "%" })) : D.strongest.map(g => ({ n: g.n, v: PT.num(g.to, 0) + " " + esc(u) }));
      out.push({ k: "prs", html: kick("New records") + big(N(S.prCount), pl(S.prCount, "record")) + (rows.length ? `<p class="pt-wr-sub2">${D.gains.length ? "Biggest gains (est. 1RM)" : "Strongest lifts (est. 1RM)"}</p>` + rowsHtml(rows) : "") });
    }
    if (D.tops.length) out.push({ k: "lifts", html: kick("Your top lifts") + rowsHtml(D.tops.map(r => ({ n: r.n, v: r.v + " sets" }))) });
    if (D.mus.length) out.push({ k: "muscles", html: kick("Most worked") + `<h2 class="pt-wr-name">${esc(D.mus[0].n)}</h2>` + big(N(D.mus[0].v), "sets") + (D.mus.length > 1 ? rowsHtml(D.mus.slice(1).map(r => ({ n: r.n, v: r.v + " sets" }))) : "") });
    if (D.style) out.push({ k: "style", html: styleHtml(D) });
    out.push(summary(D, [["Workouts", S.workouts], ["Days", S.days], ["Records", S.prCount], ["Goal weeks", D.goalOf ? D.goalHit + "/" + D.goalOf : "–"], ["Moved", fmtInt(S.vol) + " " + esc(u)], ["Time", esc(hm(S.dur))]],
      line(`Best month: <b>${esc(D.bestMonth.name)}</b>`) + (D.topEx ? line(`Top lift: <b>${esc(D.topEx)}</b>`) : "")));
    return out;
  }

  /* ============================================================== the player */
  let P = null;
  const reduced = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  function countUp(root) {
    root.querySelectorAll(".pt-wr-n").forEach(el => {
      const to = num(el.dataset.to), dec = el.dataset.k === "dec", f = v => dec ? PT.num(v, 1) : fmtInt(v);
      if (reduced() || to <= 0) { el.textContent = f(to); return; }
      const t0 = performance.now(), dur = 900;
      const step = now => { if (!el.isConnected) return; const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = f(dec ? to * e : Math.round(to * e)); if (p < 1) requestAnimationFrame(step); };
      el.textContent = f(0); requestAnimationFrame(step);
    });
  }
  /** shrinks the big text until it fits the width, so any font (some are very wide) and any number stay on screen */
  function fit(root) {
    root.querySelectorAll(".pt-wr-month, .pt-wr-big, .pt-wr-name, .pt-wr-unit").forEach(el => {
      el.style.fontSize = "";
      const n = el.querySelector(".pt-wr-n"), keep = n ? n.textContent : null;
      if (n) n.textContent = el.dataset.max || n.textContent;
      let px = parseFloat(getComputedStyle(el).fontSize) || 16, guard = 40;
      const room = () => Math.max(1, (root.clientWidth || el.clientWidth));
      while (guard-- > 0 && px > 14 && el.scrollWidth > room() + 1) { px = Math.floor(px * 0.92); el.style.fontSize = px + "px"; }
      if (n) n.textContent = keep;
    });
    // 3.33.0: the summary's numbers shrink to their cell (a year's volume can be seven digits); measured on a copy outside the cell,
    // since the cell cuts the text off with … and then reports no overflow
    root.querySelectorAll(".pt-wr-grid b").forEach(el => {
      el.style.fontSize = ""; let px = parseFloat(getComputedStyle(el).fontSize) || 16, guard = 20;
      const cell = el.parentElement, room = () => { const cs = getComputedStyle(cell); return cell.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); };
      const wide = () => {
        const cs = getComputedStyle(el), pr = document.createElement("span");
        pr.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap";
        ["fontFamily", "fontSize", "fontWeight", "letterSpacing", "fontVariantNumeric", "fontStretch"].forEach(k => { pr.style[k] = cs[k]; });
        pr.textContent = el.textContent; document.body.appendChild(pr); const w = pr.getBoundingClientRect().width; pr.remove(); return w;
      };
      while (guard-- > 0 && px > 12 && wide() > room() - 1) { px = Math.floor(px * 0.92); el.style.fontSize = px + "px"; }
    });
  }
  function show(i) {
    if (!P) return;
    if (i < 0) i = 0;
    if (i >= P.list.length) { close(); return; }
    P.i = i;
    const s = P.list[i], el = P.el;
    el.dataset.k = s.k;
    const st = el.querySelector(".pt-wr-stage");
    st.innerHTML = `<div class="pt-wr-slide">${s.html}</div>`;
    el.querySelectorAll(".pt-wr-bars > i").forEach((b, j) => { b.className = j < i ? "done" : j === i ? (s.end ? "done" : "now") : ""; const f = b.firstChild; f.style.animation = "none"; void f.offsetWidth; f.style.animation = ""; });
    el.classList.toggle("paused", false);
    fit(st.firstElementChild);
    try { if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => { if (P && P.i === i && st.firstElementChild) fit(st.firstElementChild); }); } catch (e) { }
    countUp(st);
  }
  function close() {
    if (!P) return;
    const el = P.el; P = null;
    document.removeEventListener("keydown", onKey, true);
    el.classList.add("out"); setTimeout(() => el.remove(), 220);
    try { document.body.classList.remove("pt-wr-open"); } catch (e) { }
  }
  function onKey(e) {
    if (!P) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); show(P.i + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(P.i - 1); }
    else if (e.key === " ") { e.preventDefault(); P.el.classList.toggle("paused"); }
  }
  /** a month (m0, its first day) or, with year, a whole year */
  function open(a, m0, year) {
    a = a || A();
    let D;
    if (year) { D = yearData(a, year); if (!D) { a.toast("No workouts saved in " + year + " yet"); return false; } }
    else { m0 = m0 || new Date(new Date().getFullYear(), new Date().getMonth(), 1); D = data(a, m0); if (!D) { a.toast("No workouts saved in " + m0.toLocaleDateString(undefined, { month: "long" }) + " yet"); return false; } }
    if (P) close();
    const list = slides(D), el = document.createElement("div");
    el.id = "pt-wr"; el.dataset.kind = D.kind; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", D.title + " Wrapped");
    el.innerHTML = `<div class="pt-wr-bars" aria-hidden="true">${list.map(() => "<i><b></b></i>").join("")}</div>
      <button type="button" class="pt-wr-x tap-active" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>
      <div class="pt-wr-stage" aria-live="polite"></div>`;
    document.body.appendChild(el); document.body.classList.add("pt-wr-open");
    P = { el, list, i: 0, D, down: 0 };
    el.style.setProperty("--pt-wr-per", PER + "ms");
    el.addEventListener("animationend", e => { if (P && e.animationName === "pt-wr-bar" && e.target.parentElement && e.target.parentElement.classList.contains("now")) show(P.i + 1); });
    el.querySelector(".pt-wr-x").addEventListener("click", e => { e.stopPropagation(); close(); });
    el.addEventListener("pointerdown", e => {
      if (!P || e.target.closest("button")) return;
      P.down = Date.now(); P.hold = setTimeout(() => { if (P) P.el.classList.add("paused"); }, 220);
    });
    const up = e => {
      if (!P || !P.down) return;
      clearTimeout(P.hold); const held = Date.now() - P.down; P.down = 0;
      if (held >= 220) { P.el.classList.remove("paused"); return; }
      if (e.target.closest && e.target.closest("button")) return;
      const r = P.el.getBoundingClientRect();
      show(e.clientX - r.left < r.width * 0.3 ? P.i - 1 : P.i + 1);
    };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", () => { if (P) { clearTimeout(P.hold); P.down = 0; P.el.classList.remove("paused"); } });
    el.addEventListener("click", async e => {
      if (e.target.closest("#pt-wr-done")) { close(); return; }
      const sh = e.target.closest("#pt-wr-share");
      if (sh && P) { sh.disabled = true; try { const f = await picture(a, P.D); await a.shareFile(f, "My " + P.D.title + " Wrapped"); } catch (err) { a.toast("Could not make the picture"); } sh.disabled = false; }
    });
    document.addEventListener("keydown", onKey, true);
    el.addEventListener("pt-wr-refit", () => { const sl = el.querySelector(".pt-wr-slide"); if (sl) fit(sl); });
    show(0);
    setTimeout(() => { try { el.querySelector(".pt-wr-x").focus({ preventScroll: true }); } catch (e) { } }, 50);
    return true;
  }

  /* ============================================================== the share picture */
  // 3.33.0: the same look as the slides: one flat colour, white words, the numbers in your accent colour
  async function picture(a, D) {
    const S = D.S, W = 1080, H = 1920, c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"), acc = PT.accent(), u = D.u, grey = "#a1a1aa", rule = "rgba(255,255,255,0.12)";
    const font = (w, s) => `${w} ${s}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
    const fit = (t, max, w, s) => { g.font = font(w, s); while (g.measureText(t).width > max && s > 20) { s -= 2; g.font = font(w, s); } };
    g.fillStyle = "#09090b"; g.fillRect(0, 0, W, H);
    g.textBaseline = "alphabetic"; g.fillStyle = grey; g.font = font(700, 40); g.fillText("PulseTrack Wrapped", 90, 160);
    g.fillStyle = "#fff"; fit(D.title, W - 180, 900, 200); g.fillText(D.title, 82, 360);
    g.fillStyle = grey; g.font = font(600, 42);
    g.fillText(D.kind === "year" ? (D.done ? "My year in lifting" : "My year so far") : String(D.m0.getFullYear()) + (D.done ? "" : ", so far"), 90, 435);
    const tiles = [["Workouts", String(S.workouts)], ["Days", String(S.days)], ["Records", String(S.prCount)], ["Goal weeks", D.goalOf ? D.goalHit + "/" + D.goalOf : "–"], ["Moved", fmtInt(S.vol) + " " + u], ["Time", hm(S.dur)]];
    g.fillStyle = rule; g.fillRect(90, 520, W - 180, 2);
    tiles.forEach(([k, v], i) => {
      const x = 90 + (i % 2) * 470, y = 520 + Math.floor(i / 2) * 240;
      g.fillStyle = rule; if (i % 2 === 0) g.fillRect(90, y + 240, W - 180, 2); else g.fillRect(x - 30, y + 40, 2, 160);
      g.fillStyle = grey; g.font = font(700, 36); g.fillText(k, x, y + 90);
      g.fillStyle = acc; fit(v, 400, 900, 96); g.fillText(v, x, y + 196);
    });
    let y = 1330;
    const ln = (label, value) => { if (y > H - 220) return; g.fillStyle = grey; g.font = font(700, 36); g.fillText(label, 90, y); g.fillStyle = "#fff"; fit(value, W - 180, 800, 60); g.fillText(value, 90, y + 74); y += 160; };
    if (D.kind === "year") {
      ln("Best month", D.bestMonth.name + "  " + D.bestMonth.n + " workouts");
      if (D.topEx) ln("Top lift", D.topEx);
      if (D.gains && D.gains[0]) ln("Biggest gain", D.gains[0].n + "  +" + PT.num(D.gains[0].gain * 100, 0) + "%");
    } else {
      if (D.topEx) ln("Go-to lift", D.topEx);
      if (S.improved) ln("Biggest jump", S.improved.name + "  +" + PT.num(S.improved.gain * 100, 1) + "%");
      if (D.style) ln("Training style", D.style.name);
    }
    g.fillStyle = "#52525b"; g.font = font(600, 32); g.fillText("Tracked with PulseTrack", 90, H - 90);
    const blob = await new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("toBlob")), "image/png"));
    return new File([blob], "pulsetrack-wrapped-" + (D.kind === "year" ? D.y : keyOf(D.m0)) + ".png", { type: "image/png" });
  }

  /* ============================================================== where it opens */
  /** the year whose Wrapped the Home banner offers: this year in December, last year in the first half of January */
  function bannerYear(a) {
    const now = new Date(), y = now.getMonth() === 11 ? now.getFullYear() : now.getMonth() === 0 && now.getDate() <= 15 ? now.getFullYear() - 1 : 0;
    if (!y || String(a.settings.wrappedYearSeen || "") === String(y)) return 0;
    return (a.sessions || []).some(s => String(s.date).slice(0, 4) === String(y)) ? y : 0;
  }
  const oBanner = proto.recapBanner;
  if (oBanner) proto.recapBanner = function () {
    this._wrYear = 0;
    const y = bannerYear(this);
    if (y) {      // the year first; the month's banner comes back once this one is played or put off
      this._wrYear = y; this._recapKey = null;
      const n = this.sessions.filter(s => String(s.date).slice(0, 4) === String(y)).length;
      return { id: "recap", color: "border-emerald-800/60 bg-emerald-950/30", html: `<b class="text-white" data-wry="${y}">Your ${y} Wrapped is ready</b> ${n} workout${n === 1 ? "" : "s"}, your best month, your biggest gains and more.`, action: "Play" };
    }
    const b = oBanner.apply(this, arguments);
    if (b && this._recapMonth) {
      const name = this._recapMonth.toLocaleDateString(undefined, { month: "long" }), S = this.monthStats(this._recapMonth);
      b.html = `<b class="text-white">Your ${esc(name)} Wrapped is ready</b> ${S.workouts} workout${S.workouts === 1 ? "" : "s"}, your records, your style and more.`;
      b.action = "Play";
    }
    return b;
  };
  const seenYear = (a, y) => { a.settings.wrappedYearSeen = String(y); WorkoutStorage.saveSettings(a.settings); };
  proto.openRecapFromBanner = function () {
    if (this._wrYear) { const y = this._wrYear; seenYear(this, y); open(this, null, y); try { this.renderHomeBanners(); } catch (e) { } return; }
    if (this._recapKey) { this.settings.recapSeen = this._recapKey; WorkoutStorage.saveSettings(this.settings); }
    open(this, this._recapMonth ? new Date(this._recapMonth) : null);
    try { this.renderHomeBanners(); } catch (e) { }
  };
  const oCard = proto.recapCardHtml;
  if (oCard) proto.recapCardHtml = function (m0) {
    let h = oCard.apply(this, arguments);
    try {
      if (h.indexOf('id="recap-share"') > 0) {
        const name = esc(m0.toLocaleDateString(undefined, { month: "long" }));
        h = h.replace('<button id="recap-share"', `<button type="button" id="pt-wr-play" data-m="${keyOf(m0)}" class="w-full py-3 rounded-xl text-xs font-bold tap-active">▶ Play ${name} Wrapped</button><button id="recap-share"`);
      }
    } catch (e) { }
    return h;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#pt-wr-play"); if (b) { open(A(), fromKey(b.dataset.m)); return; }
    const yb = e.target.closest && e.target.closest("#pt-wry-play"); if (yb) { open(A(), null, parseInt(yb.dataset.y, 10)); return; }
    // Later on the year's banner (module 005 only knows the month's): this year's is put off for good
    const x = e.target.closest && e.target.closest('[data-banner="recap"] .banner-x'), yr = x && x.closest("[data-banner]").querySelector("[data-wry]");
    if (yr) seenYear(A(), yr.dataset.wry);
  }, true);
  // Progress > History > Year in review (module 044): a Play button for the year it shows
  const oPV = proto.renderProgressView;
  proto.renderProgressView = function () {
    const r = oPV.apply(this, arguments);
    try {
      const box = document.getElementById("pt-pg-recap"), sh = box && box.querySelector("#pt-share-recap");
      if (sh && !box.querySelector("#pt-wry-play")) {
        const y = (String(sh.textContent).match(/\b(\d{4})\b/) || [])[1];
        if (y) sh.parentElement.insertAdjacentHTML("beforebegin", `<div><button type="button" id="pt-wry-play" data-y="${y}" class="w-full py-3 rounded-xl text-xs font-bold tap-active">▶ Play ${y} Wrapped</button></div>`);
      }
    } catch (e) { console.error("PulseTrack year wrapped", e); }
    return r;
  };

  window.addEventListener("resize", () => { if (P) P.el.dispatchEvent(new Event("pt-wr-refit")); });
  PT.wrapped = { open: (m0, a) => open(a || A(), m0), close, data: (m0, a) => data(a || A(), m0), slides: (m0, a) => { const D = data(a || A(), m0); return D ? slides(D) : []; }, picture: (m0, a) => picture(a || A(), data(a || A(), m0)), at: () => (P ? P.i : -1), next: () => P && show(P.i + 1), prev: () => P && show(P.i - 1),
    openYear: (y, a) => open(a || A(), null, y), yearData: (y, a) => yearData(a || A(), y), yearSlides: (y, a) => { const D = yearData(a || A(), y); return D ? slides(D) : []; }, yearPicture: (y, a) => picture(a || A(), yearData(a || A(), y)), bannerYear: a => bannerYear(a || A()) };

  /* ============================================================== the look */
  const css = document.createElement("style"); css.id = "pt-v291w-css";
  // 3.33.0: one look for every slide. The page colour, the app's text colours, and the accent colour for numbers only.
  css.textContent = `
    body.pt-wr-open { overflow: hidden; }
    #pt-wr { --wr-acc: var(--a400); position: fixed; inset: 0; z-index: 9800; display: flex; flex-direction: column; color: rgb(var(--z50)); background: rgb(var(--z950)); touch-action: manipulation; user-select: none; -webkit-user-select: none;
      animation: pt-wr-in .22s ease-out; padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom); }
    html[data-mode="light"] #pt-wr { --wr-acc: var(--a700, var(--a600)); }
    #pt-wr.out { opacity: 0; transition: opacity .2s; }
    @keyframes pt-wr-in { from { opacity: 0; } }
    .pt-wr-bars { display: flex; gap: 4px; padding: 12px 14px 0; }
    .pt-wr-bars > i { flex: 1 1 0; height: 3px; border-radius: 3px; background: rgb(var(--z800)); overflow: hidden; }
    .pt-wr-bars > i > b { display: block; height: 100%; width: 0; background: rgb(var(--z300)); }
    .pt-wr-bars > i.done > b { width: 100%; }
    .pt-wr-bars > i.now > b { animation: pt-wr-bar var(--pt-wr-per) linear forwards; }
    #pt-wr.paused .pt-wr-bars > i.now > b { animation-play-state: paused; }
    @keyframes pt-wr-bar { to { width: 100%; } }
    .pt-wr-x { position: absolute; top: calc(env(safe-area-inset-top) + 24px); right: 12px; width: 40px; height: 40px; display: grid; place-items: center; border-radius: 999px; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); z-index: 2; }
    .pt-wr-x svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; }
    .pt-wr-stage { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; padding: 56px 28px 40px; overflow: hidden; }
    .pt-wr-slide { width: 100%; max-width: 26rem; animation: pt-wr-up .4s cubic-bezier(.2,.8,.2,1); }
    @keyframes pt-wr-up { from { opacity: 0; transform: translateY(10px); } }
    @media (prefers-reduced-motion: reduce) { .pt-wr-slide, #pt-wr { animation: none; } }
    .pt-wr-slide > * { max-width: 100%; }
    .pt-wr-kick { font-size: .95rem; font-weight: 600; color: rgb(var(--z400)); margin-bottom: .7rem; overflow-wrap: anywhere; }
    .pt-wr-month { font-size: clamp(3.4rem, 17vw, 5.6rem); font-weight: 800; line-height: .95; letter-spacing: -.035em; color: rgb(var(--z50)); white-space: nowrap; }
    .pt-wr-sub { font-size: 1.15rem; font-weight: 600; margin-top: .8rem; color: rgb(var(--z300)); overflow-wrap: anywhere; }
    .pt-wr-sub2 { font-size: .85rem; font-weight: 600; margin-top: 1.4rem; color: rgb(var(--z400)); }
    .pt-wr-hint { font-size: .78rem; color: rgb(var(--z500)); margin-top: 2.5rem; }
    .pt-wr-big { font-size: clamp(4.6rem, 26vw, 8rem); font-weight: 800; line-height: .9; letter-spacing: -.045em; font-variant-numeric: tabular-nums; color: rgb(var(--wr-acc)); white-space: nowrap; }
    .pt-wr-big small { font-size: .34em; letter-spacing: -.01em; color: rgb(var(--z400)); font-weight: 700; }
    .pt-wr-unit { font-size: 1.25rem; font-weight: 700; margin-top: .45rem; color: rgb(var(--z100)); white-space: nowrap; }
    .pt-wr-name { font-size: clamp(2rem, 10vw, 3.1rem); font-weight: 800; line-height: 1.02; letter-spacing: -.025em; color: rgb(var(--z50)); word-break: break-word; margin-bottom: .2rem; }
    .pt-wr-name + .pt-wr-big { margin-top: 1rem; }
    .pt-wr-line { font-size: 1rem; line-height: 1.45; margin-top: .85rem; color: rgb(var(--z200)); overflow-wrap: anywhere; }
    .pt-wr-line b { font-weight: 700; color: rgb(var(--z50)); }
    .pt-wr-acc { color: rgb(var(--wr-acc)); font-weight: 800; font-variant-numeric: tabular-nums; }
    .pt-wr-dim { color: rgb(var(--z400)) !important; }
    .pt-wr-rows { margin-top: 1.2rem; border-top: 1px solid rgb(var(--z800)); }
    .pt-wr-rows li { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding: .7rem 0; border-bottom: 1px solid rgb(var(--z800)); font-size: 1.02rem; }
    .pt-wr-rows li span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; color: rgb(var(--z100)); }
    .pt-wr-rows li b { flex: none; font-weight: 800; color: rgb(var(--wr-acc)); font-variant-numeric: tabular-nums; }
    .pt-wr-rows li.me span { color: rgb(var(--z50)); font-weight: 800; }
    .pt-wr-wks { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 1.3rem; }
    .pt-wr-wk { width: 1.15rem; height: 1.15rem; border-radius: .3rem; border: 1.5px solid rgb(var(--z700)); }
    .pt-wr-wk.on { background: rgb(var(--wr-acc)); border-color: rgb(var(--wr-acc)); }
    .pt-wr-wk.cur { border-style: dashed; }
    #pt-wr[data-kind="year"] .pt-wr-wk { width: .8rem; height: .8rem; border-radius: .2rem; border-width: 1px; }
    #pt-wr[data-kind="year"] .pt-wr-wks { gap: 4px; }
    .pt-wr-chart { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 5px; align-items: end; height: 11rem; margin-top: .4rem; }
    .pt-wr-mo { display: flex; flex-direction: column; justify-content: flex-end; align-items: stretch; height: 100%; gap: 6px; min-width: 0; }
    .pt-wr-mo i { display: block; border-radius: 4px 4px 2px 2px; background: rgb(var(--wr-acc) / .45); }
    .pt-wr-mo.top i { background: rgb(var(--wr-acc)); }
    .pt-wr-mo.fut i { background: rgb(var(--z800)); }
    .pt-wr-mo b { font-size: .72rem; font-weight: 700; color: rgb(var(--z400)); text-align: center; }
    .pt-wr-grid { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid rgb(var(--z800)); }
    .pt-wr-grid > div { padding: .8rem .1rem .75rem; border-bottom: 1px solid rgb(var(--z800)); min-width: 0; }
    .pt-wr-grid > div:nth-child(odd) { padding-right: .8rem; border-right: 1px solid rgb(var(--z800)); }
    .pt-wr-grid > div:nth-child(even) { padding-left: .9rem; }
    .pt-wr-grid i { display: block; font-style: normal; font-size: .76rem; font-weight: 600; color: rgb(var(--z400)); }
    .pt-wr-grid b { display: block; margin-top: .15rem; font-size: 1.45rem; font-weight: 800; letter-spacing: -.02em; color: rgb(var(--wr-acc)); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pt-wr-acts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 1.4rem; }
    .pt-wr-acts button { padding: .85rem; border-radius: .9rem; font-size: .9rem; font-weight: 700; }
    #pt-wr-share { background: rgb(var(--a600)); color: #fff; }
    #pt-wr-done { background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z100)); }
    #pt-wr-play, #pt-wry-play { background: rgb(var(--a500) / .14); border: 1px solid rgb(var(--a500) / .5); color: rgb(var(--a300)); }
    html[data-mode="light"] #pt-wr-play, html[data-mode="light"] #pt-wry-play { color: rgb(var(--a600)); color: color-mix(in srgb, rgb(var(--a600)) 70%, #000); }
    html[data-mode="light"] #pt-wr-play, html[data-mode="light"] #pt-wry-play { color: rgb(var(--a600)); color: color-mix(in srgb, rgb(var(--a600)) 70%, #000); }
    @media (min-width: 640px) { #pt-wr { left: calc(50% - 220px); right: auto; width: 440px; box-shadow: 0 0 0 100vmax rgb(0 0 0 / .7); } }
  `;
  document.head.appendChild(css);
})();
