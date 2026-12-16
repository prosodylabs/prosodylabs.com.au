
// Cute resonators in a hand-drawn style, for the Prosody Labs mark.
// One module draws the static sketches and the animated resonator, so the board
// and the animation page share the same characters. The curl, shell and orbit
// follow the real resonator update m <- rho e^{i omega} m + (1 - rho) g x.

const INK = "#1A1A1A", CREAM = "#F6EAD3", ORANGE = "#D97B28", PAPER = "#FBF8F2";
const BLUE = "#2C4F8A", RED = "#A33A2E";

// A still of the same character, composed for the Dock rather than the stage.
export function appIcon() {
  const rnd = rng(42);
  const trail = Array.from({length: 32}, (_, i) => {
    const a = .15 + i / 31 * 1.15;
    return [256 + 184 * Math.cos(a), 256 + 184 * Math.sin(a)];
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 512 512">
    <defs><linearGradient id="paper" x2="0" y2="1"><stop stop-color="#FFFCF6"/><stop offset="1" stop-color="#F0E5D3"/></linearGradient></defs>
    <rect x="32" y="36" width="448" height="448" rx="100" fill="#1A1A1A" opacity=".12"/>
    <rect x="32" y="28" width="448" height="448" rx="100" fill="url(#paper)"/>
    ${roughCircle(256, 250, 188, rnd, {stroke: ORANGE, width: 9})}
    ${face(256, 250, 137, rnd)}
    ${roughLine(trail, rnd, {stroke: BLUE, width: 9, amp: .8})}
    ${blob(trail[31][0], trail[31][1], 15, 15, rnd, BLUE)}
  </svg>`;
}

const f = v => v.toFixed(1);

function rng(seed) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Catmull-Rom through the points, as cubic Beziers.
function smooth(pts) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

const jitter = (pts, rnd, amp) => pts.map(([x, y]) => [x + (rnd() - 0.5) * 2 * amp, y + (rnd() - 0.5) * 2 * amp]);

// Thin a dense polyline to roughly one point every `step` units, keeping both ends.
function resample(pts, step) {
  const out = [pts[0]];
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (acc >= step) { out.push(pts[i]); acc = 0; }
  }
  if (out[out.length - 1] !== pts[pts.length - 1]) out.push(pts[pts.length - 1]);
  return out;
}

// Two passes of a wobbly pen line: a firm stroke and a lighter second pass.
function roughLine(pts, rnd, { stroke = INK, width = 6, amp = 1.6, step = 14 } = {}) {
  const base = resample(pts, step);
  if (base.length < 2) return "";
  const a = smooth(jitter(base, rnd, amp)), b = smooth(jitter(base, rnd, amp * 1.4));
  return `<path d="${a}" fill="none" stroke="${stroke}" stroke-width="${f(width)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${b}" fill="none" stroke="${stroke}" stroke-width="${f(width * 0.45)}" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>`;
}

// A hand-drawn circle: wobbly radius, random start, a little overshoot past closing.
function roughCircle(cx, cy, r, rnd, { stroke = INK, width = 6, fill = null, sy = 1, sx = 1 } = {}) {
  let out = "";
  if (fill) {
    const ox = (rnd() - 0.5) * r * 0.08, oy = (rnd() - 0.5) * r * 0.08;
    out += `<ellipse cx="${f(cx + ox)}" cy="${f(cy + oy)}" rx="${f(r * sx * 0.98)}" ry="${f(r * sy * 0.98)}" fill="${fill}"/>`;
  }
  for (let pass = 0; pass < 2; pass++) {
    const n = Math.max(14, Math.round(r * 0.35)), a0 = rnd() * Math.PI * 2, over = 0.2 + rnd() * 0.35;
    const pts = [];
    for (let k = 0; k <= n; k++) {
      const a = a0 + (Math.PI * 2 + over) * k / n, rr = r * (1 + (rnd() - 0.5) * 0.028);
      pts.push([cx + Math.cos(a) * rr * sx, cy + Math.sin(a) * rr * sy]);
    }
    out += `<path d="${smooth(pts)}" fill="none" stroke="${stroke}" stroke-width="${f(pass ? width * 0.45 : width)}" stroke-linecap="round" ${pass ? 'opacity="0.7"' : ""}/>`;
  }
  return out;
}

// A filled blob (eyes, cheeks, mouths, dots): an ellipse with a wobbly edge.
function blob(cx, cy, rx, ry, rnd, fill, opacity = 1) {
  const n = 10, a0 = rnd() * Math.PI * 2, pts = [];
  for (let k = 0; k <= n + 2; k++) {
    const a = a0 + Math.PI * 2 * k / n, w = 1 + (rnd() - 0.5) * 0.12;
    pts.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]);
  }
  return `<path d="${smooth(pts)}Z" fill="${fill}" ${opacity < 1 ? `opacity="${opacity}"` : ""}/>`;
}

function spark(x, y, s, rnd, color = ORANGE) {
  const j = () => (rnd() - 0.5) * s * 0.12;
  const p = [[x + j(), y - s], [x + s + j(), y + j()], [x + j(), y + s], [x - s + j(), y + j()]];
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < 4; i++) {
    const q = p[(i + 1) % 4];
    d += ` Q${f(x + (rnd() - 0.5) * s * 0.1)} ${f(y + (rnd() - 0.5) * s * 0.1)} ${f(q[0])} ${f(q[1])}`;
  }
  return `<path d="${d}Z" fill="${color}"/>`;
}

// Damped phasor m_t = rho^t e^{i omega t}, scaled so |m_0| = radius.
function spiral(cx, cy, radius, { turns = 2.4, decayPerTurn = 0.4, phase = 0, steps = 220, flip = false } = {}) {
  const omega = 2 * Math.PI * turns / steps, rho = Math.pow(decayPerTurn, turns / steps);
  const pts = [];
  let re = radius * Math.cos(phase), im = radius * Math.sin(phase);
  for (let k = 0; k < steps; k++) {
    pts.push([cx + re, flip ? cy + im : cy - im]);
    const c = Math.cos(omega) * rho, s = Math.sin(omega) * rho;
    [re, im] = [re * c - im * s, re * s + im * c];
  }
  return pts;
}

// ---- faces ------------------------------------------------------------------------

function eyes(cx, cy, r, rnd, { mood = "open", lx = 0, ly = 0 } = {}) {
  const ex = r * 0.3, ey = cy + r * 0.04;
  let out = "";
  for (const s of [-1, 1]) {
    const x = cx + s * ex + lx * r * 0.1, y = ey + ly * r * 0.08;
    if (mood === "happy") {
      out += roughLine([[x - r * 0.1, y + r * 0.03], [x, y - r * 0.09], [x + r * 0.1, y + r * 0.03]], rnd, { width: r * 0.06, amp: r * 0.008, step: 4 });
    } else {
      const k = mood === "wide" ? 1.25 : 1;
      out += blob(x, y, r * 0.085 * k, r * 0.12 * k, rnd, INK);
      out += blob(x + r * 0.03, y - r * 0.05, r * 0.03 * k, r * 0.03 * k, rnd, "#FFFFFF");
    }
  }
  return out;
}

function face(cx, cy, r, rnd, { mood = "open", mouth = "smile", lx = 0, ly = 0, fill = CREAM, sx = 1, sy = 1 } = {}) {
  let out = roughCircle(cx, cy, r, rnd, { fill, width: r * 0.085, sx, sy });
  for (const s of [-1, 1]) out += blob(cx + s * r * 0.52 + lx * r * 0.06, cy + r * 0.26, r * 0.12, r * 0.075, rnd, ORANGE, 0.5);
  out += eyes(cx, cy, r, rnd, { mood, lx, ly });
  const mx = cx + lx * r * 0.1, my = cy + r * 0.28 + ly * r * 0.06;
  out += mouth === "o"
    ? blob(mx, my + r * 0.02, r * 0.075, r * 0.095, rnd, INK)
    : roughLine([[mx - r * 0.09, my], [mx, my + r * 0.07], [mx + r * 0.09, my]], rnd, { width: r * 0.05, amp: r * 0.006, step: 3 });
  return out;
}

// ---- the eight characters, each in a 300 x 300 box -------------------------------------

const CHARACTERS = [
  ["1 · Curl", "the decaying spiral as a hair curl, ending in the state dot", rnd => {
    const pts = spiral(150, 72, 30, { turns: 2.2, decayPerTurn: 0.38, phase: -Math.PI / 2 });
    return roughLine([[150, 112], [150, 98]], rnd, { width: 7 }) + roughLine(pts, rnd, { width: 7, step: 8 }) +
      blob(pts[pts.length - 1][0], pts[pts.length - 1][1], 6.5, 6.5, rnd, BLUE) + face(150, 186, 76, rnd);
  }],
  ["2 · Singer", "resonating out loud: prosody as a song", rnd => {
    const wave = Array.from({ length: 44 }, (_, i) => [204 + i * 2.0, 176 - 16 * Math.exp(-i / 40) * Math.sin(i / 6)]);
    return face(118, 160, 78, rnd, { mood: "happy", mouth: "o" }) + roughLine(wave, rnd, { stroke: ORANGE, width: 6, step: 6 });
  }],
  ["3 · Firing", "caught mid-spike: spark and spike ticks", rnd => {
    let t = "";
    for (const [x, y] of [[66, 72], [86, 58], [106, 72]]) t += roughLine([[x, y], [x, y + 26]], rnd, { stroke: RED, width: 6, step: 8 });
    return face(150, 178, 80, rnd, { mood: "wide", mouth: "o" }) + spark(216, 76, 30, rnd) + t;
  }],
  ["4 · Snail", "the real damped spiral as its shell", rnd => {
    const pts = spiral(116, 150, 72, { turns: 2.4, decayPerTurn: 0.33, phase: -Math.PI * 0.95, flip: true });
    return roughCircle(116, 150, 80, rnd, { fill: CREAM, width: 7 }) + roughLine(pts, rnd, { width: 6.5, step: 9 }) +
      roughLine([[58, 236], [150, 258], [236, 232], [252, 200]], rnd, { width: 7, step: 20 }) +
      roughLine([[228, 150], [220, 120]], rnd, { width: 5, step: 8 }) + roughLine([[252, 150], [262, 120]], rnd, { width: 5, step: 8 }) +
      blob(220, 116, 6.5, 6.5, rnd, BLUE) + blob(262, 116, 6.5, 6.5, rnd, BLUE) + face(240, 184, 38, rnd);
  }],
  ["5 · Orbit", "its state circling the threshold ring", rnd => {
    const R = 100, a0 = Math.PI * 0.85, a1 = Math.PI * 0.22;
    const trail = Array.from({ length: 30 }, (_, k) => { const a = a0 + (a1 - a0) * k / 29; return [150 + R * Math.cos(a), 158 - R * Math.sin(a)]; });
    return roughCircle(150, 158, R, rnd, { stroke: ORANGE, width: 5 }) + roughLine(trail, rnd, { stroke: BLUE, width: 6, step: 10 }) +
      blob(trail[29][0], trail[29][1], 11, 11, rnd, BLUE) + face(150, 158, 68, rnd, { lx: 0.7, ly: -0.6 });
  }],
  ["6 · Antenna", "a spike for an antenna, firing at the tip", rnd =>
    roughLine([[150, 112], [150, 94]], rnd, { width: 7, step: 6 }) + spark(150, 74, 24, rnd) + face(150, 186, 76, rnd)],
  ["7 · Chorus", "different sizes, different frequencies", rnd =>
    face(76, 196, 62, rnd, { mood: "happy", mouth: "o" }) + face(178, 210, 46, rnd, { mouth: "o", fill: ORANGE }) +
    face(250, 226, 30, rnd, { mood: "wide" }) + spark(262, 172, 16, rnd)],
  ["8 · Pair", "two natures in conversation, one shared moment", rnd =>
    face(96, 186, 66, rnd, { lx: 0.9 }) + face(206, 186, 66, rnd, { lx: -0.9, fill: ORANGE }) + spark(151, 94, 22, rnd)],
];

// ---- the animated resonator ------------------------------------------------------------

class Resonator {
  constructor({ rate = 600, f0 = 1.4, tau = 0.9, theta = 1, gain = 3 } = {}) {
    Object.assign(this, { rate, theta, gain });
    this.omega = 2 * Math.PI * f0 / rate;
    this.rho = Math.exp(-1 / (rate * tau));
    this.re = 0; this.im = 0;
  }
  step(x) {
    const c = Math.cos(this.omega) * this.rho, s = Math.sin(this.omega) * this.rho, w = (1 - this.rho) * this.gain;
    [this.re, this.im] = [this.re * c - this.im * s + w * x, this.re * s + this.im * c];
    const mag = Math.hypot(this.re, this.im);
    if (mag >= this.theta) {
      const angle = Math.atan2(this.im, this.re), k = (mag - this.theta) / mag;   // subtractive reset
      this.re *= k; this.im *= k;
      return angle;
    }
    return null;
  }
}

// Drive signals, in units where a resonant hum of amplitude 1 settles near |m| = gain / 2.
function drive(mode, t, t0, sim) {
  const dt = t - t0, omega = sim.omega * sim.rate;
  if (mode === "hum") return Math.sin(omega * t);
  if (mode === "speak") {
    // "PRO-so-dy LABS", twice: syllable pushes whose size follows the stress pattern.
    const syllables = [[0.34, 2.6], [0.17, 0.7], [0.17, 0.7], [0.4, 2.6]];
    let s = dt;
    for (let rep = 0; rep < 2; rep++) {
      for (const [d, a] of syllables) { if (s < d) return a * Math.sin(Math.PI * s / d); s -= d; }
      s -= 0.35;
      if (s < 0) return 0;
    }
    return 0;
  }
  if (mode === "clap") return dt < 1 / sim.rate ? 1.35 * sim.theta / ((1 - sim.rho) * sim.gain) : 0;
  return 0;
}

// One frame of the animated character, 400 x 400. `history` holds recent [t, re, im];
// `fires` holds [t, angle]; `boil` reseeds the pen wobble.
function frame({ t, sim, history, fires, boil, excitement = 0 }) {
  const cx = 200, cy = 198, R = 130, r = 66, scale = R / sim.theta;
  const rnd = rng(1000 + boil);
  const last = fires.length ? fires[fires.length - 1] : null, since = last ? t - last[0] : 9;
  const squash = Math.exp(-since / 0.12), sy = 1 - 0.14 * squash, sx = 1 + 0.1 * squash;
  const mood = since < 0.35 ? "happy" : "open";
  const mag = Math.hypot(sim.re, sim.im), lx = Math.max(-1, Math.min(1, sim.re / sim.theta * 1.4)), ly = Math.max(-1, Math.min(1, -sim.im / sim.theta * 1.4));
  let out = `<rect width="400" height="400" fill="${PAPER}"/>`;
  out += roughCircle(cx, cy, R, rnd, { stroke: ORANGE, width: 4 });
  const trail = history.filter(([ht]) => t - ht < 0.45).map(([, re, im]) => [cx + re * scale, cy - im * scale]);
  if (trail.length > 2) out += roughLine(trail, rnd, { stroke: BLUE, width: 5, amp: 1.2, step: 9 });
  out += blob(cx + sim.re * scale, cy - sim.im * scale, 10, 10, rnd, BLUE);
  out += face(cx, cy + 66 * (1 - sy) * 0.5, r, rnd, { mood, mouth: mag > 0.55 * sim.theta ? "o" : "smile", lx, ly, sx, sy });
  if (last && since < 0.45) {
    const k = 1 - since / 0.45, a = last[1];
    out += spark(cx + Math.cos(a) * R, cy - Math.sin(a) * R, 14 + 22 * Math.sqrt(k), rnd);
  }
  // Optional music accents use the original pen and palette. Different seeds
  // keep them from changing the core drawing; each mark fades in independently.
  const accents = [[52,104],[342,92],[350,282],[55,282]];
  for (let i=0; i<accents.length; i++) {
    const strength = Math.max(0, Math.min(1, (excitement - .12 - i*.12) / .2));
    if (!strength) continue;
    const [x,y] = accents[i], ink = rng(7100 + i + boil);
    const size = 3 + strength*4;
    out += `<g opacity="${(strength*.38).toFixed(3)}">`;
    out += roughLine([[x-size,y],[x+size,y]],ink,{stroke:ORANGE,width:1.8,amp:.5,step:4});
    out += roughLine([[x,y-size*1.3],[x,y+size*1.3]],ink,{stroke:ORANGE,width:1.8,amp:.5,step:4});
    out += '</g>';
  }
  // spike raster, like the playground's red ticks
  out += roughLine([[40, 372], [360, 372]], rnd, { stroke: "#CFC8BB", width: 2, amp: 0.6, step: 40 });
  for (const [ft] of fires) {
    const age = t - ft;
    if (age < 4) { const x = 360 - age * 80; out += roughLine([[x, 356], [x, 370]], rnd, { stroke: RED, width: 3.5, amp: 0.6, step: 6 }); }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${out}</svg>`;
}

// ---- PL monograms: trimmed-down initials in the same pen ---------------------------

const W = 20;  // monogram stroke weight in the 300 box
const bowl = (x0, y0, w, h) => [[x0, y0], [x0 + w * 0.55, y0], [x0 + w * 0.92, y0 + h * 0.12], [x0 + w, y0 + h * 0.5], [x0 + w * 0.92, y0 + h * 0.88], [x0 + w * 0.55, y0 + h], [x0, y0 + h]];

const MONOGRAMS = [
  ["A · P and L", "two clear letters; the P's counter looks back at you, the L fires", rnd =>
    roughLine([[64, 46], [64, 254]], rnd, { width: W, step: 26, amp: 1.4 }) +
    roughLine(bowl(64, 46, 96, 108), rnd, { width: W, step: 18, amp: 1.4 }) +
    blob(98, 100, 7, 10, rnd, INK) + blob(124, 100, 7, 10, rnd, INK) +
    roughLine([[196, 46], [196, 254], [258, 254]], rnd, { width: W, step: 26, amp: 1.4 }) + spark(272, 240, 14, rnd)],
  ["B · Resonating P", "the P's bowl is a decaying spiral, the state dot at its heart", rnd => {
    const sp = spiral(110, 98, 50, { turns: 1.7, decayPerTurn: 0.42, phase: Math.PI * 0.95 });
    return roughLine([[60, 52], [60, 254]], rnd, { width: W, step: 26, amp: 1.4 }) +
      roughLine([[60, 52], ...sp], rnd, { width: W * 0.8, step: 10, amp: 1.2 }) + blob(sp[sp.length - 1][0], sp[sp.length - 1][1], 9, 9, rnd, ORANGE) +
      roughLine([[200, 46], [200, 254], [262, 254]], rnd, { width: W, step: 26, amp: 1.4 });
  }],
  ["C · p and l", "lower case: a round p who sings, an l who fires", rnd =>
    roughLine([[96, 132], [96, 270]], rnd, { width: W, step: 24 }) + face(146, 150, 54, rnd, { mood: "happy", mouth: "o" }) +
    roughLine([[236, 44], [236, 210]], rnd, { width: W, step: 24 }) + spark(236, 30, 18, rnd)],
  ["D · App icon", "P and L reversed on orange", rnd =>
    `<rect x="14" y="14" width="272" height="272" rx="64" fill="${ORANGE}"/>` +
    roughLine([[84, 72], [84, 230]], rnd, { stroke: CREAM, width: W * 0.85, step: 24, amp: 1.2 }) +
    roughLine(bowl(84, 72, 74, 84), rnd, { stroke: CREAM, width: W * 0.85, step: 16, amp: 1.2 }) +
    blob(110, 112, 6, 8.5, rnd, INK) + blob(131, 112, 6, 8.5, rnd, INK) +
    roughLine([[188, 72], [188, 230], [236, 230]], rnd, { stroke: CREAM, width: W * 0.85, step: 24, amp: 1.2 })],
];



export {frame, Resonator};
