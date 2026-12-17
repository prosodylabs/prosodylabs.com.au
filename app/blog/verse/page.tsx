import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { Links } from '@/components/links'
import { VerseFigure } from '@/components/verse-figure'
import { desk, verseAccess, verseRepo, wiki } from '@/lib/research'

export const metadata = {
  title: 'What a Checker Can Settle',
  description: 'A companion essay to Verse—arguing for a Lean-inspired typed verification core against AI slop across code, text, and speech, checked prospectively against its own 31-rule Verse specification.',
}

const sectionMeta = [
  { heading: null },
  { heading: 'Blame attribution, stand-off spans, and Prospero’s line breaks' },
  { heading: 'Corpus silence is not a rule contradiction' },
  { heading: 'Dissenting observers and the neural codec between them' },
  { heading: 'Closed-option judges, SHA-256 receipts, and the 19-word shortcut' },
  { heading: 'Checking this post with Verse—and where formal checking stops' },
]

function loadVerifiedEssay() {
  const filePath = path.join(process.cwd(), 'public/examples/blog/what-a-checker-can-settle.verse')
  const raw = fs.readFileSync(filePath, 'utf-8')
  const [header, body] = raw.split('\n---\n')
  const stanzas = body
    .trim()
    .split(/\n\n+/)
    .map(block => block.split('\n').map(line => line.trim()).filter(Boolean))
  return { spec: header.trim(), stanzas }
}

export default function VerseBlogPost() {
  const { spec, stanzas } = loadVerifiedEssay()

  return <article className="reader publication">
    <p className="eyebrow">
      <Link prefetch={false} href="/research/verse/">← Research</Link> · Essay · 16 December 2026
    </p>
    <h1>What a Checker Can Settle</h1>
    <p className="lead">
      Why verifiable evaluation against AI slop across softer coding tasks, prose, historical corpora, and spoken prosody calls for something like Lean for style—separating a small Lean 4 core from training heuristics, empirical lookups, and neural judges, illustrated through Shakespeare, Xenophon, and this essay’s own prospective Verse contract.
    </p>
    <dl className="metadata">
      <dt>Author</dt><dd>Jordan Hill</dd>
      <dt>Date</dt><dd><time dateTime="2026-12-16">16 December 2026</time></dd>
      <dt>Affiliation</dt><dd>The University of Western Australia / Prosody Labs</dd>
      <dt>Verified</dt><dd><code>verse check</code> · 31/31 rules · <code>QED</code> (prospective spec commit <code>4efb067</code>)</dd>
      <dt>Core</dt><dd>Pure Verse v0.3 · Lean 4.14.0 (36 public theorems, 3 private lemmas)</dd>
    </dl>
    <Links links={[
      { label: 'NeurIPS-style Paper', href: '/research/verse/' },
      { label: 'Pure Verse v0.3', href: '/verse/' },
      { label: 'GitHub', href: verseRepo },
      { label: 'Reading Desk', href: desk },
    ]} />
    <p className="note">{verseAccess}</p>

    {stanzas.map((paragraphs, idx) => (
      <section key={idx} aria-label={sectionMeta[idx]?.heading ?? 'Introduction'}>
        {sectionMeta[idx]?.heading && <h2>{sectionMeta[idx].heading}</h2>}

        {idx === 0 && (
          <blockquote cite="William Shakespeare, Hamlet, III.1.56">
            “To be, or not to be, that is the question:” — Shakespeare, <em>Hamlet</em>, III.1.56 (First Folio)
          </blockquote>
        )}

        {idx === 1 && (
          <blockquote cite="William Shakespeare, The Tempest, IV.1.156-158">
            “We are such stuff / As dreams are made on, and our little life / Is rounded with a sleep.” — Shakespeare, <em>The Tempest</em>, IV.1.156–158
          </blockquote>
        )}

        {idx === 4 && (
          <blockquote cite="William Shakespeare, Hamlet, I.5.91, 110-112">
            “Adieu, adieu, adieu! Remember me.” … “Now to my word: / It is ‘Adieu, adieu! remember me.’ / I have sworn’t.” — Shakespeare, <em>Hamlet</em>, I.5.91, 110–112
          </blockquote>
        )}

        {paragraphs.map((paragraph, pIdx) => (
          <p key={`${idx}-${pIdx}`}>{paragraph}</p>
        ))}

        {idx === 1 && <VerseFigure />}
      </section>
    ))}

    <h2>Replay the contract and Shakespeare fixtures</h2>
    <p>
      Every paragraph above is loaded directly from the checked{' '}
      <a href="/examples/blog/what-a-checker-can-settle.verse" download><code>what-a-checker-can-settle.verse</code></a>{' '}
      artefact so the published text cannot drift from its formal specification. The 31-rule structural header was frozen prospectively in{' '}
      <a href="/examples/blog/prospective-spec.verse" download><code>prospective-spec.verse</code></a>{' '}
      at commit <code>4efb067</code> before drafting began.
    </p>

    <details>
      <summary>Inspect the 31-rule prospective Verse specification (31/31 passed · QED)</summary>
      <pre><code>{spec}</code></pre>
    </details>

    <pre><code>{`# 1. Verify this blog post's 22 paragraphs against its prospective 31-rule contract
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
      <li><a href="/examples/blog/what-a-checker-can-settle.verse" download><code>what-a-checker-can-settle.verse</code></a> — full self-checking essay (31/31 rules, <code>QED</code>)</li>
      <li><a href="/examples/blog/prospective-spec.verse" download><code>prospective-spec.verse</code></a> — prospectively frozen header (commit <code>4efb067</code>)</li>
      <li><a href="/examples/core/tempest_pair.json" download><code>tempest_pair.json</code></a> — <em>The Tempest</em> IV.1.156–158 paired line-break payload</li>
      <li><a href="/examples/core/hamlet_observer_dissent.json" download><code>hamlet_observer_dissent.json</code></a> — <em>Hamlet</em> III.1.56 observer record</li>
      <li><a href="/examples/core/hamlet_laya_spec.json" download><code>hamlet_laya_spec.json</code></a>, <a href="/examples/core/hamlet_laya_receipt.json" download><code>hamlet_laya_receipt.json</code></a>, <a href="/examples/core/hamlet_command.txt" download><code>hamlet_command.txt</code></a> — <em>Hamlet</em> I.5.91 blinded judge replay</li>
      <li><Link prefetch={false} href="/research/verse/">Research page &amp; BibTeX</Link> · <a href={wiki}>RLVR Consumer Wiki</a></li>
    </ul>
  </article>
}
