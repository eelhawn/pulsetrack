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
    bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
    layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
    flame: "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"
  };
  PT.ico = function (n) { return P[n] ? '<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" style="display:inline-block;vertical-align:-0.18em"><path d="' + P[n] + '"/></svg>' : ""; };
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
