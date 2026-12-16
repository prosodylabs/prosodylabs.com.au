import { Links } from '@/components/links'
import { desk, verseAccess, verseRepo, wiki } from '@/lib/research'

export const metadata = { title: 'Pure Verse v0.3', description: 'A formal verification language and Lean 4 checker for claims about texts, corpora and spoken prosody.' }

export default function Verse() {
  return <article className="reader">
    <p className="eyebrow">Pure Verse · v0.3</p>
    <h1>Verse</h1>
    <p className="lead">Verse is a formal verification language and a Lean 4 checker for claims in linguistics, literature, philology and spoken prosody.</p>
    <Links links={[
      { label: 'GitHub', href: verseRepo }, { label: 'Documentation Wiki', href: wiki },
      { label: 'Reading Desk', href: desk }, { label: 'Paper', href: '/research/verse/' },
    ]} />
    <p className="note">{verseAccess}</p>
    <h2>What can a checker settle?</h2>
    <p>Consider the line “Before nine the market stalls by the archway open their canvas awnings.” We can check whether a line break falls after <em>nine</em>. Whether a speaker pauses there calls for a recording. Whether the pause sounds hesitant may divide listeners.</p>
    <p>Pure Verse keeps these questions separate. The checker has no training loop. Reinforcement learning with verifiable rewards (RLVR) is one possible use of its results, outside the language.</p>
    <h2>Core primitives</h2>
    <h3>Stand-off spans</h3>
    <p>Mark a stretch of text without changing the source. Immutable spans and explicit quotation regions distinguish what an author says from what the author quotes.</p>
    <h3>Empirical Backbones</h3>
    <p>Pin the version of a corpus or other evidence used for a claim. Ordered grades of warrant distinguish a poorly attested construction from a grammatical contradiction.</p>
    <h3>Observers</h3>
    <p>Evaluate each reading in its observer’s context. Two listeners can mark different words as prominent in one recording, and the record preserves their disagreement.</p>
    <h3>Typed Judges</h3>
    <p>An optional Judge chooses among specified alternatives. A conformal prediction set can leave several answers open. Order-swap invariance requires that reversing the alternatives leave the judgement unchanged.</p>
    <h3>Trust tiers</h3>
    <p>Every result reports its dependencies as Pure Formal, Empirical or Judged. Reporting is monotonic: a conclusion that relies on a Judge remains Judged, however many formal steps follow.</p>
    <h2>CLI quick start</h2>
    <p>With Verse v0.3 installed and its Lean checker built, save the <a href="/examples/core/market_pair.json" download>market pair example</a> as <code>examples/core/market_pair.json</code>. Check the two breaks, after <em>nine</em> and <em>stalls</em>:</p>
    <pre><code>verse core check --input examples/core/market_pair.json</code></pre>
    <p className="note">The current CLI needs <code>--input</code> for a file. Without it, the checker reads standard input.</p>
    <p>Try moving the second break one word to the left without changing the plan. The words still match, but the check fails.</p>
    <p>For a judged claim, supply your saved specification, receipt and the original text to verify the result in Lean:</p>
    <pre><code>{`verse judge verify --lean \\
  --spec spec.json --receipt receipt.json \\
  --text-file reading.txt`}</code></pre>
  </article>
}
