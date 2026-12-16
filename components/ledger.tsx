import Link from 'next/link'
import { monthYear, research } from '@/lib/research'
import { Links } from './links'

export function Ledger({ index = false }: { index?: boolean }) {
  const Title = index ? 'h2' : 'h3'
  return <div className="ledger">
    {research.map(entry => {
      const software = 'repository' in entry
      const href = software ? entry.repository : `/research/${entry.slug}/`
      return <article key={href} className="entry">
        <div className="byline">
          <time dateTime={entry.date}>{monthYear(entry.date, 'short')}</time>
          <span>{entry.author}</span>
        </div>
        <div>
          <Title><Link prefetch={false} href={href}>{entry.title}</Link></Title>
          {index && software ? <>
            <p>Prosody Labs’ fork of Microsoft’s agent harness. From the GitHub description:</p>
            <blockquote cite={href}>{entry.description}</blockquote>
          </> : <p>{entry.summary}</p>}
          <Links links={entry.links} />
        </div>
      </article>
    })}
  </div>
}
