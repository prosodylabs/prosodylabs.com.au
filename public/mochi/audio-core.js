// Filtering can overshoot full scale even when the microphone input does not.
// Bound finite capture peaks; leave invalid numbers for the worker to reject.
export function limitCaptureSample(value) {
  return Number.isFinite(value) ? Math.max(-1, Math.min(1, value)) : value;
}

// Stateful linear resampling retains phase across packet boundaries. Capture is
// low-pass filtered by Web Audio before downsampling to the wire's 24 kHz.
export class Resampler {
  constructor(from, to) { this.ratio = from / to; this.position = 0; this.tail = new Float32Array(0); }
  push(input) {
    const data = new Float32Array(this.tail.length + input.length);
    data.set(this.tail); data.set(input, this.tail.length);
    const result = [];
    while (this.position + 1 < data.length) {
      const i = Math.floor(this.position), fraction = this.position - i;
      result.push(data[i] + fraction * (data[i + 1] - data[i]));
      this.position += this.ratio;
    }
    const used = Math.min(Math.floor(this.position), data.length);
    this.tail = data.slice(used); this.position -= used;
    return Float32Array.from(result);
  }
}

export class AudioQueue {
  constructor(rate) {
    this.data = new Float32Array(Math.ceil(rate * 1.5));
    this.read = 0; this.write = 0; this.length = 0;
    this.threshold = Math.ceil(rate * 0.1); this.started = false;
    this.underruns = 0;
  }
  push(samples) {
    if (samples.length + this.length > this.data.length) return false;
    for (const value of samples) { this.data[this.write] = value; this.write = (this.write + 1) % this.data.length; }
    this.length += samples.length;
    return true;
  }
  pull(output) {
    output.fill(0);
    if (!this.started && this.length < this.threshold) return;
    this.started = true;
    const n = Math.min(output.length, this.length);
    for (let i = 0; i < n; i++) { output[i] = this.data[this.read]; this.read = (this.read + 1) % this.data.length; }
    this.length -= n;
    if (n < output.length) { this.started = false; this.underruns++; }
  }
}
