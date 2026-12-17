import Link from 'next/link'
import { Links } from '@/components/links'
import { desk, verseAccess, verseRepo, wiki } from '@/lib/research'

export const metadata = {
  title: 'Pure Verse v0.3',
  description: 'A verification language for soft constraints in text, speech, and code, with a core in Lean 4.14.0 (10 verified modules).',
}

export default function Verse() {
  return <article className="reader">
    <p className="eyebrow">Pure Verse · v0.3 · Lean 4.14.0 (10 verified modules)</p>
    <h1>Verse</h1>
    <p className="lead">Verse is a verification language for soft constraints in text, speech, and code. Its Lean 4 core distinguishes formal rules from empirical evidence and the judgements of readers, listeners, and reviewers.</p>
    <Links links={[
      { label: 'Blog post', href: '/blog/verse/' },
      { label: 'Paper', href: '/research/verse/' },
      { label: 'GitHub', href: verseRepo },
      { label: 'Documentation Wiki', href: wiki },
      { label: 'Reading Desk', href: desk },
    ]} />
    <p className="note">{verseAccess}</p>

    <h2>What can a checker settle?</h2>
    <p>Consider Prospero’s eighteen words in Shakespeare’s <em>The Tempest</em> (IV.1.156–158): “We are such stuff as dreams are made on, and our little life is rounded with a sleep.” A formal checker can verify whether two declared Folio line breaks land verbatim after <em>stuff</em> and <em>life</em>. Whether a speaker pauses before <em>that</em> in <em>Hamlet</em>’s “To be, or not to be, that is the question:” requires a recording. Whether “Remember me” acts as a direct command or a quoted watchword in <em>Hamlet</em> (I.5) calls for a rubric-bound semantic judge.</p>
    <p>Pure Verse keeps these questions separate. The compiled Lean 4 core has no training loop, no repetition caps, and no reward shaping. Reinforcement learning with verifiable rewards (RLVR) is an external consumer of its verdicts, outside the language. For the full story—written and checked prospectively with Verse itself—read the <Link prefetch={false} href="/blog/verse/">companion blog post</Link>.</p>

    <h2>Core primitives</h2>
    <h3>Stand-off spans</h3>
    <p>Mark tokens and quotation intervals without mutating the underlying source. Unquoted projections keep what an author asserts separate from what the author quotes.</p>
    <h3>Reflection-verified paired edits</h3>
    <p>Bind a declared edit plan to two verbatim rendered outputs. Lean 4 proves full soundness and completeness between the compiled pair checker and its relational specification.</p>
    <h3>Monotone Empirical Backbones</h3>
    <p>Pin the corpus table and register-scoped grammar rules behind a claim. Five ordered warrant grades (Multi-Work Attest, Single-Work Attest, Scoped Attest, Grammar Analogy, Unattested) describe how well the evidence supports a claim. Citation errors and grammatical contradictions fail separately. Lean proves that adding corpus records or non-contradicting grammar rules cannot lower the grade of an uncited claim.</p>
    <h3>Observers</h3>
    <p>Evaluate contextual compatibility per attributed listener or editor. When two qualified listeners disagree on a medial break in <em>Hamlet</em> (III.1.56), provenance-graded corroboration preserves their dissent: the panel verdict is <code>contested</code>, even if a majority agrees with one listener. A listener who made no report remains unassessed.</p>
    <h3>Typed Judges &amp; Trust Tiers</h3>
    <p>An optional Judge extension validates externally produced closed-option receipts in two phases: Phase 1 checks canonical 64-hex SHA-256 forward and swapped-order digests before Phase 2 checks abstention, conformal singleton sets, confidence floors, and swap agreement. Every result carries a typed trust tier (Pure Formal, Empirical, or Judged), and Lean 4 proves universally that composing a judged claim never elevates back to Pure Formal.</p>

    <h2>CLI quick start (Shakespeare fixtures)</h2>
    <p>With Verse v0.3 installed and its Lean 4.14.0 binary built, download and verify the <a href="/examples/core/tempest_pair.json" download><em>Tempest</em> paired line-break fixture</a> (Folio breaks after <em>stuff</em> and <em>life</em>):</p>
    <pre><code>verse core check --input tempest_pair.json</code></pre>
    <p>Move the second rendered break back to the clause boundary after <em>on,</em> without changing the plan: every word still matches and <em>on,</em> is an admissible site on its own, yet the check fails because the output contradicts the declared plan.</p>
    <p>To check an observer record on <em>Hamlet</em> (III.1.56), run the <a href="/examples/core/hamlet_observer_dissent.json" download>observer dissent fixture</a>:</p>
    <pre><code>verse core check --input hamlet_observer_dissent.json</code></pre>
    <p>For a blinded judged claim on the Ghost’s imperative in <em>Hamlet</em> (I.5.91), replay the <a href="/examples/core/hamlet_laya_spec.json" download>specification</a>, <a href="/examples/core/hamlet_laya_receipt.json" download>receipt</a>, and <a href="/examples/core/hamlet_command.txt" download>passage</a> directly through Lean 4:</p>
    <pre><code>{`verse judge verify --lean \\
  --spec hamlet_laya_spec.json \\
  --receipt hamlet_laya_receipt.json \\
  --text-file hamlet_command.txt`}</code></pre>
  </article>
}
