import Link from 'next/link'
import { cursiveFrame } from '@/public/mochi/wordmark.js'
import data from '@/public/mochi/wordmark.json'
import { github } from '@/lib/research'
import { Arrow } from './links'
import { Navigation } from './navigation'

// Render the completed stroke at build time. Trim the space for the moving arm.
const wordmark = cursiveFrame(data, data.write_end, {
  strips: false, background: false, circle: 0, travel: false, leadIn: false,
}).replace(/viewBox="[^"]+"/, 'viewBox="-19 -107 540 114"')

export function Header() {
  return <header className="site-header wrap">
    <Link prefetch={false} href="/" className="wordmark" aria-label="Prosody Labs" dangerouslySetInnerHTML={{ __html: wordmark }} />
    <Navigation />
    <a className="github" href={github}>GitHub <Arrow external /></a>
  </header>
}
