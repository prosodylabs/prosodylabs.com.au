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

// Present only when the checked, standalone article is included in this export.
export function Blog() {
  if (!process.env.ARTICLE_META) return null
  const { title, author, subtitle } = JSON.parse(process.env.ARTICLE_META)
  return <section className="instruments">
    <div className="section-heading"><h2>From the blog</h2></div>
    <article className="entry">
      <div className="byline"><span className="eyebrow">Interactive essay</span><span>{author}</span></div>
      <div>
        <h3><a href="/blog/verse/">{title} <Arrow /></a></h3>
        <p>{subtitle}</p>
        <div className="actions"><a className="action" href="/blog/verse/">Read and try the examples <Arrow /></a></div>
      </div>
    </article>
  </section>
}
