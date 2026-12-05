/* =====================================================================
 * PulseTrack 3.34.0: the app tour.
 *  The owner: "add it so u have a tutorial when u open pulsetrack for the first time after the tos and shows how to navigate the app
 *  and all the features aswell as showing how to do the api key".
 *   - Starts right after someone agrees to the Terms for the first time (module 127 sends "pt-terms-accepted"), once: localStorage
 *     "pt-tour" remembers it was seen. People who agreed before this version are not interrupted; it's in the menu (App tour) and in
 *     Settings > App (Show the app tour).
 *   - Eleven steps with Back, Next and Skip. Where a step is about something on screen (the tab bar, the menu button, Settings, the
 *     program list, the Progress tabs, Search) that part is lit up and the rest dimmed; the app switches to that screen for it.
 *   - The last part shows how to get an API key for the AI coach (module 155), step by step with each service's key page, and "Set it
 *     up now" opens the coach's setup.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const A = () => window.app, $ = id => document.getElementById(id), esc = s => PT.esc(s), SEEN = "pt-tour";
  const seen = () => { try { return !!localStorage.getItem(SEEN); } catch (e) { return false; } };
  const markSeen = () => { try { localStorage.setItem(SEEN, JSON.stringify({ v: 1, at: new Date().toISOString() })); } catch (e) { } };
  const view = v => () => { const a = A(); if (!a) return; try { a.showView(v); } catch (e) { } window.scrollTo(0, 0); };
  const prov = () => (PT.guideCloud && PT.guideCloud.PROV) || {};

  const STEPS = [
    { t: "Welcome to PulseTrack", x: "A one-minute tour: how to get around, what each part does, and how to turn on the AI coach. Everything you log stays on this phone.", go: view("home") },
    { t: "Getting around", x: "These tabs are always at the bottom. <b>Home</b> is your day, <b>Workout</b> is the workout you're doing, <b>History</b> has every session and <b>Progress</b> has your stats.", at: "#pt-tabbar", go: view("home") },
    { t: "The menu", x: "Everything else is in here: programs, the exercise library, body weight and photos, cardio, gym tools like the plate calculator, and the AI coach.", at: "#btn-open-drawer", go: view("home") },
    { t: "Settings", x: "Rest timers, kg or lb, the look of the app (colours, fonts, light or dark) and backups of your data.", at: "#btn-open-settings", go: view("home") },
    { t: "Programs", x: "Pick a ready-made program from these, or build your own below. PulseTrack moves you through its days and remembers where you are.", at: "#pgx-two", go: view("programs") },
    { t: "Working out", list: ["Tick each set as you finish it. The rest timer starts by itself.", "Every exercise shows last time and your best sets.", "<b>Guided mode</b> shows one exercise at a time with big buttons.", "Swap, add or remove exercises any time. Finish saves it to History."], go: view("home") },
    { t: "Progress", x: "Your records, the muscles you trained, strength levels, history with your monthly and yearly <b>Wrapped</b>, and badges.", at: "#pt-ptabs", go: view("progress") },
    { t: "Search and the guide", x: "<b>Search</b> in the menu finds any exercise, workout or setting. Ask it questions too, like \"where do I change my rest timer?\" or \"what's my best bench?\" (Settings > Home screen can put it on Home.)", at: "#pt-home-search", go: view("home") },
    { t: "Your AI coach", x: "Chat about anything: training, food, form, motivation. It knows your workouts and body stats, and it can suggest changes to your workout that you approve with <b>Apply</b>. It runs on an API key from your own account with an AI service.", go: view("home") },
    { t: "Getting an API key", key: true, go: view("home") },
    { t: "You're all set", x: "You can see this tour again any time: menu > <b>App tour</b>. Have a good workout.", go: view("home"), end: true },
  ];

  let i = 0, el = null, tried = false;
  function keyHtml() {
    const P = prov(), rows = Object.values(P).map(p => `<li><b>${esc(p.label)}</b>: <a href="${p.keyAt}" target="_blank" rel="noopener noreferrer">${esc(p.keyAt.replace(/^https:\/\//, ""))}</a></li>`).join("");
    return `<ol class="pt-tr-steps">
        <li><b>Pick a service.</b> Anthropic (Claude), OpenAI (ChatGPT) or Google (Gemini). Any of them works.</li>
        <li><b>Make a key.</b> Sign in on its website and create an API key:<ul>${rows}</ul></li>
        <li><b>Add a little credit and set a spending limit there.</b> Each message costs a small amount, charged to your account with them.</li>
        <li><b>Paste it in PulseTrack.</b> Menu > <b>AI coach</b>: pick the service, paste the key, read what is sent and tap <b>Turn on</b>.</li>
      </ol><p class="pt-tr-fine">The key stays on this phone and is never put in a backup.</p>`;
  }
  function target(s) {
    if (!s.at) return null;
    const t = document.querySelector(s.at); if (!t) return null;
    const r = t.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || getComputedStyle(t).display === "none") return null;
    return r;
  }
  function place() {
    if (!el) return;
    const s = STEPS[i], r = target(s), hole = el.querySelector(".pt-tr-hole"), card = el.querySelector(".pt-tr-card");
    el.classList.toggle("lit", !!r);
    if (r) {
      const pad = 6, top = Math.max(4, r.top - pad), left = Math.max(4, r.left - pad), h = Math.min(innerHeight - 8, r.height + pad * 2), w = Math.min(innerWidth - 8, r.width + pad * 2);
      Object.assign(hole.style, { top: top + "px", left: left + "px", width: w + "px", height: Math.min(h, innerHeight - top - 4) + "px" });
      const ch = card.offsetHeight, below = innerHeight - (top + h), above = top;
      // no room above or below for the card: scroll the page so the lit part sits just under the header, once
      if (below < ch + 16 && above < ch + 16 && !tried) {
        tried = true; const hd = document.querySelector("header"), want = (hd ? hd.getBoundingClientRect().bottom : 60) + 10;
        if (Math.abs(r.top - want) > 4) { window.scrollBy(0, r.top - want); requestAnimationFrame(place); return; }
      }
      card.style.top = (below >= ch + 16 || below >= above ? Math.min(innerHeight - ch - 12, top + h + 10) : Math.max(12, top - ch - 10)) + "px";
      card.style.bottom = "auto";
    } else { card.style.top = ""; card.style.bottom = ""; }
  }
  function show(n) {
    if (!el) return;
    i = Math.max(0, Math.min(STEPS.length - 1, n)); tried = false;
    const s = STEPS[i];
    try { if (s.go) s.go(); } catch (e) { }
    const card = el.querySelector(".pt-tr-card");
    card.innerHTML = `<div class="pt-tr-top"><span>${i + 1} of ${STEPS.length}</span><button type="button" class="pt-tr-skip" data-tr="skip">${s.end ? "Close" : "Skip tour"}</button></div>
      <h2 id="pt-tr-t">${esc(s.t)}</h2>
      ${s.x ? `<p>${s.x}</p>` : ""}${s.list ? `<ul class="pt-tr-list">${s.list.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}${s.key ? keyHtml() : ""}
      <div class="pt-tr-dots" aria-hidden="true">${STEPS.map((_, j) => `<i${j === i ? ' class="on"' : ""}></i>`).join("")}</div>
      <div class="pt-tr-nav">${i ? `<button type="button" data-tr="back">Back</button>` : ""}${s.key && PT.coach ? `<button type="button" data-tr="coach">Set it up now</button>` : ""}<button type="button" class="go" data-tr="${s.end ? "done" : "next"}">${s.end ? "Start" : i === 0 ? "Show me" : "Next"}</button></div>`;
    requestAnimationFrame(() => { place(); setTimeout(place, 120); });
    const go = card.querySelector(".go"); if (go) go.focus({ preventScroll: true });
  }
  function start(n) {
    if (el) return;
    el = document.createElement("div"); el.id = "pt-tour"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "pt-tr-t");
    el.innerHTML = `<div class="pt-tr-hole" aria-hidden="true"></div><div class="pt-tr-card"></div>`;
    document.body.appendChild(el);
    try { const a = A(); if (a && a.closeDrawer) a.closeDrawer(); } catch (e) { }
    show(n || 0);
  }
  function end(open) {
    markSeen();
    if (el) { el.remove(); el = null; }
    const a = A(); try { if (a) a.showView("home"); } catch (e) { }
    if (open && PT.coach) PT.coach.open();
  }
  document.addEventListener("click", e => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    if (t.closest("#pt-drawer-tour") || t.closest("#pt-tour-open")) {
      try { A().closeDrawer(); } catch (er) { }
      const m = $("modal-settings"); if (t.closest("#pt-tour-open") && m) { const x = $("btn-close-settings"); if (x) x.click(); }
      setTimeout(() => start(0), 150); return;
    }
    const b = t.closest("#pt-tour [data-tr]"); if (!b) return;
    const k = b.dataset.tr;
    if (k === "next") show(i + 1); else if (k === "back") show(i - 1); else if (k === "skip" || k === "done") end(false); else if (k === "coach") end(true);
  });
  document.addEventListener("keydown", e => {
    if (!el) return;
    if (e.key === "Escape") { e.preventDefault(); end(false); }
    else if (e.key === "ArrowRight") show(i + 1); else if (e.key === "ArrowLeft") show(i - 1);
  }, true);
  window.addEventListener("resize", () => place());
  document.addEventListener("pt-terms-accepted", () => { if (!seen()) setTimeout(() => start(0), 350); });

  // the menu (under the AI coach) and Settings > App
  function drawerItem() {
    if ($("pt-drawer-tour")) return;
    const g = $("pt-drawer-coach") || $("pt-drawer-guide") || $("pt-drawer-search"); if (!g) return;
    const b = g.cloneNode(true); b.id = "pt-drawer-tour";
    const ic = b.querySelector(".pt-dq-i"), lb = b.querySelector("span:last-child");
    if (ic && lb && ic !== lb) { ic.innerHTML = PT.ico ? PT.ico("compass") : "🧭"; lb.textContent = "App tour"; } else b.textContent = "🧭 App tour";
    b.setAttribute("aria-label", "App tour: how to use PulseTrack");
    g.insertAdjacentElement("afterend", b);
  }
  function settingsBtn() {
    const l = $("btn-legal"); if (!l || $("pt-tour-open")) return;
    const b = document.createElement("button"); b.type = "button"; b.id = "pt-tour-open"; b.className = l.className + " mt-2"; b.textContent = "Show the app tour";
    l.insertAdjacentElement("afterend", b);
  }
  const proto = ApplicationUI.prototype, oHome = proto.renderHomeView;
  proto.renderHomeView = function () { const r = oHome.apply(this, arguments); try { drawerItem(); } catch (e) { } return r; };
  setTimeout(() => { try { drawerItem(); settingsBtn(); } catch (e) { } }, 450);

  PT.tour = { start, end, at: () => (el ? i : -1), steps: STEPS.length, seen };

  const css = document.createElement("style"); css.id = "pt-v3340t-css";
  css.textContent = `
    #pt-tour { position: fixed; inset: 0; z-index: 2147482000; background: rgb(0 0 0 / .72); }
    #pt-tour.lit { background: transparent; }
    .pt-tr-hole { position: fixed; display: none; border-radius: 1rem; box-shadow: 0 0 0 200vmax rgb(0 0 0 / .72); outline: 2px solid rgb(var(--a400)); outline-offset: 0; transition: top .25s, left .25s, width .25s, height .25s; pointer-events: none; }
    #pt-tour.lit .pt-tr-hole { display: block; }
    .pt-tr-card { position: fixed; left: 50%; transform: translateX(-50%); bottom: calc(1rem + env(safe-area-inset-bottom, 0px)); width: calc(100% - 1.5rem); max-width: 26rem; max-height: calc(100% - 1.5rem); overflow-y: auto;
      padding: 1rem 1.1rem 1rem; border-radius: 1.25rem; background: rgb(var(--z900)); border: 1px solid rgb(var(--z800)); color: rgb(var(--z200)); box-shadow: 0 20px 50px rgb(0 0 0 / .5); }
    #pt-tour:not(.lit) .pt-tr-card { top: 50% !important; bottom: auto !important; transform: translate(-50%, -50%); }
    .pt-tr-top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; font-size: .74rem; font-weight: 700; color: rgb(var(--z400)); }
    .pt-tr-skip { padding: .3rem .6rem; border-radius: .6rem; font-size: .76rem; font-weight: 700; color: rgb(var(--z300)); background: rgb(var(--z800)); }
    .pt-tr-card h2 { font-size: 1.2rem; font-weight: 800; color: rgb(var(--z50)); margin: .5rem 0 .35rem; }
    .pt-tr-card p { font-size: .9rem; line-height: 1.5; }
    .pt-tr-card b { color: rgb(var(--z50)); font-weight: 800; }
    .pt-tr-list { margin: .2rem 0 0; padding-left: 1.1rem; list-style: disc; font-size: .88rem; line-height: 1.45; display: flex; flex-direction: column; gap: .3rem; }
    .pt-tr-steps { margin: .3rem 0 0; padding-left: 1.2rem; list-style: decimal; font-size: .86rem; line-height: 1.45; display: flex; flex-direction: column; gap: .45rem; }
    .pt-tr-steps ul { list-style: none; padding: 0; margin: .3rem 0 0; display: flex; flex-direction: column; gap: .2rem; }
    .pt-tr-steps a { color: rgb(var(--z100)); text-decoration: underline; overflow-wrap: anywhere; }
    .pt-tr-fine { font-size: .76rem !important; color: rgb(var(--z400)); margin-top: .5rem; }
    .pt-tr-dots { display: flex; justify-content: center; gap: 5px; margin: .9rem 0 .7rem; }
    .pt-tr-dots i { width: 6px; height: 6px; border-radius: 999px; background: rgb(var(--z700)); }
    .pt-tr-dots i.on { width: 16px; background: rgb(var(--a500)); }
    .pt-tr-nav { display: flex; gap: .5rem; }
    .pt-tr-nav button { flex: 1; padding: .75rem .6rem; border-radius: .85rem; font-size: .9rem; font-weight: 800; background: rgb(var(--z800)); color: rgb(var(--z100)); }
    .pt-tr-nav button.go { background: rgb(var(--a600)); color: #fff; }
    @media (prefers-reduced-motion: reduce) { .pt-tr-hole { transition: none; } }
  `;
  document.head.appendChild(css);
})();
