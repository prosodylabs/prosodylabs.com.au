import { notFound } from 'next/navigation'
import Link from 'next/link'
import { publications, monthYear } from '@/lib/research'
import { Links } from '@/components/links'
import { VerseFigure } from '@/components/verse-figure'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return publications.map(({ slug }) => ({ slug }))
}

async function publication({ params }: Props) {
  const { slug } = await params
  return publications.find(paper => paper.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const { title, author, summary } = await publication(props)
  return { title, authors: [{ name: author }], description: summary }
}

export default async function Publication(props: Props) {
  const paper = await publication(props)
  return <article className="reader publication">
    <p className="eyebrow"><Link prefetch={false} href="/research/">← Research</Link></p>
    <h1>{paper.title}</h1>
    <dl className="metadata">
      <dt>Author</dt><dd>{paper.author}</dd>
      <dt>Date</dt><dd><time dateTime={paper.date}>{monthYear(paper.date)}</time></dd>
      <dt>Affiliation</dt><dd>{paper.affiliation}</dd>
      <dt>Status</dt><dd>{paper.status}</dd>
      <dt>Licence</dt><dd>{paper.licence}</dd>
    </dl>
    <Links links={paper.resources} />
    {paper.forthcoming && <p className="note">{paper.forthcoming}</p>}
    {paper.access && <p className="note">{paper.access}</p>}
    <h2>Abstract</h2>
    <p>{paper.abstract}</p>
    <h2>Contributions</h2>
    <ul>{paper.contributions.map(item => <li key={item}>{item}</li>)}</ul>
    {paper.figure === 'verse' && <VerseFigure />}
    <h2>How to cite</h2>
    <pre aria-label="BibTeX citation"><code>{paper.bibtex}</code></pre>
  </article>
}
