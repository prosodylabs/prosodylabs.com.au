'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Navigation() {
  const pathname = usePathname()
  return <nav aria-label="Main">
    {['Research', 'Verse', 'Mochi', 'About'].map(label => {
      const href = `/${label.toLowerCase()}/`
      if (label === 'Mochi') return <a key={href} href={href}>{label}</a>
      return <Link prefetch={false} key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{label}</Link>
    })}
  </nav>
}
