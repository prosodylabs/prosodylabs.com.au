import Link from 'next/link'
import { programmes } from '@/lib/research'
import { Arrow } from './links'

export function Programmes() {
  return <div className="programmes">
    {programmes.map(({ name, field, href, question }) => <Link key={name} href={href}>
      <span className="eyebrow">{field}</span>
      <h3>{name} <Arrow /></h3>
      <p>{question}</p>
    </Link>)}
  </div>
}
