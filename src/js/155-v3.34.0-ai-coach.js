/* =====================================================================
 * PulseTrack 3.34.0: the AI coach.
 *  The owner: "is it possible for u to add an Ai to my app that can help with anything", then: paid with each person's own key,
 *  it sees everything (body stats too), and it can change things "but ask me first".
 *   - A chat (side menu > AI coach) that answers anything, back and forth, and knows your training and body data.
 *   - It runs on the cloud AI key of module 136 (Anthropic, OpenAI or Google; same keys, provider and model as the guide's cloud
 *     answers), but has its own Privacy Policy section ("AI coach, with your own key", approved by the owner Dec 3, 2026) and its
 *     own agreement: a fingerprint of that section under localStorage "pt-coach-ok". If the section changes, the coach is off until
 *     the person agrees again. Turn off deletes the agreement.
 *   - What is sent, exactly as the section says: the message and the earlier ones of the chat (up to 20), the instructions, and the
 *     data built by facts() below. Messages about pain, injuries, medicine or doses are never sent (the guide's safety check, 132):
 *     the phone answers them.
 *   - Changes: the model proposes them in ```pt-action {json}``` blocks. Each one shows as a card with Apply and Not now; nothing
 *     changes until Apply. Supported: add_exercise, swap_exercise, remove_exercise, set_sets (a day of the current program, or the
 *     workout open now, made the same way as on the workout screen) and new_workout (a Freestyle workout with those exercises).
 *     Exercise names have to be ones PulseTrack knows (the exercise list, your own exercises, your programs and history).
 *   - Chats are kept on this phone only: localStorage "pt-coach-chat" (not "pulsetrack_", so never in a backup). New chat deletes it.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined" || !PT.guideCloud || !PT.kit) return;
  const A = () => window.app, $ = id => document.getElementById(id), esc = s => PT.esc(s);
  const GC = PT.guideCloud, SECTION = "AI coach, with your own key", OK = "pt-coach-ok", CHAT = "pt-coach-chat";
  const SEND_N = 20, KEEP_N = 60, DAY = 86400000;
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: k => v => { try { localStorage.setItem(k, v); } catch (e) { } },
    del: k => { try { localStorage.removeItem(k); } catch (e) { } },
  };
  const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
  const ico = d => `<svg class="pt-co-i" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}"/></svg>`;
  const IC = { x: ico("M6.5 6.5l11 11M17.5 6.5l-11 11"), send: ico("M5 12h13M12.5 6.5L18 12l-5.5 5.5"), more: ico("M5 12h.01M12 12h.01M19 12h.01"), check: ico("M5 12.5l4.5 4.5L19 7.5") };

  /* ================================================================ the agreement (its own Privacy Policy section) */
  function sectionEl() {
    const t = $("pt-legal-privacy"); if (!t || !t.content) return null;
    const s = [...t.content.querySelectorAll("strong")].find(x => x.textContent.trim().startsWith(SECTION));
    return s ? s.closest("li") : null;
  }
  function fingerprint() {
    const el = sectionEl(); if (!el) return "";
    const t = el.textContent.replace(/\s+/g, " ").trim(); let h = 0x811c9dc5;
    for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16) + "-" + t.length;
  }
  function agreed() { const f = fingerprint(); if (!f) return false; try { const o = JSON.parse(ls.get(OK) || "null"); return !!(o && o.h === f); } catch (e) { return false; } }
  function askConsent(readOnly) {
    return new Promise(resolve => {
      const sec = sectionEl(); if (!sec) { resolve(false); return; }
      const el = PT.kit.sheet("pt-coach-sheet", 80);
      const card = PT.kit.openSheet(el, `${PT.kit.head(readOnly ? "AI coach: what is sent" : "Before you turn on the AI coach", "From the Privacy Policy")}
        <div class="pt-cc-text">${sec.innerHTML}</div>
        ${readOnly ? `<button type="button" class="pt-cc-go" data-close>Close</button>` : `
        <label class="pt-cc-ok"><input type="checkbox" id="pt-coc-check"><span>I have read this and agree</span></label>
        <div class="pt-cc-row"><button type="button" class="pt-cc-no" data-close>Cancel</button><button type="button" class="pt-cc-go" id="pt-coc-go" disabled>Turn on</button></div>`}`);
      let done = false; const fin = v => { if (!done) { done = true; resolve(v); } };
      el.__onClose = () => fin(false);
      if (readOnly) return;
      const tick = card.querySelector("#pt-coc-check"), go = card.querySelector("#pt-coc-go");
      tick.addEventListener("change", () => { go.disabled = !tick.checked; });
      go.addEventListener("click", () => { if (!tick.checked) return; ls.set(OK)(JSON.stringify({ h: fingerprint(), at: new Date().toISOString() })); fin(true); PT.kit.closeSheet(el); });
    });
  }
  const ready = () => agreed() && !!GC.cfg().key;

  /* ================================================================ the chat, kept on this phone */
  function load() { try { const o = JSON.parse(ls.get(CHAT) || "null"); return o && Array.isArray(o.msgs) ? o.msgs : []; } catch (e) { return []; } }
  let msgs = load(), busy = false, lastSent = "";
  const keep = () => { msgs = msgs.slice(-KEEP_N); if (msgs.length) ls.set(CHAT)(JSON.stringify({ v: 1, msgs })); else ls.del(CHAT); };

  /* ================================================================ what the coach knows (as the Privacy Policy lists it) */
  const sTime = s => num(s.ts) || (PT.fromDs(s.date) || new Date()).getTime();
  const setTxt = st => { if (!st) return ""; const w = num(st.w != null ? st.w : st.weight), r = st.r != null ? st.r : st.reps; return (st.min != null ? PT.num(num(st.min), 1) + " min" : (w > 0 ? PT.num(w, 1) + "×" : st.bw || st.bz ? "BW×" : "") + (r != null ? r : "")) + (st.t === "W" ? " (warm-up)" : ""); };
  function facts(a) {
    const L = [], u = a.unit ? a.unit() : "lb", now = new Date();
    L.push(`Today: ${PT.ds(now)} (${now.toLocaleDateString("en-US", { weekday: "long" })}). Units: ${u}.`);
    try { if (PT.goalFor) L.push(`Weekly goal: ${PT.goalFor(a, Date.now())} training days a week.`); } catch (e) { }
    const prog = a.activeProgram, day = a.activeDay;
    if (prog) {
      const seen = new Set(), days = [];
      (prog.days || []).forEach(d => { const k = (d.title || "") + "|" + (d.exercises || []).map(e => e.name + e.sets + e.reps).join(","); if (seen.has(k) || days.length >= 12) return; seen.add(k); days.push(d); });
      L.push(`Current program: ${prog.title} (${(prog.days || []).length} days${days.length < (prog.days || []).length ? "; the days that differ are listed" : ""}).`);
      days.forEach(d => L.push(`  Day ${d.dayNumber} "${d.title || ""}": ` + (d.exercises || []).map(e => `${e.name} ${e.sets || 0}×${e.reps || ""}`).join("; ")));
    } else L.push("Current program: none.");
    if (prog && day) {
      const parts = (day.exercises || []).map(ex => {
        const done = []; for (let s = 0; s < (ex.sets || 0); s++) { const e = a.logs[a.getLogKey(prog.id, day.dayNumber, ex.id, s)]; if (e && e.completed) done.push(setTxt({ w: e.weight, r: e.reps, t: e.tag })); }
        return `${ex.name} ${ex.sets || 0}×${ex.reps || ""}` + (done.length ? ` (done: ${done.join(", ")})` : "");
      });
      L.push(`Workout open now: Day ${day.dayNumber} "${day.title || ""}" of ${prog.title}: ` + (parts.join("; ") || "no exercises"));
    }
    const ss = (a.sessions || []).slice().sort((x, y) => sTime(y) - sTime(x));
    if (ss.length) {
      L.push(`Last ${Math.min(15, ss.length)} workouts (newest first):`);
      ss.slice(0, 15).forEach(s => L.push(`  ${s.date} "${s.dtitle || s.name || "Workout"}"${num(s.dur) ? ", " + Math.round(num(s.dur) / 60) + " min" : ""}: ` + (s.ex || []).map(e => `${e.name} ${(e.sets || []).map(setTxt).join(", ")}`).join("; ")));
    } else L.push("Workouts logged: none yet.");
    // best estimated 1RM per exercise, the 25 done most recently
    const best = {}, order = [];
    ss.forEach(s => (s.ex || []).forEach(e => {
      if (!order.includes(e.name)) order.push(e.name);
      (e.sets || []).forEach(st => { if (!st || st.t === "W") return; const v = a.setE1rm ? a.setE1rm(e.name, st, s.date) : 0; if (v > 0 && (!best[e.name] || v > best[e.name].v)) best[e.name] = { v, st, date: s.date }; });
    }));
    const bl = order.filter(n => best[n]).slice(0, 25);
    if (bl.length) L.push("Best estimated 1RM (best set, date): " + bl.map(n => `${n} ${PT.num(best[n].v, 0)} ${u} (${setTxt(best[n].st)}, ${best[n].date})`).join("; "));
    try {
      if (PT.weeksOf) {
        const W = PT.weeksOf(a), mon = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
        const wk = []; for (let i = 7; i >= 0; i--) { const t = mon(Date.now() - i * 7 * DAY), o = W.get(t); wk.push(`${PT.ds(new Date(t))}: ${o ? o.days.size : 0}`); }
        L.push("Days trained each week, last 8 weeks (week starting): " + wk.join(", "));
      }
    } catch (e) { }
    // body
    const body = (a.body || []).slice().sort((x, y) => (x.date < y.date ? -1 : 1)), cut = PT.ds(new Date(Date.now() - 90 * DAY));
    const bw = body.filter(b => b.date >= cut && (b.bw || b.bf));
    if (bw.length) L.push(`Body weight (${u}) and body fat, last 90 days: ` + bw.map(b => `${b.date} ${b.bw ? PT.num(num(b.bw), 1) : "–"}${b.bf ? " (" + PT.num(num(b.bf), 1) + "% fat)" : ""}`).join("; "));
    const meas = ["waist", "chest", "arms", "thighs"].map(k => { const e = body.filter(b => b[k]).pop(); return e ? `${k} ${PT.num(num(e[k]), 1)} (${e.date})` : ""; }).filter(Boolean);
    if (meas.length) L.push("Latest measurements: " + meas.join("; "));
    const food = body.filter(b => b.cal || b.pro).slice(-14);
    if (food.length) L.push("Calories and protein logged: " + food.map(b => `${b.date} ${b.cal ? num(b.cal) + " kcal" : ""}${b.pro ? " " + num(b.pro) + " g protein" : ""}`.trim()).join("; "));
    const ph = (a.settings && a.settings.phys) || {};
    const pp = [ph.age ? "age " + ph.age : "", ph.height ? "height " + ph.height + " cm" : "", ph.sex ? "sex " + (ph.sex === "f" ? "female" : "male") : "", ph.goal ? "goal " + ph.goal : ""].filter(Boolean);
    if (pp.length) L.push("Goal physique: " + pp.join(", "));
    return L.join("\n");
  }

  const SYSTEM = "You are the AI coach inside PulseTrack, a workout tracker app on the user's phone. Help with anything they ask: training, programs, exercise technique, " +
    "progress, nutrition basics, recovery, motivation, and general questions on any topic. Use the user's data below when it helps, and never invent data you don't have. " +
    "Be friendly, direct and practical: short paragraphs or short bullet lists, plain words, the user's units. " +
    "Never give medical, injury, medication, supplement-dose or other dosing advice; for pain or an injury, say to see a doctor or a physiotherapist.\n" +
    "You cannot change the app yourself and must never say you did. To suggest a change, add an action block on its own lines, exactly like this:\n" +
    "```pt-action\n{\"type\":\"add_exercise\",\"name\":\"Incline Dumbbell Press\",\"sets\":3,\"reps\":\"8-12\"}\n```\n" +
    "The user sees each block as a card with an Apply button, and nothing changes until they tap it. Only suggest changes when the user asks for one or agrees to one; " +
    "at most 5 blocks per answer, and say in words what each one does. Action types:\n" +
    "- add_exercise: {\"type\":\"add_exercise\",\"name\":...,\"sets\":3,\"reps\":\"8-12\",\"day\":2}\n" +
    "- swap_exercise: {\"type\":\"swap_exercise\",\"from\":...,\"to\":...,\"day\":2}\n" +
    "- remove_exercise: {\"type\":\"remove_exercise\",\"name\":...,\"day\":2}\n" +
    "- set_sets: {\"type\":\"set_sets\",\"name\":...,\"sets\":4,\"reps\":\"6-8\",\"day\":2}\n" +
    "- new_workout: {\"type\":\"new_workout\",\"title\":\"Push day\",\"exercises\":[{\"name\":...,\"sets\":3,\"reps\":\"8-10\"}]} (starts a one-off workout)\n" +
    "\"day\" is a day number of the current program; leave it out to mean the workout open now. A change to a day works like editing it on the workout screen. " +
    "Use exercise names exactly as they appear in the user's data, or common standard names (like \"Dumbbell Bench Press\").";

  /* ================================================================ the services, with the whole conversation */
  const CALL = {
    async anthropic(model, key, sys, turns, light = true) {
      const body = { model, max_tokens: 1500, system: sys, messages: turns.map(t => ({ role: t.role, content: t.text })) };
      if (light) body.output_config = { effort: "low" };
      try {
        const r = await GC.req("https://api.anthropic.com/v1/messages", { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" }, body);
        return ((r && r.content) || []).filter(b => b && b.type === "text").map(b => b.text).join("\n");
      } catch (e) { if (light && e.status === 400 && /effort|output_config/i.test(e.message)) return CALL.anthropic(model, key, sys, turns, false); throw e; }
    },
    async openai(model, key, sys, turns, light = true) {
      const body = { model, max_completion_tokens: 1800, messages: [{ role: "system", content: sys }].concat(turns.map(t => ({ role: t.role, content: t.text }))) };
      if (light) body.reasoning_effort = "low";
      try {
        const r = await GC.req("https://api.openai.com/v1/chat/completions", { "content-type": "application/json", authorization: "Bearer " + key }, body);
        const m = r && r.choices && r.choices[0] && r.choices[0].message; return m && typeof m.content === "string" ? m.content : "";
      } catch (e) { if (light && e.status === 400 && /reasoning/i.test(e.message)) return CALL.openai(model, key, sys, turns, false); throw e; }
    },
    async google(model, key, sys, turns) {
      const id = encodeURIComponent(model.replace(/^models\//, ""));
      const r = await GC.req(`https://generativelanguage.googleapis.com/v1beta/models/${id}:generateContent`, { "content-type": "application/json", "x-goog-api-key": key },
        { systemInstruction: { parts: [{ text: sys }] }, contents: turns.map(t => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.text }] })), generationConfig: { maxOutputTokens: 1800 } });
      const c = r && r.candidates && r.candidates[0];
      return ((c && c.content && c.content.parts) || []).filter(p => p && !p.thought && typeof p.text === "string").map(p => p.text).join("\n");
    },
  };
  /** the turns the service gets: the last SEND_N messages that went to it or came from it, starting with one of yours */
  function turns() {
    const t = msgs.filter(m => !m.local && !m.err && (m.role === "user" || m.role === "assistant")).slice(-SEND_N);
    while (t.length && t[0].role !== "user") t.shift();
    const out = []; t.forEach(m => { const last = out[out.length - 1]; if (last && last.role === m.role) last.text += "\n\n" + m.text; else out.push({ role: m.role, text: m.text }); });
    return out;
  }
  function why(e) {
    const P = GC.PROV[GC.cfg().provider];
    return ({ nokey: "there is no API key: add one in the coach's settings", key: `${P.name} refused the API key: check it in the coach's settings`, model: `${P.name} has no model called ${GC.cfg().model}: change it in the coach's settings`,
      limit: "too many requests, or no credit left on the account", busy: `${P.name} is busy right now, try again`, timeout: "no answer within 30 seconds", unreachable: "couldn't reach it: check your connection",
      empty: "it sent back an empty answer" }[e.why]) || ("it refused the request: " + String(e.message || "").slice(0, 140));
  }
  async function send(text) {
    const a = A(); text = String(text || "").trim(); if (!a || !text || busy) return;
    msgs.push({ role: "user", text, at: Date.now() });
    const safe = PT.guide && PT.guide.searchAnswer ? PT.guide.searchAnswer(text, PT.guide.context ? PT.guide.context() : {}) : null;
    if (safe && safe.kind === "safety") {        // never sent, now or later: the phone answers
      msgs[msgs.length - 1].local = true;
      msgs.push({ role: "assistant", text: safe.text, local: true, at: Date.now() }); keep(); draw(); return;
    }
    if (!ready()) { msgs.pop(); draw(); return; }
    keep(); busy = true; draw();
    const { provider, model, key } = GC.cfg(), P = GC.PROV[provider], sys = SYSTEM + "\n\nThe user's data:\n" + facts(a), tt = turns();
    lastSent = `To ${P.name}, model ${model}.\n\nInstructions:\n${sys}\n\n` + tt.map(t => (t.role === "user" ? "You: " : "Coach: ") + t.text).join("\n\n");
    try {
      const out = String(await CALL[provider](model, key, sys, tt) || "").trim();
      if (!out) throw Object.assign(new Error("Empty answer"), { why: "empty" });
      msgs.push({ role: "assistant", text: out, by: model, at: Date.now(), done: {} });
    } catch (e) {
      msgs.push({ role: "assistant", err: true, text: `${P.name} didn't answer: ${why(e)}.`, at: Date.now() });
    } finally { busy = false; keep(); draw(); }
  }

  /* ================================================================ suggested changes */
  const ACT_RX = /```pt-action\s*([\s\S]*?)```/g;
  function actionsOf(text) {
    const out = []; let m; ACT_RX.lastIndex = 0;
    while ((m = ACT_RX.exec(text)) && out.length < 5) { try { const o = JSON.parse(m[1].trim()); if (o && typeof o === "object" && typeof o.type === "string") out.push(o); } catch (e) { } }
    return out;
  }
  /** an exercise name PulseTrack knows: the list (and your own exercises), the programs, or your history */
  function knownName(a, n) {
    n = String(n || "").trim(); if (!n) return null;
    const lo = n.toLowerCase(), db = typeof EXERCISE_DATABASE !== "undefined" ? EXERCISE_DATABASE : [];
    const hit = db.find(e => e.name.toLowerCase() === lo); if (hit) return hit.name;
    try { const c = PT.exCanon && PT.exCanon(n); if (c && c.name) return c.name; } catch (e) { }
    const mine = [];
    (a.data.programs || []).forEach(p => (p.days || []).forEach(d => (d.exercises || []).forEach(e => mine.push(e.name))));
    (a.sessions || []).forEach(s => (s.ex || []).forEach(e => mine.push(e.name)));
    return mine.find(x => String(x).toLowerCase() === lo) || null;
  }
  const clampSets = v => Math.max(1, Math.min(10, Math.round(num(v) || 3)));
  const repsOf = v => String(v == null || v === "" ? "10" : v).replace(/[^\w\s\-–+./%]/g, "").slice(0, 16) || "10";
  /** what the card says, and whether it can be done now (and how) */
  function plan(a, o) {
    const prog = a.activeProgram;
    const dayOf = () => o.day != null && prog ? (prog.days || []).find(d => d.dayNumber === parseInt(o.day, 10)) || null : a.activeDay || null;
    const dayLab = d => { if (!d) return ""; if (o.day == null) return "today's workout"; const t = a.shortDayTitle ? a.shortDayTitle(prog, d) : d.title; return "Day " + d.dayNumber + (t && !/^Day \d/.test(t) ? " (" + t + ")" : ""); };
    const find = (d, n) => { const lo = String(n || "").trim().toLowerCase(), c = knownName(a, n); return (d.exercises || []).findIndex(e => e.name.toLowerCase() === lo || (c && e.name === c)); };
    const no = (text, why) => ({ text, why, ok: false });
    if (o.type === "new_workout") {
      const list = (Array.isArray(o.exercises) ? o.exercises : []).slice(0, 15).map(e => ({ n: knownName(a, e && e.name), raw: e && e.name, sets: clampSets(e && e.sets), reps: repsOf(e && e.reps) }));
      const title = String(o.title || "Coach workout").replace(/[<>"'`&]/g, "").trim().slice(0, 40) || "Coach workout", bad = list.filter(e => !e.n).map(e => e.raw);
      const text = `New workout "${title}": ` + list.map(e => `${e.n || e.raw} ${e.sets}×${e.reps}`).join(", ");
      if (!list.length) return no(text, "It has no exercises.");
      if (bad.length) return no(text, `PulseTrack doesn't know ${bad.map(x => `"${x}"`).join(", ")}. Add it in My Exercises first.`);
      return { text, ok: true, run: () => newWorkout(a, title, list) };
    }
    const d = dayOf();
    if (!prog || !d) return no(describe(o), o.day != null ? `Your current program has no Day ${o.day}.` : "Open a workout first.");
    if (o.type === "add_exercise") {
      const n = knownName(a, o.name), sets = clampSets(o.sets), reps = repsOf(o.reps), text = `Add ${n || o.name}, ${sets}×${reps}, to ${dayLab(d)}`;
      if (!n) return no(text, `PulseTrack doesn't know "${o.name}". Add it in My Exercises first.`);
      return { text, ok: true, run: () => { d.exercises.push({ id: "custom_" + Date.now() + "_" + Math.floor(Math.random() * 1e4), name: n, sets: PT.cardioKind && PT.cardioKind(n) ? 1 : sets, reps: PT.cardioKind && PT.cardioKind(n) ? "20 min" : reps, restSeconds: a.smartRest ? a.smartRest(n) : 90, restAuto: true, added: true, type: "standard" }); } };
    }
    if (o.type === "swap_exercise") {
      const i = find(d, o.from), to = knownName(a, o.to), text = `Swap ${i >= 0 ? d.exercises[i].name : o.from} for ${to || o.to} in ${dayLab(d)}`;
      if (i < 0) return no(text, `${dayLab(d)} has no "${o.from}".`);
      if (!to) return no(text, `PulseTrack doesn't know "${o.to}". Add it in My Exercises first.`);
      return { text, ok: true, run: () => { const ex = d.exercises[i]; if (!ex.origName) ex.origName = ex.name; ex.name = to; if (ex.name === ex.origName) delete ex.origName; } };
    }
    if (o.type === "remove_exercise") {
      const i = find(d, o.name), text = `Remove ${i >= 0 ? d.exercises[i].name : o.name} from ${dayLab(d)}`;
      if (i < 0) return no(text, `${dayLab(d)} has no "${o.name}".`);
      return { text, ok: true, run: () => { const gone = d.exercises.splice(i, 1)[0]; if (gone) (d.removed = d.removed || []).push({ ex: JSON.parse(JSON.stringify(gone)), idx: i }); } };
    }
    if (o.type === "set_sets") {
      const i = find(d, o.name), sets = clampSets(o.sets), reps = o.reps != null && o.reps !== "" ? repsOf(o.reps) : null;
      const text = `${i >= 0 ? d.exercises[i].name : o.name} in ${dayLab(d)}: ${sets} sets${reps ? " of " + reps : ""}`;
      if (i < 0) return no(text, `${dayLab(d)} has no "${o.name}".`);
      return { text, ok: true, run: () => { const ex = d.exercises[i]; ex.sets = sets; if (reps) ex.reps = reps; } };
    }
    return no(describe(o), "The app can't do this kind of change.");
  }
  const describe = o => String(o.type || "change").replace(/_/g, " ") + (o.name ? ": " + o.name : "");
  function newWorkout(a, title, list) {
    if (!a.data || !Array.isArray(a.data.programs)) a.data = { programs: [] };
    let prog = a.data.programs.find(p => p.id === "freestyle");
    if (!prog) { prog = { id: "freestyle", title: "Freestyle Workouts", description: "Empty workouts you build on the fly. Add any exercise from the library.", tags: ["Custom"], days: [{ dayNumber: 1, title: "Freestyle", estimatedMinutes: 45, exercises: [] }] }; a.data.programs.push(prog); }
    const day = prog.days[0];
    if (a.clearDayLogs) a.clearDayLogs(prog, day);
    day.title = title; delete day.removed;
    day.exercises = list.map((e, i) => ({ id: "custom_" + Date.now() + "_" + i, name: e.n, sets: PT.cardioKind && PT.cardioKind(e.n) ? 1 : e.sets, reps: PT.cardioKind && PT.cardioKind(e.n) ? "20 min" : e.reps, restSeconds: a.smartRest ? a.smartRest(e.n) : 90, restAuto: true, added: true, type: "standard" }));
    WorkoutStorage.saveLogs(a.logs);
    a.selectProgram(prog, day, true);
    return "workout";
  }
  async function apply(mi, ai) {
    const a = A(), m = msgs[mi]; if (!a || !m) return;
    const o = actionsOf(m.text)[ai]; if (!o) return;
    const p = plan(a, o); if (!p.ok) { draw(); return; }
    if (o.type === "new_workout") {
      const f = (a.data.programs || []).find(x => x.id === "freestyle"), fd = f && f.days && f.days[0];
      if (fd && (fd.exercises || []).length && !await PT.confirm("Replace your current freestyle workout with this one? Anything you finished is already saved in History.")) return;
    }
    let go = null;
    try { go = p.run(); WorkoutStorage.setData(a.data); } catch (e) { console.error("PulseTrack coach apply", e); a.toast && a.toast("That change didn't work"); return; }
    m.done = Object.assign({}, m.done, { [ai]: 1 }); keep();
    try { if (go === "workout") { close(); a.showView("workout"); } else if (a.dom && a.dom.viewWorkout && !a.dom.viewWorkout.classList.contains("hidden")) a.renderWorkoutView(); } catch (e) { }
    a.toast && a.toast("Done: " + p.text);
    draw();
  }

  /* ================================================================ the screen */
  // a little Markdown, after escaping everything: paragraphs, - and 1. lists, **bold**, `code`, # headings
  function md(text) {
    const lines = esc(text).split(/\n/), out = []; let list = null;
    const inl = s => s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, "<code>$1</code>");
    const endList = () => { if (list) { out.push(`</${list}>`); list = null; } };
    lines.forEach(l => {
      const t = l.trim(), ul = /^[-*•] +(.*)/.exec(t), ol = /^\d+[.)] +(.*)/.exec(t), h = /^#{1,4} +(.*)/.exec(t);
      if (ul || ol) { const k = ul ? "ul" : "ol"; if (list !== k) { endList(); out.push(`<${k}>`); list = k; } out.push(`<li>${inl((ul || ol)[1])}</li>`); return; }
      endList();
      if (!t) return;
      out.push(h ? `<p class="h">${inl(h[1])}</p>` : `<p>${inl(t)}</p>`);
    });
    endList(); return out.join("");
  }
  const SUGGEST = ["How is my training going?", "Build me a 45 minute push workout", "What should I eat after a workout?", "Why is my bench stuck?"];
  function bubble(m, i) {
    if (m.role === "user") return `<div class="pt-co-u"><p>${esc(m.text)}</p></div>`;
    const a = A(), acts = m.err || m.local ? [] : actionsOf(m.text), txt = m.text.replace(ACT_RX, "").trim();
    const cards = acts.map((o, j) => {
      const p = plan(a, o), done = m.done && m.done[j];
      return `<div class="pt-co-act${done ? " done" : ""}"><p>${esc(p.text)}</p>${!done && !p.ok ? `<p class="why">${esc(p.why)}</p>` : ""}
        <div class="pt-co-ab">${done ? `<span>${IC.check}Applied</span>` : `<button type="button" class="go" data-coa="${i}:${j}" ${p.ok ? "" : "disabled"}>Apply</button><button type="button" data-cox="${i}:${j}">Not now</button>`}</div></div>`;
    }).filter((h, j) => !(m.skip && m.skip[j])).join("");
    return `<div class="pt-co-b${m.err ? " err" : ""}">${md(txt || (acts.length ? "" : "…"))}${cards}${m.local ? `<p class="pt-co-by">Answered on the phone. Messages like this are never sent.</p>` : ""}</div>`;
  }
  function setupHtml() {
    const c = GC.cfg(), P = GC.PROV[c.provider], ok = agreed();
    return `<div class="pt-co-setup">
      <h2>Your AI coach</h2>
      <p>Ask it anything, from "how is my squat going?" to "what's a good warm-up?". It knows your workouts, records and body stats, and it can suggest changes you approve with one tap.</p>
      <p>It runs on your own API key from Anthropic (Claude), OpenAI (ChatGPT) or Google (Gemini). Each message is charged to your account with them, so set a spending limit there.</p>
      <ol class="pt-co-steps">
        <li><b>Pick a service</b><div class="pt-co-prov" role="group" aria-label="AI service">${Object.entries(GC.PROV).map(([id, p]) => `<button type="button" data-cop="${id}" aria-pressed="${id === c.provider}">${esc(p.label)}</button>`).join("")}</div></li>
        <li><b>Make a key</b> in your ${esc(P.name)} account (sign in, then create an API key, and set a spending limit there): <a href="${P.keyAt}" target="_blank" rel="noopener noreferrer">${esc(P.keyAt.replace(/^https:\/\//, ""))}</a></li>
        <li><b>Paste it here</b><input id="pt-co-key" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${c.key ? "Saved, ending in " + esc(c.key.slice(-4)) + ". Paste to replace" : "Paste your " + esc(P.name) + " key"}"></li>
        <li><b>Read what is sent</b> and agree${ok ? ` <span class="pt-co-okd">${IC.check}Agreed</span>` : ""}</li>
      </ol>
      <button type="button" class="pt-co-start" id="pt-co-start">${ok ? "Save and start" : "Read and turn on"}</button>
      <p class="pt-co-fine">The key stays on this phone and never goes in a backup. The Privacy Policy section "AI coach, with your own key" says exactly what is sent.</p>
    </div>`;
  }
  function settingsHtml() {
    const c = GC.cfg(), P = GC.PROV[c.provider];
    return `<div class="pt-co-menu" id="pt-co-menu">
      <p class="t">Coach settings</p>
      <p class="s">${esc(P.label)}, model <b>${esc(c.model)}</b>${c.key ? `, key ending in ${esc(c.key.slice(-4))}` : ""}.</p>
      <label class="pt-co-l">Model<input id="pt-co-model" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(c.model)}" list="pt-co-models"></label>
      <datalist id="pt-co-models">${P.models.map(m => `<option value="${esc(m)}">`).join("")}</datalist>
      <div class="row"><button type="button" data-com="new">New chat</button><button type="button" data-com="policy">What is sent</button>${lastSent ? `<button type="button" data-com="last">Last request</button>` : ""}</div>
      <div class="row"><button type="button" data-com="setup">Change service or key</button><button type="button" data-com="forget">Forget key</button><button type="button" data-com="off">Turn off</button></div>
    </div>`;
  }
  let menuOpen = false, setupOpen = false;
  function draw() {
    const o = $("pt-coach"); if (!o) return;
    const on = ready() && !setupOpen, c = GC.cfg(), P = GC.PROV[c.provider];
    o.querySelector(".pt-co-sub").textContent = on ? `${P.name} · ${c.model}` : "Set up";
    o.querySelector("#pt-co-more").hidden = !on;
    const body = o.querySelector(".pt-co-body");
    if (!on) { body.innerHTML = setupHtml(); o.querySelector(".pt-co-foot").hidden = true; return; }
    o.querySelector(".pt-co-foot").hidden = false;
    body.innerHTML = (menuOpen ? settingsHtml() : "") + (msgs.length ? msgs.map(bubble).join("") : `<div class="pt-co-hi"><p class="h">Hi! Ask me anything.</p><p>I can see your workouts, records and body stats. If I suggest a change, you decide with Apply.</p>
      <div class="pt-co-sug">${SUGGEST.map(s => `<button type="button" data-cos="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`)
      + (busy ? `<div class="pt-co-b pt-co-typing" aria-label="The coach is writing"><i></i><i></i><i></i></div>` : "");
    const sendB = $("pt-co-send"); if (sendB) sendB.disabled = busy;
    requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
  }
  function open(prefill) {
    let o = $("pt-coach");
    if (!o) {
      o = document.createElement("div"); o.id = "pt-coach"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "AI coach");
      o.innerHTML = `<div class="pt-co-head"><button type="button" class="pt-co-x" id="pt-co-close" aria-label="Close the AI coach">${IC.x}</button>
          <div class="pt-co-ti"><p>AI coach</p><p class="pt-co-sub"></p></div><button type="button" class="pt-co-x" id="pt-co-more" aria-label="Coach settings">${IC.more}</button></div>
        <div class="pt-co-body" aria-live="polite"></div>
        <form class="pt-co-foot" id="pt-co-form"><textarea id="pt-co-in" rows="1" placeholder="Ask anything" aria-label="Message the AI coach"></textarea><button type="submit" id="pt-co-send" aria-label="Send">${IC.send}</button></form>`;
      document.body.appendChild(o); document.body.classList.add("pt-coach-on");
    }
    menuOpen = false; setupOpen = false; draw();
    if (prefill) { const i = $("pt-co-in"); if (i) i.value = prefill; }
    return o;
  }
  function close() { const o = $("pt-coach"); if (o) o.remove(); document.body.classList.remove("pt-coach-on"); menuOpen = false; setupOpen = false; }
  async function start() {
    const k = $("pt-co-key"), v = k ? k.value.replace(/\s+/g, "") : "";
    if (v) GC.setKey(GC.cfg().provider, v);
    if (!GC.cfg().key) { const a = A(); a && a.toast && a.toast("Paste your API key first"); if (k) k.focus(); return; }
    if (!agreed() && !await askConsent(false)) return;
    setupOpen = false; draw();
    const i = $("pt-co-in"); if (i) i.focus();
  }

  document.addEventListener("click", async e => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest("#pt-drawer-coach")) { try { A().closeDrawer(); } catch (er) { } open(); return; }
    if (!t.closest("#pt-coach")) return;
    const a = A();
    if (t.closest("#pt-co-close")) { close(); return; }
    if (t.closest("#pt-co-more")) { menuOpen = !menuOpen; draw(); if (menuOpen) { const b = document.querySelector("#pt-coach .pt-co-body"); if (b) b.scrollTop = 0; } return; }
    const p = t.closest("[data-cop]");
    if (p) { const g = a.settings.guideCloud = Object.assign({ models: {} }, a.settings.guideCloud || {}, { provider: p.dataset.cop }); PT.guideBox && PT.guideBox.save ? PT.guideBox.save(a) : WorkoutStorage.saveSettings(a.settings); void g; draw(); return; }
    if (t.closest("#pt-co-start")) { start(); return; }
    const s = t.closest("[data-cos]"); if (s) { send(s.dataset.cos); return; }
    const ap = t.closest("[data-coa]"); if (ap) { const [mi, ai] = ap.dataset.coa.split(":").map(Number); apply(mi, ai); return; }
    const nx = t.closest("[data-cox]"); if (nx) { const [mi, ai] = nx.dataset.cox.split(":").map(Number); const m = msgs[mi]; if (m) { m.skip = Object.assign({}, m.skip, { [ai]: 1 }); keep(); draw(); } return; }
    const mm = t.closest("[data-com]");
    if (mm) {
      const k = mm.dataset.com;
      if (k === "new") { msgs = []; keep(); menuOpen = false; draw(); }
      else if (k === "policy") askConsent(true);
      else if (k === "last") { const el = PT.kit.sheet("pt-coach-last", 80); PT.kit.openSheet(el, `${PT.kit.head("Last request", "Exactly what went to the service (never your key)")}<pre class="pt-co-pre">${esc(lastSent)}</pre><button type="button" class="pt-cc-go" data-close>Close</button>`); }
      else if (k === "setup") { setupOpen = true; menuOpen = false; draw(); }
      else if (k === "forget") { try { localStorage.removeItem(GC.KEYS); } catch (er) { } menuOpen = false; draw(); a.toast && a.toast("Keys deleted from this phone"); }
      else if (k === "off") { ls.del(OK); menuOpen = false; draw(); a.toast && a.toast("The AI coach is off. Nothing more is sent."); }
    }
  });
  document.addEventListener("submit", e => {
    if (!e.target || e.target.id !== "pt-co-form") return;
    e.preventDefault(); const i = $("pt-co-in"); if (!i) return; const v = i.value; i.value = ""; i.style.height = ""; send(v);
  });
  document.addEventListener("keydown", e => {
    if (e.target && e.target.id === "pt-co-in" && e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); const f = $("pt-co-form"); if (f) f.requestSubmit ? f.requestSubmit() : f.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true })); }
    if (e.key === "Escape" && $("pt-coach") && !document.querySelector("#pt-coach-sheet:not(.hidden), #pt-coach-last:not(.hidden)")) close();
  });
  document.addEventListener("input", e => { if (e.target && e.target.id === "pt-co-in") { const i = e.target; i.style.height = "auto"; i.style.height = Math.min(140, i.scrollHeight) + "px"; } });
  document.addEventListener("change", e => {
    if (!e.target || e.target.id !== "pt-co-model") return;
    const a = A(), c = GC.cfg(), g = a.settings.guideCloud = Object.assign({ provider: c.provider, models: {} }, a.settings.guideCloud || {});
    g.models = Object.assign({}, g.models); g.models[c.provider] = e.target.value.trim(); WorkoutStorage.saveSettings(a.settings); draw();
  });

  // the side menu: AI coach, under Guide
  function drawerItem() {
    if ($("pt-drawer-coach")) return;
    const g = $("pt-drawer-guide") || $("pt-drawer-search"); if (!g) return;
    const b = g.cloneNode(true); b.id = "pt-drawer-coach";
    const ic = b.querySelector(".pt-dq-i"), lb = b.querySelector("span:last-child");
    if (ic && lb && ic !== lb) { ic.innerHTML = PT.ico ? PT.ico("sparkle") : "🤖"; lb.textContent = "AI coach"; } else b.textContent = "🤖 AI coach";
    b.setAttribute("aria-label", "AI coach: chat about anything");
    g.insertAdjacentElement("afterend", b);
  }
  const proto = ApplicationUI.prototype, oHome = proto.renderHomeView;
  proto.renderHomeView = function () { const r = oHome.apply(this, arguments); try { drawerItem(); } catch (e) { } return r; };
  setTimeout(() => { try { drawerItem(); } catch (e) { } }, 400);

  PT.coach = { open, close, send, facts: () => facts(A()), SYSTEM, actionsOf, plan: o => plan(A(), o), ready, agreed, askConsent, fingerprint, turns: () => turns(), chat: () => msgs.slice(), last: () => lastSent, reset: () => { msgs = []; keep(); } };

  const css = document.createElement("style"); css.id = "pt-v3340-css";
  css.textContent = `
    #pt-coach { position: fixed; inset: 0; z-index: 55; display: flex; flex-direction: column; background: rgb(var(--z950)); color: rgb(var(--z100)); }
    body.pt-coach-on { overflow: hidden; }
    html.pt-vv-drift #pt-coach { top: var(--pt-vv-top, 0px); bottom: auto; height: var(--pt-vv-h, 100%); }
    .pt-co-i { width: 1.15rem; height: 1.15rem; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; flex: none; }
    .pt-co-head { flex: none; display: grid; grid-template-columns: 2.5rem minmax(0, 1fr) 2.5rem; align-items: center; gap: .5rem; padding: calc(env(safe-area-inset-top, 0px) + .55rem) 1rem .6rem; border-bottom: 1px solid rgb(var(--z900)); }
    .pt-co-x { width: 2.5rem; height: 2.5rem; display: grid; place-items: center; border-radius: 999px; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); }
    .pt-co-x[hidden] { visibility: hidden; display: grid; }
    .pt-co-ti { text-align: center; min-width: 0; }
    .pt-co-ti p:first-child { font-size: .95rem; font-weight: 800; color: rgb(var(--z50)); }
    .pt-co-sub { font-size: .72rem; font-weight: 600; color: rgb(var(--z400)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pt-co-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; padding: 1rem; display: flex; flex-direction: column; gap: .75rem; width: 100%; max-width: 40rem; margin: 0 auto; }
    .pt-co-u { align-self: flex-end; max-width: 85%; padding: .6rem .85rem; border-radius: 1.1rem 1.1rem .35rem 1.1rem; background: rgb(var(--a600)); color: #fff; font-size: .92rem; line-height: 1.4; white-space: pre-wrap; overflow-wrap: anywhere; }
    .pt-co-b { align-self: flex-start; max-width: 92%; padding: .65rem .9rem; border-radius: 1.1rem 1.1rem 1.1rem .35rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); font-size: .92rem; line-height: 1.5; overflow-wrap: anywhere; }
    .pt-co-b p { margin: .35rem 0; } .pt-co-b p:first-child { margin-top: 0; } .pt-co-b p:last-child { margin-bottom: 0; }
    .pt-co-b p.h { font-weight: 800; color: rgb(var(--z50)); }
    .pt-co-b ul, .pt-co-b ol { margin: .35rem 0; padding-left: 1.2rem; } .pt-co-b ul { list-style: disc; } .pt-co-b ol { list-style: decimal; } .pt-co-b li { margin: .2rem 0; }
    .pt-co-b b { color: rgb(var(--z50)); font-weight: 800; }
    .pt-co-b code { font-size: .85em; padding: .05rem .3rem; border-radius: .35rem; background: rgb(var(--z800)); }
    .pt-co-b.err { border-color: rgb(244 63 94 / .45); color: rgb(var(--z200)); }
    .pt-co-by { font-size: .72rem !important; color: rgb(var(--z400)); }
    .pt-co-act { margin-top: .6rem; padding: .65rem .7rem; border-radius: .85rem; background: rgb(var(--z950)); border: 1px solid rgb(var(--a500) / .5); }
    .pt-co-act p { font-size: .86rem; font-weight: 700; color: rgb(var(--z50)); margin: 0 !important; }
    .pt-co-act p.why { font-size: .76rem; font-weight: 600; color: rgb(var(--z400)); margin-top: .3rem !important; }
    .pt-co-act.done { border-color: rgb(var(--z800)); }
    .pt-co-ab { display: flex; gap: .5rem; margin-top: .55rem; }
    .pt-co-ab button { flex: 1; padding: .55rem .6rem; border-radius: .7rem; font-size: .82rem; font-weight: 800; background: rgb(var(--z800)); color: rgb(var(--z100)); }
    .pt-co-ab button.go { background: rgb(var(--a600)); color: #fff; }
    .pt-co-ab button:disabled { background: rgb(var(--z800)); color: rgb(var(--z500)); }
    .pt-co-ab span { display: inline-flex; align-items: center; gap: .3rem; font-size: .8rem; font-weight: 800; color: rgb(52 211 153); }
    .pt-co-typing { display: flex; gap: .3rem; padding: .85rem 1rem; }
    .pt-co-typing i { width: .45rem; height: .45rem; border-radius: 999px; background: rgb(var(--z400)); animation: pt-co-dot 1s infinite ease-in-out; }
    .pt-co-typing i:nth-child(2) { animation-delay: .15s; } .pt-co-typing i:nth-child(3) { animation-delay: .3s; }
    @keyframes pt-co-dot { 0%, 80%, 100% { opacity: .25; } 40% { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .pt-co-typing i { animation: none; opacity: .7; } }
    .pt-co-hi { margin: auto 0; text-align: center; padding: 1rem .5rem; }
    .pt-co-hi .h { font-size: 1.25rem; font-weight: 800; color: rgb(var(--z50)); margin-bottom: .4rem; }
    .pt-co-hi p { font-size: .9rem; color: rgb(var(--z300)); line-height: 1.45; }
    .pt-co-sug { display: flex; flex-direction: column; gap: .5rem; margin-top: 1.2rem; }
    .pt-co-sug button { padding: .7rem .9rem; border-radius: .9rem; text-align: left; font-size: .88rem; font-weight: 600; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z100)); }
    .pt-co-foot { flex: none; display: flex; align-items: flex-end; gap: .5rem; width: 100%; max-width: 40rem; margin: 0 auto; padding: .6rem 1rem calc(.7rem + env(safe-area-inset-bottom, 0px)); border-top: 1px solid rgb(var(--z900)); background: rgb(var(--z950)); }
    .pt-co-foot[hidden] { display: none; }
    .pt-co-foot textarea { flex: 1; min-width: 0; resize: none; max-height: 140px; padding: .7rem .9rem; border-radius: 1.2rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z50)); font-size: 1rem; line-height: 1.35; }
    .pt-co-foot textarea:focus { outline: none; border-color: rgb(var(--a500)); }
    .pt-co-foot button { flex: none; width: 2.9rem; height: 2.9rem; display: grid; place-items: center; border-radius: 999px; background: rgb(var(--a600)); color: #fff; }
    .pt-co-foot button:disabled { background: rgb(var(--z800)); color: rgb(var(--z500)); }
    .pt-co-setup { display: flex; flex-direction: column; gap: .75rem; padding-bottom: 1rem; }
    .pt-co-setup h2 { font-size: 1.4rem; font-weight: 800; color: rgb(var(--z50)); }
    .pt-co-setup > p { font-size: .9rem; line-height: 1.5; color: rgb(var(--z300)); }
    .pt-co-steps { list-style: none; counter-reset: s; display: flex; flex-direction: column; gap: .6rem; margin: .3rem 0; }
    .pt-co-steps li { counter-increment: s; position: relative; padding: .75rem .8rem .8rem 2.6rem; border-radius: 1rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); font-size: .86rem; line-height: 1.45; color: rgb(var(--z300)); }
    .pt-co-steps li::before { content: counter(s); position: absolute; left: .8rem; top: .75rem; width: 1.35rem; height: 1.35rem; display: grid; place-items: center; border-radius: 999px; background: rgb(var(--a600)); color: #fff; font-size: .75rem; font-weight: 800; }
    .pt-co-steps b { display: block; color: rgb(var(--z50)); font-weight: 800; margin-bottom: .2rem; }
    .pt-co-steps a { color: rgb(var(--z100)); text-decoration: underline; overflow-wrap: anywhere; }
    .pt-co-steps input { width: 100%; margin-top: .4rem; padding: .65rem .75rem; border-radius: .75rem; background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z50)); font-size: 1rem; }
    .pt-co-prov { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .3rem; }
    .pt-co-prov button { padding: .45rem .7rem; border-radius: 999px; font-size: .8rem; font-weight: 700; background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z300)); }
    .pt-co-prov button[aria-pressed="true"] { color: rgb(var(--z50)); border-color: rgb(var(--a500)); background: rgb(var(--a500) / .15); }
    .pt-co-okd { display: inline-flex; align-items: center; gap: .2rem; color: rgb(52 211 153); font-weight: 800; }
    .pt-co-start { padding: .9rem; border-radius: 1rem; background: rgb(var(--a600)); color: #fff; font-size: 1rem; font-weight: 800; }
    .pt-co-fine { font-size: .76rem; line-height: 1.45; color: rgb(var(--z400)); }
    .pt-co-menu { padding: .8rem; border-radius: 1rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); display: flex; flex-direction: column; gap: .55rem; }
    .pt-co-menu .t { font-size: .9rem; font-weight: 800; color: rgb(var(--z50)); }
    .pt-co-menu .s { font-size: .8rem; color: rgb(var(--z300)); }
    .pt-co-menu .row { display: flex; flex-wrap: wrap; gap: .4rem; }
    .pt-co-menu .row button { padding: .5rem .75rem; border-radius: .7rem; font-size: .8rem; font-weight: 700; background: rgb(var(--z800)); color: rgb(var(--z100)); }
    .pt-co-l { display: flex; flex-direction: column; gap: .3rem; font-size: .78rem; font-weight: 700; color: rgb(var(--z400)); }
    .pt-co-l input { padding: .55rem .7rem; border-radius: .7rem; background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z50)); font-size: .95rem; }
    .pt-co-pre { max-height: 55vh; overflow: auto; white-space: pre-wrap; font-size: .72rem; line-height: 1.45; color: rgb(var(--z300)); background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); border-radius: .75rem; padding: .75rem; }
    #pt-coach-sheet .pt-cc-text { font-size: .8125rem; line-height: 1.55; color: rgb(var(--z300)); max-height: 52vh; overflow-y: auto; padding: .25rem .75rem .25rem 0; }
    #pt-coach-sheet .pt-cc-text p { margin: .5rem 0; } #pt-coach-sheet .pt-cc-text p:first-child { margin-top: 0; }
    #pt-coach-sheet .pt-cc-text ul { margin: .4rem 0; padding-left: 1.125rem; list-style: disc; } #pt-coach-sheet .pt-cc-text ul ul { list-style: circle; margin: .25rem 0; }
    #pt-coach-sheet .pt-cc-text li { margin: .3rem 0; } #pt-coach-sheet .pt-cc-text li > p { margin: 0; } #pt-coach-sheet .pt-cc-text strong { color: rgb(var(--z100)); }
    #pt-coach-sheet .pt-cc-ok { display: flex; gap: .75rem; align-items: flex-start; font-size: .875rem; line-height: 1.4; font-weight: 600; color: rgb(var(--z100)); padding: .75rem; border: 1px solid rgb(var(--z800)); border-radius: .75rem; cursor: pointer; }
    #pt-coach-sheet .pt-cc-ok input { width: 1.25rem; height: 1.25rem; flex: none; margin-top: .05rem; accent-color: rgb(var(--a600)); }
    #pt-coach-sheet .pt-cc-row { display: flex; gap: .5rem; }
    #pt-coach-sheet .pt-cc-go, #pt-coach-sheet .pt-cc-no, #pt-coach-last .pt-cc-go { flex: 1; width: 100%; padding: .8rem; border-radius: .75rem; font-size: .9375rem; font-weight: 800; }
    #pt-coach-sheet .pt-cc-go, #pt-coach-last .pt-cc-go { background: rgb(var(--a600)); color: #fff; }
    #pt-coach-sheet .pt-cc-no { background: rgb(var(--z800)); color: rgb(var(--z100)); }
    #pt-coach-sheet .pt-cc-go:disabled { background: rgb(var(--z800)); color: rgb(var(--z400)); }
  `;
  document.head.appendChild(css);
})();
