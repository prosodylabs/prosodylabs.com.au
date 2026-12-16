// A level meter only: no playback destination, recording or network path.
export async function listen(signal: AbortSignal, onEnd: () => void) {
  const context = new AudioContext()
  signal.addEventListener('abort', () => { void context.close() }, { once: true })
  await context.resume()
  signal.throwIfAborted()
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const release = () => stream.getTracks().forEach(track => track.stop())
  // Permission can arrive after navigation or cancellation.
  if (signal.aborted) {
    release()
    signal.throwIfAborted()
  }
  signal.addEventListener('abort', release, { once: true })
  stream.getAudioTracks()[0].addEventListener('ended', onEnd, { signal })
  const analyser = context.createAnalyser()
  analyser.fftSize = 2048
  context.createMediaStreamSource(stream).connect(analyser)
  const samples = new Float32Array(analyser.fftSize)
  return () => {
    analyser.getFloatTimeDomainData(samples)
    let power = 0
    for (const sample of samples) power += sample * sample
    return Math.sqrt(power / samples.length)
  }
}
