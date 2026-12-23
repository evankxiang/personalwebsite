// Helpers for the tree in the margins: page measurements, SVG, and clean-up when the page changes.

/** The header crane at rest, in its own 64x48 box. */
export const BIRD = {
  body: "M2 16 12 10 24 27 34 22 43 30 62 25 34 39 26 45 27 37 19 32 11 14Z",
  farWing: "M24 27 18 4 34 22Z",
  nearWing: "M34 22 61 7 43 30 27 37ZM27 37 61 7",
  creases: "M12 10 11 14M19 32 24 27 27 37 34 39 43 30 27 37",
};

export function makeEnv() {
  const root = document.documentElement;
  const cleanups = [];
  return {
    BIRD,
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    /** Text column edges in page px, plus page and viewport size. Margins are 0 on phones. */
    box() {
      const c = document.querySelector(".site-container");
      const r = c.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(document.querySelector(".page-content")).paddingLeft);
      return {
        left: r.left + pad, right: r.right - pad,
        top: r.top + scrollY, bottom: r.bottom + scrollY,
        /** Bottom of the last thing written on the page. Below it the column is empty too. */
        contentBottom: (document.querySelector(".page-content").lastElementChild ?? c).getBoundingClientRect().bottom + scrollY,
        width: root.clientWidth, height: Math.max(document.body.scrollHeight, innerHeight), view: innerHeight,
      };
    },
    /** Add blank space under the last section for the drawing to end in. */
    footer(px) {
      document.body.style.paddingBottom = `${px}px`;
      cleanups.push(() => { document.body.style.paddingBottom = ""; });
    },
    /** An empty layer over the page for clickable spots; only its buttons catch the pointer. */
    layer(className) {
      const el = document.createElement("div");
      el.className = className;
      document.body.append(el);
      cleanups.push(() => el.remove());
      return el;
    },
    /** Seeded random, so a drawing is the same on every visit. */
    rng(seed = 1) {
      let a = seed >>> 0;
      return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    on(target, type, fn, opts) {
      target.addEventListener(type, fn, opts);
      cleanups.push(() => target.removeEventListener(type, fn, opts));
    },
    /** Debounced: page or window changed size (fonts, navigation, resize). */
    onResize(fn) {
      let t;
      const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(fn, 120); });
      ro.observe(document.body);
      cleanups.push(() => { clearTimeout(t); ro.disconnect(); });
    },
    svg(tag, attrs = {}, parent) {
      const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      parent?.append(el);
      return el;
    },
    destroy() { cleanups.splice(0).forEach((f) => f()); },
  };
}
