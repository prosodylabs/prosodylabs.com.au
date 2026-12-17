import fs from 'node:fs'
import path from 'node:path'
import { Fragment, type ReactNode } from 'react'
import Link from 'next/link'
import { Links } from '@/components/links'
import { VerseFigure } from '@/components/verse-figure'
import { desk, verseAccess, verseRepo, wiki } from '@/lib/research'

export const metadata = {
  title: 'What a Checker Can Settle',
  description: 'What Verse can check across text, speech, and code, illustrated by a 34-rule prospective Verse specification for this essay.',
}

type EssaySection = {
  heading: string | null
  epigraph?: string
  demos?: Record<number, string[]> // Code blocks following each zero-based paragraph.
}

const sectionMeta: EssaySection[] = [
  {
    heading: null,
    epigraph: '“To be, or not to be, that is the question:” — Shakespeare, *Hamlet*, III.1.56 (First Folio)',
  },
  {
    heading: 'Declaring breaks and checking edit plans',
    demos: {
      0: [
        `theorem wordsworth_westminster_bridge :
lines 14
...
opening_foot 6 spondee
opening_foot 10 pyrrhic
break 9 base=(opening_foot iamb) on [3, 5, 12, 14] with=(opening_foot trochee "Never")
caesura 5 after morning
caesura 13 after God
---
Earth has not any thing to show more fair:
...
Never did sun more beautifully steep
In his first splendour, valley, rock, or hill;`,
        `$ verse check corpus/english/wordsworth_westminster_bridge.verse
✓ wordsworth_westminster_bridge  —  14/14 passed
#status: QED (score=1.000)
#axioms: [cmudict, cmudict_norm, structural]`,
      ],
      1: [`<verse>
A: break after 4 "stuff"
B: break after 13 "life"
</verse>
We are such stuff
as dreams are made on, and our little life is rounded with a sleep.

We are such stuff as dreams are made on, and our little life
is rounded with a sleep.`],
    },
  },
  {
    heading: 'Plug-and-play evidence: corpora, codebases, and speech codecs',
    demos: {
      0: [String.raw`$ verse core check-frame --backbone attic_greek_pilot \
    --register attic_prose --lemma eran --frame takes_genitive \
    --locus Xen.Symp.8.29 --floor multi_attest
{"ok":true,"op":"check_frame","passed":true,
 "trust_tier":{"grade":"multi_attest","kind":"empirical"},
 "verdict":{"grade":"multi_attest","kind":"warranted"}}`],
    },
  },
  {
    heading: 'Dissenting readers, audited judges, and prompt shortcuts',
    epigraph: '“Adieu, adieu, adieu! Remember me.” … “Now to my word: / It is ‘Adieu, adieu! remember me.’ / I have sworn’t.” — Shakespeare, *Hamlet*, I.5.91, 110–112',
  },
  {
    heading: 'Checking this post with Verse — and what remains open',
    demos: {
      0: [`lines 16
stanzas [3, 4, 3, 3, 3]
sites duplicate count 0
sites opening:2 count 2
sites mark:! count 0
sites mark:? count 1
sites mark:? avoid line:final
sites word:wordsworth before word:prospero
sites word:prospero before word:xenophon
sites word:xenophon before word:mimi
sites word:mimi before word:laya
sites word:laya before word:prospectively`],
    },
  },
]

function renderInlineMarkdown(text: string): ReactNode[] {
  const markup = /\[([^\]]+)\]\((https:\/\/[^\s)]+|prospective-spec\.verse)\)|`([^`]+)`|\*([^*]+)\*/g
  const nodes: ReactNode[] = []
  let start = 0
  for (const match of text.matchAll(markup)) {
    const [token, label, href, code, italic] = match
    const at = match.index
    nodes.push(text.slice(start, at))
    if (label) {
      const url = href === 'prospective-spec.verse' ? '/examples/blog/prospective-spec.verse' : href
      nodes.push(<a key={at} href={url}>{renderInlineMarkdown(label)}</a>)
    } else if (code) {
      nodes.push(<code key={at}>{code}</code>)
    } else {
      nodes.push(<em key={at}>{italic}</em>)
    }
    start = at + token.length
  }
  nodes.push(text.slice(start))
  return nodes
}

function loadVerifiedEssay() {
  const filePath = path.join(process.cwd(), 'public/examples/blog/what-a-checker-can-settle.verse')
  const raw = fs.readFileSync(filePath, 'utf-8')
  const [header, body] = raw.split('\n---\n')
  const stanzas = body
    .trim()
    .split(/\n\n+/)
    .map(block => block.split('\n'))
  return { spec: header.trim(), stanzas }
}

export default function VerseBlogPost() {
  const { spec, stanzas } = loadVerifiedEssay()

  return <article className="reader publication">
    <p className="eyebrow">
      <Link prefetch={false} href="/research/verse/">← Research</Link> · Essay · 17 December 2026
    </p>
    <h1>What a Checker Can Settle</h1>
    <dl className="metadata">
      <dt>Author</dt><dd>Jordan Hill</dd>
      <dt>Date</dt><dd><time dateTime="2026-12-17">17 December 2026</time></dd>
      <dt>Affiliation</dt><dd>The University of Western Australia / Prosody Labs</dd>
      <dt>Verified</dt><dd><code>verse check</code> · 34/34 rules · <code>QED</code> (prospective spec commit <code>d3d9efa</code>)</dd>
      <dt>Core</dt><dd>Pure Verse · Lean 4.14.0 (10 verified modules)</dd>
    </dl>
    <Links links={[
      { label: 'NeurIPS-style Paper', href: '/research/verse/' },
      { label: 'Pure Verse v0.3', href: '/verse/' },
      { label: 'GitHub', href: verseRepo },
      { label: 'Reading Desk', href: desk },
    ]} />
    <p className="note">{verseAccess}</p>

    {stanzas.map((paragraphs, idx) => {
      const { heading, epigraph, demos } = sectionMeta[idx]
      return (
        <section key={idx} aria-label={heading ?? 'Introduction'}>
          {heading && <h2>{heading}</h2>}
          {epigraph && <blockquote>{renderInlineMarkdown(epigraph)}</blockquote>}
          {paragraphs.map((paragraph, pIdx) => (
            <Fragment key={pIdx}>
              <p>{renderInlineMarkdown(paragraph)}</p>
              {demos?.[pIdx]?.map((demo, i) => <pre key={i}><code>{demo}</code></pre>)}
            </Fragment>
          ))}
          {idx === 1 && <VerseFigure />}
        </section>
      )
    })}

    <h2>Replay the contract and Shakespeare fixtures</h2>
    <p>
      The 16 prose paragraphs above are loaded directly from the checked{' '}
      <a href="/examples/blog/what-a-checker-can-settle.verse" download><code>what-a-checker-can-settle.verse</code></a>{' '}
      artefact so the published text cannot drift from its formal specification. The 34-rule structural header was frozen prospectively in{' '}
      <a href="/examples/blog/prospective-spec.verse" download><code>prospective-spec.verse</code></a>{' '}
      at commit <code>d3d9efa</code> before drafting began.
    </p>

    <details>
      <summary>Inspect the 34-rule prospective Verse specification (34/34 passed · QED)</summary>
      <pre><code>{spec}</code></pre>
    </details>

    <pre><code>{`# 1. Verify this blog post's 16 prose paragraphs against its prospective 34-rule contract
verse check what-a-checker-can-settle.verse

# 2. Verify Prospero's Folio paired line breaks in Lean 4.14.0 (Pure Formal)
verse core check --input tempest_pair.json

# 3. Verify Listener A's reading of Hamlet III.1.56 without collapsing dissent
verse core check --input hamlet_observer_dissent.json

# 4. Replay the blinded SHA-256 judge receipt on Hamlet I.5.91 through Lean 4
verse judge verify --lean \\
  --spec hamlet_laya_spec.json \\
  --receipt hamlet_laya_receipt.json \\
  --text-file hamlet_command.txt`}</code></pre>

    <ul>
      <li><a href="/examples/blog/what-a-checker-can-settle.verse" download><code>what-a-checker-can-settle.verse</code></a> — full self-checking essay (34/34 rules, <code>QED</code>)</li>
      <li><a href="/examples/blog/prospective-spec.verse" download><code>prospective-spec.verse</code></a> — prospectively frozen header (commit <code>d3d9efa</code>)</li>
      <li><a href="/examples/core/tempest_pair.json" download><code>tempest_pair.json</code></a> — <em>The Tempest</em> IV.1.156–158 paired line-break payload</li>
      <li><a href="/examples/core/hamlet_observer_dissent.json" download><code>hamlet_observer_dissent.json</code></a> — <em>Hamlet</em> III.1.56 observer record</li>
      <li><a href="/examples/core/hamlet_laya_spec.json" download><code>hamlet_laya_spec.json</code></a>, <a href="/examples/core/hamlet_laya_receipt.json" download><code>hamlet_laya_receipt.json</code></a>, <a href="/examples/core/hamlet_command.txt" download><code>hamlet_command.txt</code></a> — <em>Hamlet</em> I.5.91 blinded judge replay</li>
      <li><Link prefetch={false} href="/research/verse/">Research page &amp; BibTeX</Link> · <a href={wiki}>RLVR Consumer Wiki</a></li>
    </ul>
  </article>
}
