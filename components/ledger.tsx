import Link from 'next/link'
import { programmes } from '@/lib/research'
import { edition, introduction, paper } from '@/lib/edition'
import { Arrow, Links } from './links'

export function Programmes() {
  return <div className="programmes">
    {programmes.map(({ name, field, href, question }) => <Link key={name} href={href}>
      <span className="eyebrow">{field}</span>
      <h3>{name} <Arrow /></h3>
      <p>{question}</p>
    </Link>)}
  </div>
}

export function Publications() {
  if (!edition) return null
  const date = new Date(`${edition.date}-01T00:00:00Z`).toLocaleDateString('en-AU', {
    month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  return <section className="instruments">
    <div className="section-heading"><h2>Publications</h2></div>
    <article className="entry">
      <div className="byline"><time dateTime={edition.date}>{date}</time><span>Jordan Hill</span></div>
      <div>
        <h3><Link href="/research/verse/">{edition.title}</Link></h3>
        <p>Can <em>record</em> take first-syllable stress and rhyme with <em>chord</em>? Two dictionary lookups say yes. A check that asks for one pronunciation satisfying both conditions says no.</p>
        <Links links={[{ label: 'Paper details', href: '/research/verse/' }, paper, introduction]} />
      </div>
    </article>
  </section>
}
