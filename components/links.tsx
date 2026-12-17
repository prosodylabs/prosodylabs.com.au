import type { Resource } from '@/lib/research'

export function Arrow({ external = false }: { external?: boolean }) {
  return <svg className="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
    <path d={external ? 'M3 13 13 3M3.5 3H13v9.5' : 'M1 8h13m-5.5-5.5L14 8l-5.5 5.5'} />
  </svg>
}

export function Action({ href, label }: Resource) {
  return <a href={href} download={/\.(lean|verse)$/.test(href) || undefined} className="action">{label} <Arrow external={href.startsWith('https:')} /></a>
}

export function Links({ links }: { links: Resource[] }) {
  return <div className="actions">{links.map(link => <Action key={link.href} {...link} />)}</div>
}
