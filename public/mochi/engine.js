import {ListeningLevel} from './listening-level.js';

// The mascot's brain: a voice gate, a syllable envelope per source, a crossfade
// between them, and the resonator they drive. No DOM and no WebAudio, so the same
// code runs in the page, in the tests and in the offline simulation.
//
// Speech pitch (100-300 Hz) is far above anything the resonator resonates with
// (about 1.4 Hz), so both voices go through the same step: take the syllable
// envelope (the 4-8 Hz rhythm of speech), normalise it against the recent peak, and
// use it to scale a drive at the resonator's own frequency. Stressed syllables are
// the loudest, so they carry the resonator over threshold and it fires; unstressed
// ones stay below.

export class Resonator {
  constructor({ rate = 600, f0 = 1.4, tau = 0.9, theta = 1, gain = 3 } = {}) {
    Object.assign(this, { rate, theta, gain });
    this.omega = 2 * Math.PI * f0 / rate;
    this.rho = Math.exp(-1 / (rate * tau));
    this.re = 0;
    this.im = 0;
  }
  // m <- rho e^{i omega} m + (1 - rho) g x, with a subtractive reset on firing.
  step(x) {
    const c = Math.cos(this.omega) * this.rho, s = Math.sin(this.omega) * this.rho, w = (1 - this.rho) * this.gain;
    [this.re, this.im] = [this.re * c - this.im * s + w * x, this.re * s + this.im * c];
    const mag = Math.hypot(this.re, this.im);
    if (mag >= this.theta) {
      const angle = Math.atan2(this.im, this.re), k = (mag - this.theta) / mag;
      this.re *= k;
      this.im *= k;
      return angle;
    }
    return null;
  }
}

// One-pole smoother with separate attack and release times (seconds).
export class Smoother {
  constructor(attack = 0.01, release = 0.06) {
    Object.assign(this, { attack, release });
    this.v = 0;
  }
  step(x, dt) {
    const tau = x > this.v ? this.attack : this.release;
    this.v += (x - this.v) * (1 - Math.exp(-dt / tau));
    return this.v;
  }
}

// Opens when the mic stays above a threshold for `attack` seconds; closes after
// `hangover` seconds below it. The threshold sits `marginDb` above the room's noise
// floor, estimated by minimum statistics over the last three seconds (stationary
// noise reads as the floor; speech's valleys do not drag it up much). While the
// model is speaking it rises by `playbackBoostDb`, so its own echo does not open it.
export class Gate {
  constructor({ marginDb = 10, absMin = 0.008, attack = 0.04, hangover = 0.3, playbackBoostDb = 8, warmup = 0.5 } = {}) {
    Object.assign(this, { marginDb, absMin, attack, hangover, playbackBoostDb, warmup });
    this.open = false;
    this.above = 0;
    this.below = 0;
    this.age = 0;
    this.floor = 0.004;
    this.buckets = [];
    this.cur = Infinity;
    this.curT = 0;
    this.threshold = absMin;
  }
  step(level, dt, playing = false) {
    this.age += dt;
    this.cur = Math.min(this.cur, level);
    this.curT += dt;
    if (this.curT >= 0.1) {
      this.buckets.push(this.cur);
      if (this.buckets.length > 30) this.buckets.shift();
      this.cur = Infinity;
      this.curT = 0;
    }
    this.floor = Math.max(0.0015, Math.min(this.cur, ...this.buckets));
    const base = Math.max(this.absMin, this.floor * 10 ** (this.marginDb / 20));
    this.threshold = playing ? base * 10 ** (this.playbackBoostDb / 20) : base;
    if (this.age < this.warmup) return false;
    if (level > this.threshold) { this.above += dt; this.below = 0; } else { this.below += dt; this.above = 0; }
    if (!this.open && this.above >= this.attack) this.open = true;
    if (this.open && this.below >= this.hangover) this.open = false;
    return this.open;
  }
}

// Crossfades which voice drives the mascot. The mic wins: while the gate is open the
// model's weight goes to zero, so it always shows it is listening when you speak.
export class Mixer {
  constructor(tau = 0.1) {
    this.tau = tau;
    this.mic = 0;
    this.model = 0;
  }
  step(micWanted, modelWanted, dt) {
    const a = 1 - Math.exp(-dt / this.tau);
    this.mic += ((micWanted ? 1 : 0) - this.mic) * a;
    this.model += ((modelWanted && !micWanted ? 1 : 0) - this.model) * a;
  }
}

const drive = e => 2.6 * Math.pow(e, 1.4);        // stressed ~2.6, an unstressed 0.35 of peak ~0.7

function lcg(seed) {
  let a = seed >>> 0 || 1;
  return () => ((a = (Math.imul(a, 1664525) + 1013904223) >>> 0) / 4294967296);
}

// Listening-only tempo bank. Chill keeps the original continuous drive, which is
// what gives Mochi its balance: peak-normalised (any loudness reads the same),
// smoothed by resonance (about 0.9 s), and bounded by the membrane. The bank adds
// timing on top without replacing any of that. Its resonators are tuned across
// dance tempi and each onset gives them all the same fixed-direction push, so
// pushes only add up in the member whose period matches the gaps between hits
// (Scheirer 1998). When one member clearly leads, it ticks a beat each time its
// phase returns to where hits have been arriving, and Mochi gets a small push
// along its own motion: an accent on the beat that also carries through a gap.
// Unsure (no clear leader) means no effect at all.
export const BANK = { low: 0.8, high: 2.6, count: 10, tau: 2.5, beatKick: 0.25, minLead: 1.3, minLevel: 1.0 };
const ONSET = { minFlux: 0.15, threshold: 0.35, refractory: 0.1, floorMargin: 1.15 };

export class TempoBank {
  constructor() {
    const { low, high, count } = BANK;
    this.freqs = Array.from({ length: count }, (_, i) => low * (high / low) ** (i / (count - 1)));
    this.re = new Float64Array(count);
    this.im = new Float64Array(count);
    this.winner = -1;
    this.prevAngle = 0;
    this.confidence = 0;
    this.hitRe = 1;     // the winner's phase when hits arrive, learned from onsets
    this.hitIm = 0;
  }
  // impulse: onset strength this frame (0 when none). Returns true on a predicted beat.
  step(dt, impulse) {
    const decay = Math.exp(-dt / BANK.tau);
    let best = 0, top = 0, sum = 0;
    for (let i = 0; i < this.freqs.length; i++) {
      const w = 2 * Math.PI * this.freqs[i] * dt, c = Math.cos(w) * decay, s = Math.sin(w) * decay;
      [this.re[i], this.im[i]] = [this.re[i] * c - this.im[i] * s + impulse, this.re[i] * s + this.im[i] * c];
      const mag = Math.hypot(this.re[i], this.im[i]);
      sum += mag;
      if (mag > top) { top = mag; best = i; }
    }
    const lead = top / Math.max(sum / this.freqs.length, 1e-9);
    this.confidence = top < BANK.minLevel ? 0 : Math.max(0, Math.min(1, (lead - BANK.minLead) / 1.5));
    const raw = Math.atan2(this.im[best], this.re[best]);
    if (impulse > 0 && best === this.winner) {
      this.hitRe = 0.8 * this.hitRe + 0.2 * Math.cos(raw);
      this.hitIm = 0.8 * this.hitIm + 0.2 * Math.sin(raw);
    }
    let angle = raw - Math.atan2(this.hitIm, this.hitRe);
    angle = Math.atan2(Math.sin(angle), Math.cos(angle));
    const beat = best === this.winner && this.confidence > 0 && this.prevAngle < 0 && angle >= 0;
    this.winner = best;
    this.prevAngle = angle;
    return beat;
  }
  get tempo() { return this.winner >= 0 ? this.freqs[this.winner] : 0; }
}

export class Engine {
  constructor({listening=false,listeningSensitivity=3,automaticSensitivity=false} = {}) {
    this.listening=listening;
    this.listeningSensitivity=listeningSensitivity;
    this.automaticSensitivity=automaticSensitivity;
    this.listeningLevel=new ListeningLevel();
    this.excitement=0;
    this.sim = new Resonator();
    this.gate = new Gate();
    this.micEnv = new Smoother();
    this.modEnv = new Smoother();
    this.micPeak = 0.05;
    this.modPeak = 0.05;
    this.mix = new Mixer();
    this.t = 0;
    this.history = [];
    this.fires = [];
    this.rand = lcg(7);
    this.steps = 0;
    this.playing = false;
    this.remainder = 0;
  }

  // dt seconds; micLevel and modelLevel are RMS levels (0..1) of the two audio streams.
  update(dt, micLevel, modelLevel, listeningDt=dt) {
    const { sim } = this;
    if (this.listening) this.listenForBeats(dt, micLevel, listeningDt);
    // Visual gain only: preserve captured audio and conversation levels.
    //
    // Chill design notes (studied on Armlock's "Strobe", 19 October 2026). Mochi
    // reacts to any sound by design: a fan or running water counts. The fixed x3
    // gain is the default because it only lifts faint sound over the small
    // `open` gate below; it subtracts nothing. Sunday's automatic calibration
    // subtracted sustained music as background, pushed Mochi off the knee
    // described below, and made it recede after a song's intro. Do not add
    // background subtraction to this path. Judge any change by eye on a real
    // song: every engineered variant improved a metric and looked worse.
    if(this.listening)micLevel=this.automaticSensitivity
      ?this.listeningLevel.step(micLevel,listeningDt)
      :Math.min(1,micLevel*this.listeningSensitivity);
    this.playing = modelLevel > 0.004;
    const gated = this.gate.step(micLevel, dt, this.playing);
    // Auto mode has already removed the estimated background and normalised
    // the useful range. Manual mode keeps the original fixed-gain response.
    const open = this.listening ? micLevel > .008 : gated;
    let newFires = 0;
    const me = this.micEnv.step(micLevel, dt), de = this.modEnv.step(modelLevel, dt);
    // a slow automatic gain: the recent peak is what "full" means for each voice.
    // Chill behaviour hangs on this. The peak follows a song's sections within
    // about 3 s, so a quiet intro and a loud chorus both read as lively, and input
    // gain hardly matters (a 33x range of loudness or 1-8x sensitivity gives about
    // the same sparks). Music sits at 60-75% of its recent peak, which is the
    // knee of the response: below mn 0.5 it sparks ~0.2/s, from 0.7 up ~3/s. So
    // ordinary swells and lifts in a song move Mochi between calm and lively,
    // and a section that rises above the recent past tips it into bursts that
    // read as Mochi especially liking that bit.
    this.micPeak = Math.max(me, this.micPeak * Math.exp(-dt / 3), 0.02);
    this.modPeak = Math.max(de, this.modPeak * Math.exp(-dt / 3), 0.02);
    this.mix.step(open, this.playing, dt);
    const mn = Math.min(1, me / this.micPeak), dn = Math.min(1, de / this.modPeak);
    const idle = 1 - Math.max(this.mix.mic, this.mix.model);
    this.remainder += dt * sim.rate;
    const n = Math.floor(this.remainder);
    this.remainder -= n;
    for (let i = 0; i < n; i++) {
      this.t += 1 / sim.rate;
      // A real-valued carrier at the resonator's own frequency. Its rotating half
      // builds the swirl; its counter-rotating half makes |m| pulse twice a turn.
      // So sparks come in two gears: loud passages fire about every half period
      // (0.30-0.45 s), moderate ones about once a period (0.60-0.75 s), quiet ones
      // rarely. The gears are not tied to the song's tempo, so shifts between them
      // read as changes of mood rather than a metronome. Keep it real-valued.
      const carrier = Math.sin(sim.omega * sim.rate * this.t);
      const x = (this.mix.mic * drive(mn) + this.mix.model * drive(dn)) * carrier + idle * 0.3 * (this.rand() - 0.5);
      const a = sim.step(x);
      if (a !== null) { this.fires.push([this.t, a]); newFires++; }
      if (++this.steps % 3 === 0) this.history.push([this.t, sim.re, sim.im]);
    }
    while (this.history.length && this.t - this.history[0][0] > 1) this.history.shift();
    while (this.fires.length && this.t - this.fires[0][0] > 4.5) this.fires.shift();
    // A short-lived visual energy measure, not emotion recognition or a song
    // score. Only real firing builds it; silence releases it more quickly.
    this.excitement = Math.min(1, this.excitement * Math.exp(-dt / (micLevel < .008 ? 2.5 : 8)) + newFires * .09);
    return this.state(mn, dn);
  }

  // Onsets from the raw level ring the tempo bank; a predicted beat gives Mochi a
  // small push along its own motion, scaled by the bank's confidence.
  listenForBeats(dt, level, listeningDt) {
    const { sim } = this;
    this.bank ??= new TempoBank();
    if (!(listeningDt > 0)) { this.prevLog = null; return; }
    level = Number.isFinite(level) ? Math.max(0, level) : 0;
    const lg = Math.log(level + 1e-5);
    const flux = this.prevLog != null ? Math.max(0, lg - this.prevLog) : 0;
    this.prevLog = lg;
    this.fluxPeak = Math.max(flux, (this.fluxPeak ?? ONSET.minFlux) * Math.exp(-dt / 4), ONSET.minFlux);
    const k = flux / this.fluxPeak;
    this.sinceOnset = (this.sinceOnset ?? 9) + dt;
    const floor = this.listeningLevel.ready ? this.listeningLevel.floor : 0;
    const onset = level > 0.0002 && level > floor * ONSET.floorMargin && k > ONSET.threshold && this.sinceOnset > ONSET.refractory;
    if (onset) this.sinceOnset = 0;
    // A beat is drawn, not felt: it sets a short visual pulse and never touches
    // the resonator, so the dynamics, and every spark, stay the original's. Those
    // sparks come from lifts in the music (a build, a chorus, a drop), and only
    // some of them, which reads as Mochi especially liking that bit.
    this.beatPulse = (this.beatPulse ?? 0) * Math.exp(-dt / 0.12);
    if (this.bank.step(dt, onset ? k : 0)) this.beatPulse = Math.max(this.beatPulse, this.bank.confidence);
  }

  state(mn = 0, dn = 0) {
    const { mix, sim } = this;
    const source = mix.mic > 0.5 ? "mic" : mix.model > 0.5 ? "model" : "idle";
    return {
      excitement: this.excitement, beatPulse: this.beatPulse ?? 0, t: this.t, re: sim.re, im: sim.im, theta: sim.theta, history: this.history, fires: this.fires,
      source, env: source === "mic" ? mn : source === "model" ? dn : 0,
      gateOpen: this.gate.open, wMic: mix.mic, wModel: mix.model,
      floor: this.gate.floor, threshold: this.gate.threshold, playing: this.playing,
    };
  }
}
