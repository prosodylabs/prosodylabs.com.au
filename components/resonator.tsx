import Link from 'next/link'
import { frame } from '@/public/mochi/mascot.js'
import { Arrow } from './links'

// A damped orbit in the same coordinates as Engine.history. Compose the
// original pen drawing over the signal plot, without its paper or spike strip.
const orbit = Array.from({ length: 76 }, (_, i) => {
  const angle = i * 0.066 - 2.3
  const radius = 0.93 - i * 0.0052
  return [(i - 75) / 200, radius * Math.cos(angle), radius * Math.sin(angle)]
})
const [, re, im] = orbit[75]
const ink = frame({ t: 0, sim: { re, im, theta: 1 }, history: orbit, fires: [], boil: 0, excitement: 0.8 })
  .replace(/<rect [^>]+\/>/, '')
  .replace('0 0 400 400', '0 42 400 312')

// Two quadrature traces, with a quiet envelope at either edge of the drawing.
function trace(phase: number) {
  return Array.from({ length: 481 }, (_, x) => {
    const gain = Math.sin(x * Math.PI / 480) ** 1.4
    const y = 150 + gain * (66 * Math.sin(x * 0.061 + phase) + 16 * Math.sin(x * 0.115 + phase))
    return `${x},${y.toFixed(2)}`
  }).join(' ')
}

export function Resonator() {
  return <Link prefetch={false} href="/mochi/" className="resonator">
    <div className="plot" aria-hidden="true">
      <svg viewBox="0 0 480 300" fill="none">
        <defs>
          <pattern id="dots" width="20" height="20" y="10" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--rule-strong)" />
          </pattern>
          <radialGradient id="fade">
            <stop offset="40%" stopColor="white" /><stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="grid"><rect width="480" height="300" fill="url(#fade)" /></mask>
        </defs>
        <rect width="480" height="300" fill="url(#dots)" mask="url(#grid)" />
        <path stroke="var(--rule-strong)" d="M0 150h480M240 4v292" />
        {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${20 * (i + 1)} 146v8`} stroke="var(--rule-strong)" />)}
        <polyline points={trace(0)} stroke="var(--blue)" strokeWidth="1.7" />
        <polyline points={trace(1.57)} stroke="var(--orange)" strokeWidth="1.7" />
        <circle cx="76" cy="130.24" r="4" fill="var(--blue)" />
        <circle cx="416" cy="164.76" r="4" fill="var(--orange)" />
      </svg>
      <span className="inkling" dangerouslySetInnerHTML={{ __html: ink }} />
    </div>
    <span className="meet">Meet Mochi <Arrow /></span>
  </Link>
}
