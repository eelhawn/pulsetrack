/* =====================================================================
 * PulseTrack 3.39.0: Reduce clutter.
 *   Settings → Appearance has a switch (on by default since 3.45.0; each exercise has a ⋯ button to show its tools). When it is on, the workout screen hides the rarely used buttons on each exercise:
 *   Bar path, Clips, Warm-up and Taken?. Nothing is deleted; switch it off and they come back.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof ApplicationUI === "undefined") return;
  const A = () => window.app, $ = id => document.getElementById(id);
  const on = () => !!(A() && A().settings && A().settings.calm !== false);   // on unless you switched it off (3.45.0)
  const css = document.createElement("style");
  css.textContent = `body.pt-calm #view-workout .pt-xcard:not(.pt-more-open) .pt-bar-btn, body.pt-calm #view-workout .pt-xcard:not(.pt-more-open) .pt-fc-btn, body.pt-calm #view-workout .pt-xcard:not(.pt-more-open) .btn-warmup, body.pt-calm #view-workout .pt-xcard:not(.pt-more-open) .pt-taken:not(.pt-taken-back) { display: none !important; }`;
  document.head.appendChild(css);
  const apply = () => document.body.classList.toggle("pt-calm", on());
  const set = v => { const a = A(); a.settings.calm = !!v; try { WorkoutStorage.saveSettings(a.settings); } catch (e) { } apply(); };
  const proto = ApplicationUI.prototype, oExtras = proto.renderSettingsExtras;
  proto.renderSettingsExtras = async function () {
    const r = oExtras ? await oExtras.apply(this, arguments) : undefined;
    try {
      const after = $("pt-gym-row") || $("pt-textsize");
      if (after && !$("pt-calm-row")) {
        const row = document.createElement("label");
        row.id = "pt-calm-row"; row.className = "flex items-center justify-between gap-3 mt-3 cursor-pointer";
        row.innerHTML = '<span><span class="block text-xs font-bold text-zinc-100">Reduce clutter</span><span class="block text-[11px] text-zinc-400">Hides Bar path, Clips, Warm-up and Taken? on the workout screen. They come back when you switch this off.</span></span><input type="checkbox" id="setting-toggle-calm" class="w-5 h-5 accent-emerald-500">';
        after.insertAdjacentElement("afterend", row);
        row.querySelector("input").addEventListener("change", ev => set(ev.target.checked));
      }
      const c = $("setting-toggle-calm"); if (c) c.checked = on();
    } catch (e) { console.error("PulseTrack settings 3.39", e); }
    return r;
  };
  PT.calm = { set, on };
  setTimeout(apply, 500); setTimeout(apply, 2000);
})();
