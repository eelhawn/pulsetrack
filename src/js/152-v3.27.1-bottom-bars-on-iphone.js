/* =====================================================================
 * PulseTrack 3.27.1: the bottom bars stay at the bottom on an iPhone (iOS 26).
 *  The owner, with a screenshot from a friend's iPhone: "the entire bar moves up when my friend moves down the exercises". The tab bar
 *  and the Finish workout bar sat in the middle of the screen, about a keyboard's height up.
 *  Cause: an iOS 26 WebKit bug (bugs.webkit.org 297779, developer.apple.com/forums/thread/800125). After the keyboard has been open
 *  (typing a weight), the part of the page you see and the box the phone pins fixed bars to stop lining up: window.visualViewport keeps
 *  an offsetTop, or window.innerHeight stays short, after the keyboard is gone. Bars fixed to the bottom (bottom: 0) are then drawn that
 *  far up and slide around as you scroll. Apple has not fixed it for everyone; closing the app fixes it until the next time.
 *  Fix: measure the gap between the bottom of what you see and the bottom the phone pins bars to
 *    shift = visualViewport.offsetTop + visualViewport.height - innerHeight
 *  and move the bottom bars down (or up) by exactly that (CSS translate, so their own transforms are untouched): #finish-bar,
 *  #pt-tabbar, #floating-rest-timer, #pt-hype-chip. Normally the gap is 0 and nothing moves.
 *   - iPhone and iPad only (html.pt-ios, module 139); other phones and computers never move.
 *   - Not while you type (body.pt-kb, module 042): the bars are hidden then anyway (modules 042, 139, 141).
 *   - Not when pinch-zoomed, for 1 px or less, or for more than 60% of the screen (not a real gap).
 *   - A new gap has to last 150 ms before the bars move (so the toolbar sliding in Safari doesn't make them jump); after that they
 *     follow at once while you scroll, and go back at once when the gap is gone.
 *  Checked on: the visible area resizing or scrolling, the page scrolling, leaving a box (keyboard closing), coming back to the app.
 * ===================================================================== */
(function () {
  "use strict";
  if (typeof PT === "undefined") return;
  const root = document.documentElement;
  const BARS = "#finish-bar, #pt-tabbar, #floating-rest-timer, #pt-hype-chip";
  const css = document.createElement("style"); css.id = "pt-v3271-css";
  // the rest timer slides in and out (transition-all): keep that, but let it follow the shift at once like the bars
  // 3.32.1: Guided mode (045) covers the whole screen; with a gap it is laid over the part you can see (top and height of the visible area)
  css.textContent = `html.pt-vv-drift :is(${BARS}) { translate: 0 var(--pt-vv-shift, 0px); }
    html.pt-vv-drift #pt-guided { top: var(--pt-vv-top, 0px); bottom: auto; height: var(--pt-vv-h, 100%); }
    html.pt-ios #floating-rest-timer { transition-property: transform, opacity, bottom; }`;
  document.head.appendChild(css);

  const typing = () => !!document.body && document.body.classList.contains("pt-kb");
  // how far (px) the bottom of what you see is below the bottom the phone pins fixed bars to; 0 when there is nothing to fix
  function drift(vv, innerH, editing) {
    if (!vv || editing || !(innerH > 0)) return 0;
    if (Math.abs((vv.scale || 1) - 1) > 0.01) return 0;   // pinch-zoomed: leave it to the phone
    const d = Math.round((vv.offsetTop || 0) + (vv.height || 0) - innerH);
    // 3.41.1: judge "too big to be real" against the whole screen (the larger of the two heights). When innerHeight itself stays short by a
    // keyboard's height (a friend's iPhone: 852 tall, innerHeight 524, gap 328) the old limit of 60% of innerHeight (314) threw the real gap away.
    if (Math.abs(d) <= 1 || Math.abs(d) > Math.max(innerH, vv.height || 0) * 0.6) return 0;
    return d;
  }
  let applied = 0, pend = 0, raf = 0;
  function area() {     // where the visible area is, for Guided mode
    const vv = window.visualViewport; if (!vv) return;
    root.style.setProperty("--pt-vv-top", Math.round(vv.offsetTop || 0) + "px"); root.style.setProperty("--pt-vv-h", Math.round(vv.height || window.innerHeight) + "px");
  }
  function set(d) {
    applied = d;
    if (d) { root.style.setProperty("--pt-vv-shift", d + "px"); area(); root.classList.add("pt-vv-drift"); }
    else { root.classList.remove("pt-vv-drift"); ["--pt-vv-shift", "--pt-vv-top", "--pt-vv-h"].forEach(k => root.style.removeProperty(k)); }
  }
  const now = () => (api.on() ? drift(window.visualViewport, window.innerHeight, typing()) : 0);
  function check() {
    raf = 0;
    const d = now();
    if (d === applied) { clearTimeout(pend); pend = 0; if (d) area(); return; }
    if (!d || applied) { clearTimeout(pend); pend = 0; set(d); return; }   // the gap closed, or the bars already follow it: at once
    if (!pend) pend = setTimeout(() => { pend = 0; set(now()); }, 150);      // a new gap must last 150 ms
  }
  const soon = () => { if (!raf) raf = requestAnimationFrame(check); };
  const api = {
    force: false,   // tests: act as if on an iPhone
    on: () => api.force || root.classList.contains("pt-ios"),
    drift, check, soon,
    get shift() { return applied; }
  };
  PT.vvPin = api;

  const vv = window.visualViewport;
  if (vv) { vv.addEventListener("resize", soon); vv.addEventListener("scroll", soon); }
  window.addEventListener("scroll", soon, { passive: true });
  window.addEventListener("resize", soon);
  window.addEventListener("pageshow", soon);
  window.addEventListener("orientationchange", () => setTimeout(soon, 300));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) soon(); });
  document.addEventListener("focusin", soon);
  document.addEventListener("focusout", () => { setTimeout(soon, 120); setTimeout(soon, 450); });   // after module 042 clears pt-kb (60 ms)
  soon();
})();
