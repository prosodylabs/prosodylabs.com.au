import Link from 'next/link'
import { github } from '@/lib/research'
import { Arrow } from './links'

export function Footer() {
  return <footer className="site-footer wrap">
    <p>© 2026 Prosody Labs Pty Ltd <span>·</span> ABN 71 677 629 113 <span>·</span> Perth, Western Australia</p>
    <nav aria-label="Footer">
      <Link prefetch={false} href="/privacy/">Privacy</Link>
      <Link prefetch={false} href="/terms/">Terms</Link>
      <a href="mailto:jordan@prosodylabs.com.au">Email</a>
      <a href={github}>GitHub <Arrow external /></a>
    </nav>
  </footer>
}
