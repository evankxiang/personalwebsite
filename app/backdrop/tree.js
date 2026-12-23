// Back to LUCA: a small tree of life. Living things stand at the top of the page, their branches
// merge as you scroll down through time, and both sides meet under the text at the last universal
// common ancestor. One line, from "you" to LUCA, is inked in as you read.
//
// Depth is time on a stretched scale, y = (t / 4.2) ^ 0.7 with t in billions of years. Dates are
// approximate: LUCA 4.2 (Moody 2024), plants 1.6, fungi 1.3, birds and mammals 0.32. The unlabelled
// joins (flowering plants with ginkgo, and those among the bacteria) are rough.
const LUCA = 4.2, POWER = 0.7;

// [when they join, left branch, right branch]
const LEFT = [1.6, [0.35, "flytrap", "ginkgo"], [1.3, "agaric", [0.32, "crane", "you"]]];
const RIGHT = [3.4, [1.7, "lacto", "strep"], "microcystis"];
const WHOLE = [LUCA, LEFT, RIGHT];
const DROP = ["strep", "microcystis", "ginkgo", "agaric", "flytrap"]; // who steps out first when there is less room
// Who a line meets where it joins another, told from its own side.
const CALLS = { flytrap: "flytraps join", ginkgo: "ginkgos join", agaric: "mushrooms join", crane: "cranes join", you: "you join", lacto: "sourdough joins", strep: "strep joins", microcystis: "algae join" };
const PLANTS = ["flytrap", "ginkgo"], names = (n) => (n.kids ? n.kids.flatMap(names) : [n.name]);
const meets = (who, others) => (others.length > 1 && others.includes("you") ? "animals join" : PLANTS.includes(others[0]) && !PLANTS.includes(who) ? "plants join" : CALLS[others[0]]);
let chosen = null; // the creature last clicked, remembered while moving between pages

const ring = (x, y, r) => `M${x - r} ${y}a${r} ${r * 1.05} 0 1 0 ${2 * r} 0a${r} ${r * 0.96} 0 1 0 ${-2 * r} 0`;
const rod = (x, y, l, w, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), h = l / 2 - w, p = (u, v) => `${x + u * c - v * s} ${y + u * s + v * c}`;
  return `M${p(-h, -w)}L${p(h, -w)}A${w} ${w} 0 0 1 ${p(h, w)}L${p(-h, w)}A${w} ${w} 0 0 1 ${p(-h, -w)}Z`;
};

// A row of little lashes along the curve from a to b (control point c), leaning at `deg`.
const teeth = (a, c, b, count, len, deg) => Array.from({ length: count }, (_, i) => {
  const u = (i + 0.3) / count, at = (k) => (1 - u) ** 2 * a[k] + 2 * u * (1 - u) * c[k] + u * u * b[k], t = ((deg + 9 * Math.sin(i * 2.3)) * Math.PI) / 180, l = len * (1 - 0.45 * u);
  return `M${at(0).toFixed(1)} ${at(1).toFixed(1)}l${(l * Math.cos(t)).toFixed(1)} ${(l * Math.sin(t)).toFixed(1)}`;
}).join("");

// Each creature stands on the end of its branch at 0,0. [name, height, tinted shapes, plain lines]
const LIFE = {
  you: [["you"], 41, ring(0, -34, 5.4), "M0-28.500 .7-14M.7-14-5.500-1M.7-14 6.500-.5M.2-24-7.500-16M.2-24 9-32"],
  crane: [["crane"], 37, "", ""],
  flytrap: [["venus", "flytrap"], 56,
    "M0-23C-13-21-24-28-25-41C-19-38-15-36-11-33C-6-30-2-28 0-23ZM0-23C2-30 5-36 10-41C15-46 19-48 24-50C27-38 17-23 0-23Z" +
    "M14-9C18-7 23-9 25-14C21-16 16-14 14-9Z",
    "M0 0C-2-7 2-15 0-23M-.5-4C4-5 9-6 14-9" + teeth([-25, -41], [-15, -36], [-3, -29], 7, 7.5, -62) + teeth([24, -50], [10, -43], [1, -28], 7, 7.5, -118) + teeth([24.5, -13.5], [22, -16.5], [17, -13.5], 4, 3.5, -100)],
  ginkgo: [["ginkgo"], 48,
    "M0-17C-7-21-19-23-25-33C-23-42-12-48-3-46C-3-41-1-37 0-33C1-37 3-42 4-47C13-48 23-42 25-32C19-23 7-21 0-17Z",
    "M0 0C1.500-6-1-11 0-17M-6-23.500-17-33M-4-26-10-40M6-23.500 17-32M4-26 11-40"],
  agaric: [["fly", "agaric"], 45,
    "M-20-25C-19-41-8-45 1-45C11-45 20-39 21-25C10-20.500-9-20.500-20-25Z",
    "M-4-22C-3-14-4-8-6-2M4.500-22C4-14 4.500-8 6-2M-6-2C-3 1 3 1 6-2M-6.500-14C-3-11.500 3-11.500 7-14L4.300-18M-6.500-14-3.700-18" +
    ring(-9, -31, 2.3) + ring(1, -38, 2.7) + ring(11, -32, 2.2) + ring(2, -28, 1.7)],
  lacto: [["sourdough", "lactobacillus"], 36, rod(-13, -3, 20, 4.2, -14) + rod(5, -10, 19, 4.2, -30) + rod(18, -23, 16, 4.1, -56), ""],
  strep: [["cas9", "streptococcus"], 36,
    [[-20, -20], [-13, -14.5], [-5, -10], [4, -8.5], [12.5, -11], [18.500, -17.5], [18, -26], [10.5, -30.5]].map(([x, y]) => ring(x, y + 4, 4.3)).join(""), ""],
  microcystis: [["algal bloom", "microcystis"], 40,
    [[-1, -8], [-10, -13], [8, -12], [-2, -18], [-13, -23], [15, -21], [6, -22], [-5, -28], [11, -31], [1, -34]].map(([x, y]) => ring(x, y, 3.7)).join(""),
    "M-3-1C-14-2-21-13-19-25C-17-36-5-42 6-40C18-38 24-27 21-16C19-6 9 0-3-1Z"],
};

const spiral = (turns, r0, r1) => Array.from({ length: 70 }, (_, i) => { const a = (i / 69) * turns * 2 * Math.PI + 1.6, q = r0 + ((r1 - r0) * i) / 69; return `${i ? "L" : "M"}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a) - 19).toFixed(1)}`; }).join("");
const tuft = (x, y) => [-1.1, -0.55, 0, 0.55, 1.1].map((a) => `M${x} ${y}q${(5 * Math.sin(a)).toFixed(1)} ${(-6 * Math.cos(a)).toFixed(1)} ${(8 * Math.sin(a)).toFixed(1)} ${(-5.5 * Math.cos(a) + 1.5 * Math.abs(a)).toFixed(1)}`).join("");
const mound = (x, w, h) => [1, 0.72, 0.44].map((q) => `M${x - w * q} 0C${x - w * q * 1.1} ${-h * q * 1.3} ${x + w * q * 1.1} ${-h * q * 1.35} ${x + w * q} 0`).join("");

// Met on the way down, each at about the time it lived. [label, half width, height, shapes, lines]
const FOSSILS = {
  trilobite: ["trilobite", 17, 42, "M-16-27C-17-44 17-44 16-27C8-23.500-8-23.500-16-27ZM-13-25C-14-13-8-3 0-1C8-3 14-13 13-25C6-22.500-6-22.500-13-25Z",
    "M-4.500-25C-4-14-2-6 0-2M4.500-25C4-14 2-6 0-2M-13-20-4.500-18.500M13-20 4.500-18.500M-12-15-4-13.500M12-15 4-13.500M-9.500-10-3-9M9.500-10 3-9M-16-27C-18-22-18-18-16.500-13M16-27C18-22 18-18 16.500-13M-10-32q2-3 4.500-1.500M10-32q-2-3-4.500-1.500"],
  seaweed: ["red|seaweed", 17, 42, "M0 0C-4-12-13-18-14-33C-8-28-3-16 0 0ZM0 0C-3-16-4-28 0-42C5-28 4-14 0 0ZM0 0C2-14 8-24 15-30C15-18 8-8 0 0Z", "M-3-9-9.500-23M0-8V-32M3-8 10-22"],
  grypania: ["grypania", 18, 40, "", spiral(2.6, 3, 18) + spiral(2.45, 5.6, 15)],
  scaletree: ["scale|tree", 14, 56, "M-4 0C-2.500-10-2.500-24-2.500-36H2.500C2.500-24 2.500-10 4 0Z",
    "M-3.300-4 3-10M3.300-4-3-10M-2.800-12 2.700-18M2.800-12-2.700-18M-2.500-20 2.500-26M2.500-20-2.500-26M-2.500-28 2.500-34M2.500-28-2.500-34M0-36C-1-41-7-41-9-46M0-36C1-41 7-41 9-46M0-36V-49" + tuft(-9, -46) + tuft(9, -46) + tuft(0, -49)],
  rex: ["t. rex", 25, 36, "M-26-18C-17-17-12-22-5-23C1-24 4-28 7-32C10-36 20-36 22-31.500L21.500-28.500 13-27C13-24 11-20 8-17C5-13 1-12-4-12C-9-12-12-15-16-16C-20-17-23-17-26-18Z",
    "M4-14C6-10 5-8 2-6L3.500-.5H7.500M-3-12C-2-8-4-7-6-5.500L-5-.5H-1M9.500-19 13.500-17.500 12.500-15M15-27.500 20.500-30.500M13.500-32.500h.6"],
  chloroplast: ["chloroplasts", 19, 24, "M-19-12C-19-23 19-23 19-12S-19-1-19-12Z",
    [-11, -3.7, 3.7, 11].map((x) => [-15.5, -12, -8.5].map((v) => `M${x - 2.4} ${v}h4.8`).join("")).join("") + "M-8.600-12h2.500M-1.300-15.500h2.600M6.100-8.500h2.500"],
  phage: ["a virus:|not on|the tree", 16, 50, "M0-50 10-44.500V-33L0-27.500-10-33V-44.500Z", "M-10-44.500 0-38 10-44.500M0-38V-27.500M-2.600-27V-11M2.600-27V-11M-2.600-23H2.600M-2.600-19H2.600M-2.600-15H2.600M-6-10.500H6M-5-10.500-11-19-16 0M5-10.500 11-19 16 0M-2.500-10-5.500-15-7.500-1M2.500-10 5.500-15 7.500-1"],
  oxygen: ["first|oxygen", 13, 52, ring(-4, -4, 2.2) + ring(5, -13, 3.6) + ring(-6, -22, 2.7) + ring(3, -32, 4.6) + ring(-7, -42, 3.2) + ring(6, -48, 2), ""],
  stromatolite: ["stromatolites", 38, 26, "", mound(-22, 15, 19) + mound(6, 18, 25) + mound(30, 10, 13) + "M-42 0Q0 2.500 44 0"],
  vent: ["hydrothermal|vent", 24, 60, "M-14 0C-12-9-12-16-9-24L-3-24C-3-15 0-8 1 0ZM3 0C5-6 5-10 6-15L11-15.500C12-9 14-5 15 0Z", "M-6-28C-11-34-1-39-6-46S-2-56-6-61M8.500-19C5-24 12-28 9-34S12-41 10-45M-22 0Q0 2 24 0"],
};

export default function mount(host, env) {
  const { svg } = env, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (s) => s * s * (3 - 2 * s);
  let ink, notes = [], depth = 0, raf = 0, touched = false, footer = 0, last = {};
  // depth: how far down the line is inked. at: where its bead is. They part once a clicked creature is traced in full.
  let at = 0, full = false, hover = null, before = 0, figures = {};
  const hits = env.layer("backdrop-hits");

  function draw() {
    host.replaceChildren();
    hits.replaceChildren();
    notes = []; figures = {};
    const b = (last = env.box()), mid = b.width / 2;
    // Two layouts, both sized by the page. With wide margins and some length to run down, the tree grows beside
    // the text, and a longer page meets more life on the way. Otherwise the whole tree stands under the text,
    // and widens, deepens and gains species with the screen and the page. (Only ever measure the text itself:
    // the page's full height includes the space this drawing adds.)
    const under = b.left < 170 || b.contentBottom < 420, long = clamp((b.contentBottom - 200) / 1150);
    const wide = Math.min(b.width - 104, 560 + 200 * long), deep = Math.max(235, Math.min(300 + 190 * long, wide * 1.2, b.view - 210));
    const count = Math.max(Math.min(5, Math.floor(wide / 62) + 1), Math.min(8, Math.floor(wide / 92) + 1));
    const k = under ? clamp(Math.min(wide / (count - 1) / 72, deep / 300), 1, 1.25) : clamp(b.left / 370, 1, 1.3);
    const top = (under ? b.contentBottom + 118 : 124) + 56 * (k - 1);
    const root = under ? top + deep : Math.max(b.contentBottom + 330, b.view - 130);
    const below = b.contentBottom;
    const need = Math.max(0, Math.round(root + (under ? 84 : 104) - b.bottom));
    if (need !== footer) env.footer((footer = need));

    const art = svg("svg", { width: b.width, height: root + 120, style: "position:absolute;left:0;top:0;fill:none;stroke-linecap:round;stroke-linejoin:round" }, host);
    const wood = svg("g", { stroke: "var(--muted)", opacity: 0.62 }, art);
    const twigs = svg("g", { stroke: "var(--muted)", opacity: 0.5, "stroke-width": 1.05 }, art);
    const y = (t) => top + (root - top) * (t / LUCA) ** POWER, years = (py) => LUCA * clamp((py - top) / (root - top)) ** (1 / POWER);

    const write = (lines, x, py, anchor = "middle", parent = art) => {
      const el = svg("text", { x, y: py, "text-anchor": anchor, fill: "var(--muted)", stroke: "var(--bg)", "stroke-width": 6, "paint-order": "stroke", style: "font:10.5px var(--mono)" }, parent);
      lines.forEach((l, i) => { svg("tspan", { x, dy: i ? 13 : 0 }, el).textContent = l; });
      return el;
    };

    // Straight down beside the text, with a slow drift, then a sweep to the middle once the text has ended.
    let lead = 0; // how far above the end of the text the sweep may already begin
    const bend = (x, py) => {
      if (under) return x + 2 * Math.sin(py / 37 + x / 50);
      const u = clamp((py - below + lead) / (root - below + lead)), pull = ease(u);
      x += (1 - pull) * 9 * Math.sin(py / 150 + x / 90);
      return x + (mid - x) * pull;
    };

    function side(data, lo, hi, keep) {
      const all = data.flat(9).filter((k) => typeof k === "string");
      const gone = DROP.filter((k) => all.includes(k)).slice(0, Math.max(0, all.length - keep)), tips = [];
      const grow = (n, up) => {
        if (typeof n === "string") { if (gone.includes(n)) return null; const k = { up, name: n, t: 0, n: 1 }; tips.push(k); return k; }
        const me = { up, t: n[0] };
        me.kids = n.slice(1).map((k) => grow(k, me)).filter(Boolean);
        if (me.kids.length < 2) { const only = me.kids[0]; if (only) only.up = up; return only ?? null; }
        me.n = me.kids.reduce((s, k) => s + k.n, 0);
        return me;
      };
      const base = { t: LUCA, x: mid, y: root, up: null }, tree = grow(data, base);
      tips.forEach((k, i) => { k.x = tips.length > 1 ? lo + ((hi - lo) * i) / (tips.length - 1) : (lo + hi) / 2; k.y = top + (i % 2 ? 0 : under ? 12 : 20); k.gap = tips.length > 1 ? (hi - lo) / (tips.length - 1) : 90; });
      const lean = root - top < 900 ? 2.5 : 1; // a join leans towards its busier side
      const settle = (n) => {
        if (n.kids) { n.kids.forEach(settle); n.x = n.kids.reduce((s, k) => s + k.x * k.n ** lean, 0) / n.kids.reduce((s, k) => s + k.n ** lean, 0); n.y = y(n.t); }
      };
      settle(tree);
      /** Where the line from n down to its join p is at height py: straight down, then a sweep across. */
      const path = (n, p, py) => { const dx = p.x - n.x, d = Math.min(p.y - n.y, Math.abs(dx) * 2.4 + 70); return n.x + dx * ease(clamp((py - p.y + d) / d)); };
      const steepen = (n) => n.kids?.forEach((k) => {
        if (k.kids) {
          const most = (n.y - k.y) * (under ? 1.25 : 1.5);
          k.x = clamp(k.x, n.x - most, n.x + most);
          // and shift towards the join until its line keeps to its own side of its neighbours' all the way down.
          for (const s of n.kids) if (s !== k) {
            const dir = Math.sign(s.x - k.x) || 1, apart = () => Array.from({ length: 12 }, (_, i) => i / 12).every((u) => { const py = k.y + (n.y - k.y) * u; return py < s.y || (path(s, n, py) - path(k, n, py)) * dir > 14 * (1 - u); });
            for (let i = 0; i < 60 && !apart(); i++) k.x += (n.x - k.x) * 0.06 - dir * 2;
          }
        }
        steepen(k);
      });
      steepen(tree.t === LUCA ? Object.assign(tree, { x: mid }) : tree);
      if (tree.t === LUCA) { tree.x = mid; tree.up = null; } else if (!under) base.x = tree.x;

      // The clear space beside the lines that pass the end of the text decides how early they can turn in.
      const passing = (n) => [...(n.kids ?? []).flatMap(passing), ...(n.up && n.y < below && n.up.y > below ? [n.x, n.up === base ? n.x : n.up.x] : [])];
      const room = Math.min(...passing(tree).map((x) => (x < mid ? b.left - 24 - x : x - b.right - 24)));
      lead = clamp(room - 14, 0, 100) * 1.2;

      const lines = [];
      const branch = (n) => {
        n.kids?.forEach(branch);
        if (!n.up) return;
        const p = n.up, steps = Math.max(8, Math.ceil((p.y - n.y) / 9));
        n.pts = Array.from({ length: steps + 1 }, (_, i) => {
          const u = i / steps, py = n.y + (p.y - n.y) * u, sway = (under ? 1 : 3) * Math.sin(Math.PI * u) * Math.sin(py / 43 + n.x);
          return [bend(path(n, p, py), py) + sway, py];
        });
        lines.push(n);
        svg("path", { d: trace(n.pts), "stroke-width": (1.25 + 0.45 * (n.n - 1)).toFixed(2) }, wood);
      };
      branch(tree);
      tips.forEach(creature);
      return { tips, lines };
    }
    const trace = (pts) => `M${pts[0].map((v) => v.toFixed(1))}` + pts.slice(1, -1).map((p, i) => `Q${p.map((v) => v.toFixed(1))} ${((p[0] + pts[i + 2][0]) / 2).toFixed(1)} ${((p[1] + pts[i + 2][1]) / 2).toFixed(1)}`).join("") + `L${pts.at(-1).map((v) => v.toFixed(1))}`;

    function creature({ name, gap, pts: [[x, py]] }) {
      const [label, tall, shape, lines] = LIFE[name], tint = "color:var(--muted);transition:color .3s";
      const g = svg("g", { transform: `translate(${x.toFixed(1)} ${py - 1}) scale(${k})`, stroke: "currentColor", "stroke-width": 1.25, style: tint }, art);
      if (name === "crane") {
        const c = svg("g", { transform: "translate(-22 -34) scale(.76)", "stroke-width": 1.65 }, g);
        for (const d of [env.BIRD.farWing, env.BIRD.body, env.BIRD.nearWing]) svg("path", { d, fill: "currentColor", "fill-opacity": 0.09 }, c);
        svg("path", { d: env.BIRD.creases }, c);
      }
      if (shape) svg("path", { d: shape, fill: "currentColor", "fill-opacity": 0.1 }, g);
      if (lines) svg("path", { d: lines }, g);
      const t = write(label, x, py - tall * k - 10 - 13 * (label.length - 1)), box = t.getBBox();
      const nudge = Math.max(0, 6 - box.x) - Math.max(0, box.x + box.width + 6 - b.width);
      if (nudge) t.setAttribute("transform", `translate(${nudge} 0)`);
      t.setAttribute("fill", "currentColor"); t.style.color = "var(--muted)"; t.style.transition = "color .3s";
      figures[name] = [g, t];
      // A real button over it, so it works by mouse, touch and keyboard.
      const hit = document.createElement("button"), w = Math.min(Math.max(gap, 40), 90 * k), y0 = py - tall * k - 24 - 13 * (label.length - 1);
      hit.type = "button"; hit.title = "trace back to luca"; hit.dataset.who = name;
      hit.setAttribute("aria-label", `Trace ${label.join(" ")} back to the last universal common ancestor`);
      hit.style.cssText = `left:${x - w / 2}px;top:${y0}px;width:${w}px;height:${py + 14 - y0}px`;
      hit.onclick = () => pick(name);
      hit.onpointerenter = hit.onfocus = () => { hover = name; paint(); };
      hit.onpointerleave = hit.onblur = () => { hover = null; paint(); };
      hits.append(hit);
    }

    const near = b.left < 300 ? 52 : 72, span = 330 * k, fit = (room, gap) => Math.max(1, Math.floor(room / (gap * k)) + 1);
    const l0 = Math.max(30, b.left - near - span), l1 = b.left - near, r0 = b.right + near + 10, r1 = Math.min(b.width - 48, b.right + near + span);
    const left = under ? side(WHOLE, mid - wide / 2 - 8, mid + wide / 2 - 8, count) : side(LEFT, l0, l1, fit(l1 - l0, 42)), { tips } = left;
    const right = under ? null : side(RIGHT, r0, r1, fit(r1 - r0, 86));
    const placed = [];
    furnish();

    function furnish() {
      const rand = env.rng(9), taken = placed, short = root - top < 900, tidy = (v) => v.toFixed(1);
      const cross = (n, py) => { // where line n is at height py
        const i = n.pts.findIndex((p) => p[1] >= py), q = n.pts[i], p = n.pts[i - 1];
        return i > 0 ? p[0] + ((q[0] - p[0]) * (py - p[1])) / (q[1] - p[1]) : null;
      };
      /** Free width to the left (dir -1) or right (1) of x at height py, up to the next line, the page edge or the text. */
      const free = (lines, x, py, dir) => {
        const stops = lines.map((n) => cross(n, py)).filter((v) => v !== null && (v - x) * dir > 1).map((v) => Math.abs(v - x));
        const wall = dir < 0 ? (x > mid && py < below + 24 ? b.right + 24 : 4) : x < mid && py < below + 24 ? b.left - 24 : b.width - 4;
        return Math.min(...stops, (wall - x) * dir);
      };
      const clearOf = (x, py, pad) => taken.every(([tx, ty, w, h]) => Math.abs(tx - x) > w + pad || py < ty - h - 34 || py > ty + pad + 12);

      const size = (key) => FOSSILS[key].slice(1, 3).map((v) => v * k);
      /** The x between lo and hi with the most empty space around it, over the heights y0 to y1, and how much that is. */
      const widest = (lines, y0, y1, lo, hi) => {
        const rows = [0, 0.33, 0.66, 1].map((u) => lines.map((n) => cross(n, y0 + (y1 - y0) * u)).filter((v) => v !== null)).flat();
        let best = [0, 0];
        for (let x = lo; x <= hi; x += 4) { const c = Math.min(x - lo, hi - x, ...rows.map((v) => Math.abs(v - x))); if (c > best[1]) best = [x, c]; }
        return best;
      };
      /** Half the width a creature needs, name included. */
      const half = (key) => Math.max(size(key)[0], ...FOSSILS[key][0].split("|").map((v) => v.length * 3.2)) + 4;
      const vacant = (x, py, w, h) => taken.every(([tx, ty, tw, th]) => Math.abs(tx - x) > w + tw + 40 || py < ty - th - 90 || ty < py - h - 90);

      const place = (key, x, py) => {
        const [label, , , shape, lines] = FOSSILS[key], [w, h] = size(key), g = svg("g", { transform: `translate(${tidy(x)} ${tidy(py)}) scale(${k})`, stroke: "var(--muted)", "stroke-width": 1.2, opacity: 0.9 }, art);
        if (shape) svg("path", { d: shape, fill: "var(--muted)", "fill-opacity": 0.1 }, g);
        if (lines) svg("path", { d: lines }, g);
        const words = label.split("|"), t = write(words, x, py - h - 9 - 13 * (words.length - 1)), box = t.getBBox();
        const lo = x > mid && py < below + 24 ? b.right + 22 : 6, hi = x < mid && py < below + 24 ? b.left - 22 : b.width - 6;
        t.setAttribute("transform", `translate(${Math.max(0, lo - box.x) - Math.max(0, box.x + box.width - hi)} 0)`);
        t.style.transition = "opacity .5s";
        notes.push({ t, py: py - h / 2 });
        taken.push([x, py, w, h]);
      };
      /** A side branch off line n: it leaves along the line, on the side it is heading for, then turns up. */
      const stem = (n, x0, y0, x1, y1, parent = wood) => {
        const cy = y0 - (y0 - y1) * 0.45, on = cross(n, cy) ?? x0, cx = x1 < x0 ? Math.min(x0, on - 1) : Math.max(x0, on + 1);
        svg("path", { d: `M${tidy(x0)} ${tidy(y0)}C${tidy(cx)} ${tidy(cy)} ${tidy(x1)} ${tidy(y1 + (y0 - y1) * 0.55)} ${tidy(x1)} ${tidy(y1)}`, "stroke-width": parent === wood ? 1.25 : null }, parent);
      };
      const sideOf = (lines, x, py, h, w, outer) => [outer, -outer].map((dir) => [dir, Math.min(free(lines, x, py - 4, dir), free(lines, x, py - h, dir))]).find(([, f]) => f >= 2 * w + 12);

      if (!under) {
        // [who, whose line it left, when it lived, when it branched off], the favourites first: each takes its
        // place in time if there is room for it there, so a longer page or a wider margin meets more of them.
        for (const [key, name, t, join, outer] of [["trilobite", "you", 0.45, 0.6, 1], ["seaweed", "flytrap", 1.05, 1.42, -1], ["grypania", "you", 1.9, 2.25, -1],
          ["chloroplast", "microcystis", 1.75, 2.1, 1], ["scaletree", "flytrap", 0.31, 0.42, -1], ["rex", "crane", 0.067, 0.17, -1]]) {
          const { lines, tips: ends } = [left, right].find((s) => s.tips.some((k) => k.name === name)) ?? {};
          if (!lines) continue;
          let n = ends.find((k) => k.name === name); while (n.up.pts && n.up.t < join) n = n.up;
          const py = y(t), jy = Math.min(y(join), n.up.y - 12), [w, h] = size(key), need = half(key), x = cross(n, jy);
          if (x === null || jy - py < 22 || py - h - 19 < top + 4 || jy > below + 10) continue;
          // Stand clear of this line and everything that grows from it, on whichever side has the room.
          const kin = (m) => [m, ...(m.kids ?? []).flatMap(kin)], rows = [4, h / 2, h, h + 24].map((up) => py - up), own = rows.flatMap((v) => kin(n).map((m) => cross(m, v))).filter((v) => v !== null);
          const pick = [outer, -outer].map((dir) => { const edge = own.length ? (dir < 0 ? Math.min(...own) : Math.max(...own)) : x; return [dir, edge, Math.min(...rows.map((v) => free(lines, edge, v, dir)))]; }).find(([, , f]) => f >= 2 * need + 2);
          if (!pick) continue;
          const px = pick[1] + pick[0] * clamp(w + 30, need, pick[2] - need);
          if (!vacant(px, py, w, h)) continue;
          stem(n, x, jy, px, py); place(key, px, py);
        }
        const green = right.tips.find((k) => k.name === "microcystis"), py = Math.min(y(2.4), below - 20);
        if (green) {
          let n = green; while (n.up.pts && n.up.y < py) n = n.up;
          const x = cross(n, py), [w, h] = size("oxygen"), pick = sideOf(right.lines, x, py, h, w, 1), px = x + (pick?.[0] ?? 0) * (w + 11);
          if (pick && vacant(px, py, w, h)) place("oxygen", px, py);
        }
        // The virus floats in the widest gap on the right, tied to nothing.
        const vy = top + 330, [vx, clear] = widest(right.lines, vy - size("phage")[1], vy, b.right + 24, b.width - 4);
        if (clear > half("phage") && vacant(vx, vy, ...size("phage"))) place("phage", vx, vy);
        place("vent", Math.max(70, b.left - 120), root - 6);
        place("stromatolite", Math.min(b.width - 80, b.right + 110), root - 34);
      } else {
        const lo = mid - wide / 2 - 26, hi = mid + wide / 2 + 26, roomy = deep > 320;
        const drop = (key, py, x0, x1) => { const [w, h] = size(key), [x, c] = widest(left.lines, py - h - 40, py, x0, x1); if (c > Math.min(w + 6, half(key))) place(key, x, py); };
        drop("phage", roomy ? top + deep * 0.66 : root - 10, lo, hi);
        if (roomy) { drop("vent", root - 2, lo, mid - 40); drop("stromatolite", root - 2, mid + 40, hi); }
      }

      // Unnamed twigs: short-lived side branches, so the long lines read as something that grew.
      for (const { lines } of right ? [left, right] : [left]) {
        for (const n of lines) {
          const from = n.y + (under ? 46 : 104), to = Math.min(n.up.y - 10, under ? root - 60 : short ? n.up.y : below - 30), step = under ? 84 : 172;
          for (let py = from + rand() * step * 0.5, dir = rand() < 0.5 ? -1 : 1; py < to; py += step * (0.8 + rand() * 0.6), dir = -dir) {
            const x = cross(n, py), len = (under ? 24 : 46) + rand() * (under ? 14 : 44), off = (under ? 8 : 12) + rand() * (under ? 5 : 12);
            const go = [dir, -dir].find((d) => Math.min(free(lines, x, py - len, d), free(lines, x, py - len / 2, d)) > off + 11 && clearOf(x + d * off, py - len / 2, 16));
            if (x === null || !go) continue;
            const ex = (cross(n, py - len) ?? x) + go * off, ey = py - len;
            stem(n, x, py, ex, ey, twigs);
            const side = rand() < 0.5 ? -1 : 1, f = 5 + rand() * 4; // ends in a little fork, or a bud
            svg("path", { d: rand() < 0.6 ? `M${tidy(ex)} ${tidy(ey)}q${-side} ${-f * 0.6} ${-side * f * 0.6} ${-f * 1.2}M${tidy(ex)} ${tidy(ey)}q${side} ${-f * 0.5} ${side * f * 0.7} ${-f}` : ring(ex, ey - 2.2, 2.1) }, twigs);
          }
        }
      }
    }

    // LUCA itself, a lumpy cell with a loop of DNA.
    const cell = svg("g", { transform: `translate(${mid} ${root}) scale(${under ? 0.8 * k : 1})`, stroke: "var(--muted)", "stroke-width": 1.3 }, art);
    const loop = Array.from({ length: 141 }, (_, i) => { const a = (i / 140) * 2 * Math.PI, r = 2.6 + Math.sin(a + 1); return `${i ? "L" : "M"}${(8 * Math.cos(a) + r * Math.cos(7 * a)).toFixed(1)} ${(6.8 * Math.sin(a) + r * Math.sin(7 * a)).toFixed(1)}`; }).join("");
    svg("path", { d: "M-22-3C-23-15-10-24 2-23S24-13 23 1 12 23-1 23-21 11-22-3Z", fill: "var(--bg)" }, cell);
    svg("path", { d: loop }, cell);
    write(["luca, the last universal common ancestor", "about 4.2 billion years ago"], mid, root + (under ? 38 : 44));

    // The inked line, its bead and its caption.
    const line = svg("path", { stroke: "var(--accent)", "stroke-width": 2.1 });
    art.insertBefore(line, cell);
    const dot = svg("path", { d: ring(0, 0, 3.6), fill: "var(--bg)", stroke: "var(--accent)", "stroke-width": 1.6, style: "transition:opacity .3s" }, art);
    const now = write(["", ""], 0, 0, "start"); now.setAttribute("fill", "var(--accent)"); now.style.transition = "opacity .3s";
    const lines = [...left.lines, ...(right?.lines ?? [])];
    /** Is there nothing but page between x0 and x1 around height py? */
    const clear = (x0, x1, py) => [py - 14, py, py + 14].every((v) => lines.every((n) => { if (ink.own.has(n)) return true; const i = n.pts.findIndex((p) => p[1] >= v); return i < 1 || n.pts[i][0] < x0 - 4 || n.pts[i][0] > x1 + 4; }))
      && placed.every(([tx, ty, tw, th]) => tx + tw < x0 - 4 || tx - tw > x1 + 4 || ty < py - 16 || ty - th - 40 > py + 20);
    ink = { line, trace, tips: [...tips, ...(right?.tips ?? [])], top, root, cell, view: b.view, width: b.width, mid, now, dot, years, clear, left: b.left - 24, right: b.right + 24, below: b.contentBottom + 24, under };
    full = chosen !== null && chosen in figures;
    follow(full ? chosen : "you");
    show();
  }

  /** Lay the inked line along one creature's way down to LUCA. */
  function follow(who) {
    const pts = [], marks = [], own = new Set();
    for (let n = ink.tips.find((k) => k.name === who); n?.pts; n = n.up) {
      pts.push(...n.pts.slice(pts.length ? 1 : 0)); own.add(n);
      const { t, kids } = n.up, others = (kids ?? []).filter((m) => m !== n).flatMap(names);
      if (others.length && t < LUCA) marks.push([n.up.y, [t < 1 ? `~${Math.round(t * 1000)} million` : `~${t} billion`, meets(who, others)]]);
    }
    const run = [0]; pts.forEach((p, i) => { if (i) run.push(run[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])); });
    Object.assign(ink, { who, pts, marks, own, run, len: run.at(-1) });
    ink.line.setAttribute("d", ink.trace(pts)); ink.line.setAttribute("stroke-dasharray", `${ink.len} ${ink.len}`);
    paint();
  }
  function paint() {
    for (const name in figures) for (const el of figures[name]) el.style.color = name === ink.who || name === hover ? "var(--accent)" : "var(--muted)";
  }
  /** Clicked: run a fresh line from this creature all the way down. */
  function pick(who) {
    chosen = who; full = touched = true;
    follow(who);
    depth = at = env.reduced ? ink.root : ink.top;
    show(); wake();
  }

  const goal = () => {
    const most = document.documentElement.scrollHeight - innerHeight;
    if (env.reduced || most < 40) return ink.root;
    if (ink.under) { const from = Math.max(0, Math.min(most - 200, ink.top - ink.view * 0.55)); return ink.top + (ink.root - ink.top) * clamp((scrollY - from) / (most - from)); }
    const start = Math.min(ink.root, ink.view * 0.5);
    return start + (ink.root - start) * clamp(scrollY / most);
  };
  const reach = (v) => { const i = ink.pts.findIndex((p) => p[1] >= v); return i < 0 ? ink.pts.length - 1 : i; };
  function show() {
    ink.line.setAttribute("stroke-dashoffset", ink.len - ink.run[reach(depth)]);
    const i = reach(at), [x, py] = ink.pts[i], done = at > ink.root - 50, n = Number((ink.years(py) * 1000).toPrecision(2));
    ink.dot.setAttribute("transform", `translate(${x} ${py})`); ink.dot.style.opacity = done || !i ? 0 : 1;
    // One caption for the whole tree: the date where you are, and who joins there.
    const event = ink.marks.find(([v]) => Math.abs(v - py) < 34)?.[1], [a, c] = ink.now.children, words = event ?? [n < 1000 ? `${n} million` : `${(n / 1000).toFixed(1)} billion`, "years ago"];
    a.textContent = words[0]; c.textContent = words[1];
    ink.now.style.opacity = done || ink.under || py < ink.top + 70 ? 0 : 1;
    // Beside the bead where there is room, else under it; never over the text.
    const w = Math.max(...words.map((v) => v.length)) * 6.4, beside = py < ink.below;
    const lo = beside && x > ink.mid ? ink.right : 6, hi = beside && x < ink.mid ? ink.left : ink.width - 6;
    const dir = x + 14 + w <= hi && ink.clear(x + 10, x + 14 + w, py) ? 1 : x - 14 - w >= lo && ink.clear(x - 14 - w, x - 10, py) ? -1 : 0;
    ink.now.setAttribute("text-anchor", ["end", "middle", "start"][dir + 1]);
    ink.now.setAttribute("transform", dir ? `translate(${x + 14 * dir} ${py - 2})` : `translate(${clamp(x, lo + w / 2, hi - w / 2)} ${py + 20})`);
    for (const { t, py: v } of notes) t.style.opacity = env.reduced || ink.under || Math.abs(v - at) < 190 || (v > ink.below - 40 && depth > ink.root - 50) ? 1 : 0;
    ink.cell.setAttribute("stroke", depth > ink.root - 26 ? "var(--accent)" : "var(--muted)");
  }
  function step(time) {
    raf = 0;
    if (!ink.line.isConnected) return;
    const dt = before ? Math.min(50, time - before) : 16;
    before = time;
    let busy = true;
    if (full && depth < ink.root) { // a clicked creature's line runs down by itself, bead in front
      depth = at = Math.min(ink.root, depth + dt * Math.max(0.25, (ink.root - ink.top) / 2400));
      if (depth === ink.root) at = goal();
    } else {
      const gap = goal() - at;
      at += Math.abs(gap) < 1 ? gap : touched ? gap * 0.13 : clamp(gap, -4.5, 4.5);
      if (!full) depth = at;
      busy = Math.abs(gap) >= 1;
    }
    show();
    if (busy) raf = requestAnimationFrame(step);
  }
  const wake = () => { if (!raf) { before = 0; raf = requestAnimationFrame(step); } };

  draw();
  if (env.reduced) { depth = at = ink.root; show(); }
  else { depth = at = ink.under || full ? ink.top : 0; env.on(window, "scroll", () => { touched = true; wake(); }, { passive: true }); wake(); }
  const redraw = () => {
    const b = env.box();
    if (b.width === last.width && b.left === last.left && Math.abs(b.contentBottom - last.contentBottom) < 1 && Math.abs(b.view - last.view) < 120) return;
    const whole = full && depth >= ink.root;
    draw(); if (env.reduced) depth = at = ink.root; else if (whole && full) depth = ink.root;
    show(); wake();
  };
  let timer;
  env.onResize(redraw);
  env.on(window, "resize", () => { clearTimeout(timer); timer = setTimeout(redraw, 140); });
}
