// Draw one moment of the resonator writing 'prosody labs'. `data` comes from
// cursive.py: the state m(t) = re + i im, sampled at `rate`, and the drift a + v t.
// The circle is the resonator's complex plane gliding right with time; the orange
// dot is m(t) inside it; its trail is the word. Strips below plot Re and Im over time.

const INK = "#1A1A1A", ORANGE = "#D97B28", BLUE = "#2C4F8A", PAPER = "#FBF8F2", MUTED = "#5F5B54";

export function layout(data, strips = true) {
  const n = data.re.length;
  const x0 = data.cx[0] - data.radius - 30, x1 = data.cx[n - 1] + data.radius + 30;
  const top = -(data.y_mid + data.radius) - 30, word = 2 * data.radius + 60;
  const stripH = 80, height = word + (strips ? 2 * stripH + 30 : 0);
  return { n, x0, x1, top, word, stripH, width: x1 - x0, height };
}

export function cursiveFrame(data, tau, { strips = true, background = true, arm = true, circle = 1, travel = true, leadIn = true } = {}) {
  const L = layout(data, strips);
  const k = Math.max(0, Math.min(L.n - 1, Math.floor((tau - data.t0) * data.rate)));
  const t = i => data.t0 + i / data.rate;
  const cx = i => (data.cx ? data.cx[i] : data.a + data.v * t(i));
  const px = i => cx(i) + data.re[i], py = i => -(data.y_mid + data.im[i]);
  let out = background ? `<rect x="${L.x0}" y="${L.top}" width="${L.width}" height="${L.height}" fill="${PAPER}"/>` : "";

  // the trail: pen-down runs in ink, travel between strokes faint
  let run = [], runDown = data.down[0];
  const flush = () => {
    if (run.length > 1 && (runDown || travel)) out += `<polyline points="${run.join(" ")}" fill="none" stroke="${INK}" stroke-width="${runDown ? 4.2 : 1.6}" stroke-linecap="round" stroke-linejoin="round"${runDown ? "" : ' opacity="0.18"'}/>`;
  };
  const first = leadIn ? 0 : Math.round(-data.t0 * data.rate);
  run = []; runDown = data.down[first];
  for (let i = first; i <= k; i++) {
    if (data.down[i] !== runDown) { run.push(`${px(i).toFixed(1)},${py(i).toFixed(1)}`); flush(); run = []; runDown = data.down[i]; }
    run.push(`${px(i).toFixed(1)},${py(i).toFixed(1)}`);
  }
  flush();

  // the resonator: its complex plane gliding right, the state as a phasor
  const c = [cx(k), -data.y_mid], d = [px(k), py(k)], R = data.radius;
  if (circle > 0) {
    out += `<g opacity="${circle.toFixed(2)}"><circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${R.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
    out += `<line x1="${(c[0] - R).toFixed(1)}" y1="${c[1]}" x2="${(c[0] + R).toFixed(1)}" y2="${c[1]}" stroke="#CFC8BB" stroke-width="1.2"/>`;
    out += `<line x1="${c[0].toFixed(1)}" y1="${(c[1] - R).toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${(c[1] + R).toFixed(1)}" stroke="#CFC8BB" stroke-width="1.2"/></g>`;
  }
  if (arm && circle > 0) out += `<line x1="${c[0].toFixed(1)}" y1="${c[1].toFixed(1)}" x2="${d[0].toFixed(1)}" y2="${d[1].toFixed(1)}" stroke="${ORANGE}" stroke-width="2" opacity="0.7"/>`;
  out += `<circle cx="${d[0].toFixed(1)}" cy="${d[1].toFixed(1)}" r="${circle > 0 ? 7 : 8.5}" fill="${ORANGE}"/>`;

  if (strips) {
    const base = L.top + L.word;
    const lane = (vals, mid, color, label) => {
      let s = `<line x1="${L.x0 + 20}" y1="${mid}" x2="${L.x1 - 20}" y2="${mid}" stroke="#DCD7CD" stroke-width="1"/>`;
      const pts = [];
      for (let i = 0; i <= k; i += 2) pts.push(`${cx(i).toFixed(1)},${(mid - vals[i] * (L.stripH * 0.42) / R).toFixed(1)}`);
      if (pts.length > 1) s += `<polyline points="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>`;
      s += `<text x="${L.x0 + 22}" y="${mid - L.stripH * 0.3}" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="700" fill="${color}">${label}</text>`;
      return s;
    };
    out += lane(data.re, base + L.stripH * 0.5 + 10, BLUE, "Re m(t)");
    out += lane(data.im, base + L.stripH * 1.5 + 20, ORANGE, "Im m(t)");
    out += `<line x1="${c[0].toFixed(1)}" y1="${base}" x2="${c[0].toFixed(1)}" y2="${(base + 2 * L.stripH + 30).toFixed(1)}" stroke="${INK}" stroke-width="1" opacity="0.35"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${L.x0.toFixed(1)} ${L.top.toFixed(1)} ${L.width.toFixed(1)} ${L.height.toFixed(1)}">${out}</svg>`;
}
