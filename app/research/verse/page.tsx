import { Links } from '@/components/links'
import { edition, introduction, paper, examples } from '@/lib/edition'

export const metadata = { title: edition?.title ?? 'Verse' }

export default function Publication() {
  if (!edition) return <article className="reader"><h1>Verse</h1><p>This build does not include the manuscript.</p><Links links={[{ label: 'Research programme', href: '/verse/' }]} /></article>
  const { title, date, abstract, revisions } = edition
  return <article className="reader publication">
    <p className="eyebrow">Research / Working paper</p>
    <h1>{title}</h1>
    <dl className="metadata">
      <dt>Author</dt><dd>Jordan Hill, The University of Western Australia</dd>
      <dt>Revision</dt><dd>{date} · <code>{revisions.paper.slice(0, 7)}</code></dd>
    </dl>
    <Links links={[paper, introduction, examples]} />
    <p className="note">The Lean examples require VerseCore. The repository is private during review. You can try both exercises in the interactive article without installing anything.</p>
    <h2>Abstract</h2>
    <p>{abstract}</p>
    <h2>Cite this version</h2>
    <pre><code>{`@unpublished{hill${date.slice(0, 4)}verse,
  author = {Hill, Jordan},
  title  = {{${title}}},
  year   = {${date.slice(0, 4)}},
  note   = {Working paper, revision ${revisions.paper.slice(0, 7)}}
}`}</code></pre>
    <Links links={[{ label: 'About Verse', href: '/verse/' }, { label: 'All research', href: '/research/' }]} />
  </article>
}
