/* =====================================================================
 * PulseTrack 3.37.0: the Studio themes.
 *   - A new "Studio" group in the theme gallery: 14 complete looks (11 dark, 3 light). Each one is picked as a whole: one calm
 *     accent, a quiet background, a matching font, and card, button and tab bar styles that go together.
 *   - They only use colours, backgrounds, effects and fonts that already exist, so the readability checks treat them like any other theme.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof PT === "undefined") return;
  // Line icons for the workout screen (they replace the emoji, which every phone draws differently). PT.ico(name) returns inline SVG that takes the text colour.
  const P = {
    dumbbell: "M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11",
    mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4",
    target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
    swap: "M4 8h13l-3-3M20 16H7l3 3",
    video: "M4 7h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM15 11l6-3v8l-6-3",
    path: "M6 20c0-8 6-6 6-12M9 7l3-3 3 3",
    timer: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    note: "M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4",
    plus: "M12 5v14M5 12h14",
    wrench: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5z",
    search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    chat: "M4 5h16v11H9l-5 4V5z",
    sparkle: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z",
    compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5 5-2z",
    plate: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
    calc: "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",
    share: "M12 3v12M8 7l4-4 4 4M5 13v7h14v-7",
    copy: "M9 9h11v11H9zM5 15V4h11",
    puzzle: "M10 4h4v3a2 2 0 1 1 0 4h3v4h-3a2 2 0 1 0-4 0H7v-4a2 2 0 1 1 0-4h3V4z",
    skip: "M5 5l9 7-9 7V5zM18 5v14",
    trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2zM10 21h4",
    trophy: "M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4v2a3 3 0 0 0 4 3M16 6h4v2a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
    medal: "M12 12a5 5 0 1 0 0 .01zM8.5 3L12 9l3.5-6M9 17.5L7 21l5-2 5 2-2-3.5",
    people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3 3-5 6-5s6 2 6 5M17 11a2.5 2.5 0 1 0 0-5M17 15c2.5 0 4.5 1.5 4.5 4",
    bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
    layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
    flame: "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"
  };
  PT.ico = function (n) { return P[n] ? '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="display:inline-block;vertical-align:-0.18em"><path d="' + P[n] + '"/></svg>' : ""; };

  // the side menu's static buttons carry emoji in the page source; swap them for line icons as soon as the page is there
  const MENU = { "pt-drawer-build": "wrench", "pt-drawer-search": "search", "btn-drawer-plate-calc": "plate", "btn-drawer-quick-tabata": "timer", "pt-drawer-1rm": "calc" };
  const fillMenu = () => { document.querySelectorAll("#side-drawer .pt-dq").forEach(b => { const i = b.querySelector(".pt-dq-i"), n = MENU[b.id] || (b.dataset.nav === "empty" ? "plus" : ""); if (i && n && !i.querySelector("svg")) i.innerHTML = PT.ico(n); }); };
  fillMenu(); document.addEventListener("DOMContentLoaded", fillMenu);
  if (!PT.look || !PT.look.PRESETS || !PT.look.CATS) return;
  const L = PT.look;
  if (!L.CATS.some(c => c[0] === "studio")) L.CATS.push(["studio", "Studio"]);
  const T = (id, label, o) => { if (!L.PRESETS.some(p => p.id === id)) L.PRESETS.push({ id, label, cat: "studio", s: Object.assign({ font: "system", bgfx: "solid" }, o) }); };
  const D = (id, label, accent, bg, o) => T(id, label, Object.assign({ theme: "dark", accent, bg }, o));
  const Lt = (id, label, accent, bgL, o) => T(id, label, Object.assign({ theme: "light", accent, bgL }, o));

  D("studio-pulsetrack", "PulseTrack", "pewter", "amoled", { bgfx: "spotlight", font: "bigshoulders", round: "round", card: "filled", btn: "solid", nav: "labels" });
  D("studio-obsidian", "Obsidian glass", "platinum", "obsidian", { bgfx: "grain", font: "inter", round: "normal", card: "raised", btn: "soft", nav: "floating" });
  D("studio-ember", "Ember glow", "tangerine", "ember", { bgfx: "glow", font: "worksans", round: "normal", card: "filled", btn: "solid" });
  D("studio-deepsea", "Deep sea", "arctic", "deepsea", { bgfx: "waves", font: "outfit", round: "round", card: "glass", btn: "soft", nav: "floating" });
  D("studio-evergreen", "Evergreen", "mint", "evergreen", { bgfx: "fade", font: "humanist", round: "round", card: "raised", btn: "solid" });
  D("studio-noir", "Noir red", "scarlet", "amoled", { bgfx: "vignette", font: "bricolage", round: "sharp", card: "outlined", btn: "outline" });
  D("studio-aurora", "Aurora", "auroragreen", "nebula", { bgfx: "aurora", font: "outfit", round: "round", card: "glass", btn: "gradient", nav: "floating" });
  D("studio-copper", "Copper", "copper", "espresso", { bgfx: "spotlight", font: "instsans", round: "normal", card: "raised", btn: "solid" });
  D("studio-twilight", "Twilight", "iris", "twilight", { bgfx: "mesh", font: "poppins", round: "pill", card: "glass", btn: "gradient" });
  D("studio-rose", "Rose dusk", "rosegold", "plum", { bgfx: "dusk", font: "outfit", round: "round", card: "raised", btn: "soft" });
  D("studio-steel", "Steel", "steel", "slate", { bgfx: "grid", font: "jura", round: "sharp", card: "outlined", btn: "soft" });
  D("studio-citrus", "Citrus grain", "lemon", "graphite", { bgfx: "grain", font: "worksans", round: "normal", card: "filled", btn: "gradient" });
  Lt("studio-paper", "Paper and ink", "terracotta", "oat", { bgfx: "solid", font: "humanist", round: "normal", card: "raised", btn: "solid" });
  Lt("studio-sage", "Sage paper", "jade", "sagelight", { bgfx: "fade", font: "carlito", round: "round", card: "raised", btn: "soft" });
  Lt("studio-porcelain", "Porcelain", "cobalt", "porcelain", { bgfx: "solid", font: "inter", round: "normal", card: "raised", btn: "solid", nav: "floating" });
})();
