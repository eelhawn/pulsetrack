/* =====================================================================
 * PulseTrack 3.40.0:
 *   1. Peek at a theme: hold a theme in the gallery and the sheet fades away so you see the real screen in that look. Let go and your own look comes
 *      back (a plain tap still uses the theme, as before).
 *   2. A colour for one program: Settings → Appearance → "Colour for this program". The app uses that accent while that program is current.
 *      "Same as theme" turns it off. Nothing else about the look changes.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined" || !PT.look) return;
  const L = PT.look, A = () => window.app, $ = id => document.getElementById(id);

  /* ---------------------------------------------------------------- 1. peek */
  const css = document.createElement("style");
  css.textContent = "#pt-gal .pt-gal-it { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }";
  document.head.appendChild(css);
  let timer = null, held = null, mute = 0;
  const HOLD = 380;
  const cancelTimer = () => { if (timer) { clearTimeout(timer); timer = null; } };
  function startPeek(look) {
    const a = A(), p = L.byId(look); if (!a || !p) return;
    held = { snap: L.lookOf(a.settings), preset: a.settings.preset };
    a.applyLook(p.s, p.id);
    const g = $("pt-gal"); if (g) { g.style.opacity = "0"; g.style.pointerEvents = "none"; }
  }
  function endPeek() {
    cancelTimer();
    if (!held) return;
    const a = A(), h = held; held = null; mute = Date.now() + 500;
    try { a.applyLook(h.snap, h.preset); } catch (e) { }
    const g = $("pt-gal"); if (g) { g.style.opacity = ""; g.style.pointerEvents = ""; }
  }
  document.addEventListener("pointerdown", e => {
    const it = e.target.closest && e.target.closest("#pt-gal .pt-gal-it"); if (!it || !it.dataset.look) return;
    cancelTimer(); timer = setTimeout(() => { timer = null; startPeek(it.dataset.look); }, HOLD);
  }, true);
  ["pointerup", "pointercancel", "dragstart"].forEach(t => document.addEventListener(t, endPeek, true));
  document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest("#pt-gal .pt-gal-it")) e.preventDefault(); }, true);
  document.addEventListener("click", e => {          // the tap that ends a hold is not a choice
    if (Date.now() < mute && e.target.closest && e.target.closest("#pt-gal .pt-gal-it")) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  PT.peek = { start: startPeek, end: endPeek, get active() { return !!held; } };

  /* ---------------------------------------------------------------- 2. a colour for one program */
  const CHOICES = ["emerald", "sapphire", "crimson", "amber", "amethyst", "teal", "coral", "lime", "fuchsia", "sky", "orange", "gold", "rosegold", "mint", "indigo", "scarlet"];
  const proto = ApplicationUI.prototype, oApply = proto.applyTheme;
  const progId = a => (a.activeProgram && a.activeProgram.id) || "";
  const accentOf = a => { const m = a.settings && a.settings.progAccent, id = progId(a); return m && id && m[id] && L.ACCENTS.some(x => x.id === m[id]) ? m[id] : ""; };
  proto.applyTheme = function () {
    const o = accentOf(this);
    if (!o) return oApply.apply(this, arguments);
    const real = this.settings; this.settings = Object.assign({}, real, { accent: o });
    try { return oApply.apply(this, arguments); } finally { this.settings = real; }
  };
  const oSel = proto.selectProgram;
  if (oSel) proto.selectProgram = function () {
    const r = oSel.apply(this, arguments);
    try { this.applyTheme(); } catch (e) { }
    if (r && r.then) r.then(() => { try { this.applyTheme(); } catch (e) { } }, () => { });
    return r;
  };
  PT.progAccent = {
    get: () => accentOf(A()),
    set(id) {
      const a = A(); if (!a) return; const k = progId(a); if (!k) return;
      a.settings.progAccent = Object.assign({}, a.settings.progAccent);
      if (id) a.settings.progAccent[k] = id; else delete a.settings.progAccent[k];
      try { WorkoutStorage.saveSettings(a.settings); } catch (e) { }
      a.applyTheme();
    }
  };
  const oExtras = proto.renderSettingsExtras;
  proto.renderSettingsExtras = async function () {
    const r = oExtras ? await oExtras.apply(this, arguments) : undefined;
    try {
      const after = $("pt-calm-row") || $("pt-gym-row") || $("pt-textsize");
      const a = this, title = a.activeProgram && a.activeProgram.title;
      if (after && title && !$("pt-pacc-row")) {
        const cur = accentOf(a);
        const opts = ['<option value="">Same as theme</option>'].concat(CHOICES.map(id => { const x = L.ACCENTS.find(y => y.id === id); return x ? `<option value="${id}"${id === cur ? " selected" : ""}>${x.label || id}</option>` : ""; })).join("");
        const row = document.createElement("label");
        row.id = "pt-pacc-row"; row.className = "flex items-center justify-between gap-3 mt-3";
        row.innerHTML = `<span><span class="block text-xs font-bold text-zinc-100">Colour for this program</span><span class="block text-[11px] text-zinc-400">Uses this accent while ${String(title).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])} is your current program.</span></span><select id="pt-pacc" class="bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-100 px-2 py-2">${opts}</select>`;
        after.insertAdjacentElement("afterend", row);
        row.querySelector("select").addEventListener("change", ev => PT.progAccent.set(ev.target.value));
      }
    } catch (e) { console.error("PulseTrack settings 3.40", e); }
    return r;
  };
  setTimeout(() => { try { if (A() && accentOf(A())) A().applyTheme(); } catch (e) { } }, 600);
})();
