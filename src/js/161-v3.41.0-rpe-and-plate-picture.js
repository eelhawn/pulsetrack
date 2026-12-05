/* =====================================================================
 * PulseTrack 3.41.0:
 *   1. RPE (how hard a set felt, 6 to 10): off until you switch it on in Settings → Appearance → "Track effort (RPE)". When it is on, every set row
 *      gets a small effort box; the number is saved with the set and shows as "@8" in History.
 *   2. The plate calculator draws the bar with the plates on it, sized like real plates, above the list of plates.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined" || typeof PT === "undefined") return;
  const A = () => window.app, $ = id => document.getElementById(id), esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const proto = ApplicationUI.prototype;

  /* ---------------------------------------------------------------- 1. RPE */
  const on = () => !!(A() && A().settings && A().settings.rpe);
  const VALUES = ["", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"];
  const css = document.createElement("style");
  css.textContent = `.pt-rpe { appearance: none; -webkit-appearance: none; width: 2.9rem; flex: 0 0 auto; background: rgb(var(--z950)); border: 1px solid rgb(var(--z800)); border-radius: .4rem; color: rgb(var(--z200)); font-size: .7rem; padding: .35rem .1rem; text-align: center; }
    .pt-rpe:not([value=""]):not(:invalid) { }
    body.pt-gym #view-workout .pt-rpe { width: 3.6rem; height: 3.1rem; font-size: 1.1rem; }`;
  document.head.appendChild(css);
  function inject() {
    const root = $("view-workout"); if (!root) return;
    const a = A(); if (!a) return;
    root.querySelectorAll(".pt-rpe").forEach(e => { if (!on()) e.remove(); });
    if (!on()) return;
    root.querySelectorAll('.set-row input[data-field="reps"]').forEach(inp => {
      const box = inp.parentElement; if (!box || box.querySelector(".pt-rpe")) return;
      const key = inp.dataset.key, cur = (a.logs[key] && a.logs[key].rpe) || "";
      const sel = document.createElement("select");
      sel.className = "pt-rpe"; sel.dataset.key = key; sel.setAttribute("aria-label", "Effort, RPE 6 to 10");
      sel.innerHTML = VALUES.map(v => `<option value="${v}"${v === String(cur) ? " selected" : ""}>${v ? "@" + v : "RPE"}</option>`).join("");
      box.appendChild(sel);
    });
  }
  document.addEventListener("change", e => {
    const t = e.target; if (!t || !t.classList || !t.classList.contains("pt-rpe")) return;
    const a = A(), key = t.dataset.key; if (!a || !key) return;
    if (!a.logs[key]) a.logs[key] = { completed: false, weight: "", reps: "", tag: "R" };
    if (t.value) a.logs[key].rpe = t.value; else delete a.logs[key].rpe;
    try { WorkoutStorage.saveLogs(a.logs); } catch (x) { }
  });
  const oRender = proto.renderWorkoutView;
  if (oRender) proto.renderWorkoutView = function () { const r = oRender.apply(this, arguments); try { inject(); } catch (e) { } return r; };
  const oEts = proto.entryToSet;
  if (oEts) proto.entryToSet = function (ex, entry) { const s = oEts.apply(this, arguments); if (s && entry && entry.rpe) s.rpe = String(entry.rpe); return s; };
  const oText = proto.setText;
  if (oText) proto.setText = function (name, st) { const t = oText.apply(this, arguments); return st && st.rpe && typeof t === "string" ? t + " @" + st.rpe : t; };
  const setRpe = v => { const a = A(); a.settings.rpe = !!v; try { WorkoutStorage.saveSettings(a.settings); } catch (e) { } inject(); };
  PT.rpe = { set: setRpe, on };

  const oExtras = proto.renderSettingsExtras;
  proto.renderSettingsExtras = async function () {
    const r = oExtras ? await oExtras.apply(this, arguments) : undefined;
    try {
      const after = $("pt-pacc-row") || $("pt-calm-row") || $("pt-gym-row") || $("pt-textsize");
      if (after && !$("pt-rpe-row")) {
        const row = document.createElement("label");
        row.id = "pt-rpe-row"; row.className = "flex items-center justify-between gap-3 mt-3 cursor-pointer";
        row.innerHTML = '<span><span class="block text-xs font-bold text-zinc-100">Track effort (RPE)</span><span class="block text-[11px] text-zinc-400">Adds a small effort box (6 to 10) to every set. Off by default; the numbers show as @8 in History.</span></span><input type="checkbox" id="setting-toggle-rpe" class="w-5 h-5 accent-emerald-500">';
        after.insertAdjacentElement("afterend", row);
        row.querySelector("input").addEventListener("change", ev => setRpe(ev.target.checked));
      }
      const c = $("setting-toggle-rpe"); if (c) c.checked = on();
    } catch (e) { console.error("PulseTrack settings 3.41", e); }
    return r;
  };
  setTimeout(inject, 700);

  /* ---------------------------------------------------------------- 2. the plate picture */
  function draw() {
    const box = $("plate-badges-container"); if (!box) return;
    let pic = $("pt-plate-pic");
    if (!pic) { pic = document.createElement("div"); pic.id = "pt-plate-pic"; pic.setAttribute("aria-hidden", "true"); pic.style.cssText = "margin:.25rem 0 .1rem"; box.insertAdjacentElement("beforebegin", pic); }
    const badges = [...box.querySelectorAll("span, div")].filter(e => !e.children.length && /^\s*[\d.]+\s*(lbs?|kg)?\s*$/i.test(e.textContent));
    const plates = badges.map(b => ({ v: parseFloat(b.textContent), bg: getComputedStyle(b).backgroundColor, bd: getComputedStyle(b).borderTopColor })).filter(p => p.v > 0);
    if (!plates.length) { pic.innerHTML = ""; return; }
    const kg = /kg/i.test(($("plate-target-label") || {}).textContent || "");
    const big = kg ? 25 : 45, W = 300, H = 76, cy = H / 2, thick = Math.max(6, Math.min(14, Math.floor(190 / plates.length) - 2));
    let x = 70, out = "";
    plates.forEach(p => {
      const h = Math.round(22 + 50 * Math.min(1, p.v / big)), c = p.bg === "rgba(0, 0, 0, 0)" ? "rgb(var(--z700))" : p.bg;
      out += `<rect x="${x}" y="${cy - h / 2}" width="${thick}" height="${h}" rx="2" fill="${c}" stroke="${p.bd}" stroke-width="1"/>`;
      x += thick + 2;
    });
    pic.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" focusable="false"><rect x="4" y="${cy - 3}" width="${W - 8}" height="6" rx="3" fill="rgb(var(--z600))"/><rect x="58" y="${cy - 9}" width="10" height="18" rx="2" fill="rgb(var(--z500))"/>${out}</svg>`;
  }
  let mo = null;
  function watch() {
    const box = $("plate-badges-container"); if (!box || mo) return;
    mo = new MutationObserver(() => { try { draw(); } catch (e) { } });
    mo.observe(box, { childList: true, subtree: true, characterData: true }); draw();
  }
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#btn-header-plate-calc, #btn-drawer-plate-calc, #tile-plates")) setTimeout(() => { watch(); draw(); }, 50); }, true);
  setTimeout(watch, 800);
  PT.platePic = { draw };
})();
