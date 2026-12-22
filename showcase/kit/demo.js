// Shared by the demos in effects/ and professional/. Opened normally a demo plays once and then answers the visitor.
// Opened with ?rec it waits for window.startDemo(), so record.mjs can step it frame by frame.
const q = new URLSearchParams(location.search);
export const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const $ = (s, root = document) => root.querySelector(s);
export const $$ = (s, root = document) => [...root.querySelectorAll(s)];
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (t) => t * t * (3 - 2 * t);

export function start(fn) {
  const go = () => { fn(); window.demoStarted = true; };
  if (q.has("rec")) window.startDemo = go; else document.fonts.ready.then(go);
}

// Splits a heading into lines that can rise out of a mask. Screen readers still get the whole sentence.
export function lines(el) {
  const text = el.innerHTML.split(/<br\s*\/?>/i);
  el.setAttribute("aria-label", el.textContent.trim());
  el.innerHTML = text.map((t) => `<span class="ln" aria-hidden="true"><span>${t}</span></span>`).join("");
  return $$(".ln > span", el);
}

// A pointer for recordings only. Visitors use their own.
export function pointer(tl) {
  const p = document.createElement("div");
  p.setAttribute("aria-hidden", "true");
  p.style.cssText = "position:fixed;left:0;top:0;z-index:99;pointer-events:none;opacity:0;filter:drop-shadow(0 2px 3px rgba(0,0,0,.3))";
  p.innerHTML = '<svg width="26" height="30" viewBox="0 0 26 30"><path d="M4 2l17 15.5h-9.5L6.500 26z" fill="#15181c" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  document.body.appendChild(p);
  const show = q.has("rec") || q.has("auto");
  gsap.set(p, { x: innerWidth * 0.62, y: innerHeight * 0.8 });
  return {
    to(target, at, press = true, dur = 0.7) {
      if (!show) return;
      const el = typeof target === "string" ? $(target) : target;
      tl.to(p, { opacity: 1, duration: 0.2 }, at - dur)
        .to(p, { x: () => el.getBoundingClientRect().left + el.offsetWidth * 0.55 - 4, y: () => el.getBoundingClientRect().top + el.offsetHeight * 0.6, duration: dur, ease: "power3.inOut" }, at - dur);
      if (press) tl.to(p, { scale: 0.84, duration: 0.08, yoyo: true, repeat: 1 }, at);
    },
    hide(at) { if (show) tl.to(p, { opacity: 0, duration: 0.25 }, at); },
  };
}
export const recording = q.has("rec") || q.has("auto");
