import { Links } from '@/components/links'
import { edition, examples, introduction, paper } from '@/lib/edition'

export const metadata = {
  title: 'Verse',
  description: 'A proposed standard and Lean 4 framework for specifying and verifying claims about language.',
}

export default function Verse() {
  return <article className="reader">
    <p className="eyebrow">Research / Formal verification</p>
    <h1>Verse</h1>
    <p className="lead">Ask an actor to pause after <em>not</em>. You can check the line break in the rehearsal script before anyone speaks. How would you check the pause?</p>
    <p>Verse is a proposed standard for verifying claims about language, implemented in Lean 4. It lets you write down what you asked for, what someone did and what evidence would settle the question.</p>
    {edition && <Links links={[introduction, { label: 'About the paper', href: '/research/verse/' }, paper]} />}
    <h2>One line, three questions</h2>
    <blockquote>To be or not<br />to be</blockquote>
    <h3>Is the break in the right place?</h3>
    <p>Count the words before the break. There are four, and the fourth is <em>not</em>. A formal check can also establish that no words were added or lost.</p>
    <h3>Did the actor pause?</h3>
    <p>Now we need a recording and a rule for what counts as a pause. If we change the minimum duration, the same performance may give a different answer. The result depends on that measurement.</p>
    <h3>Did the pause sound hesitant?</h3>
    <p>One listener might hear hesitation and another defiance. We can check that each heard the right clip and answered the same question. That doesn’t prove that either interpretation is correct.</p>
    {edition && <p><a href="/blog/verse/#allow">Try changing the line break</a> in the rehearsal exercise. The results for each setting were computed in Lean when we built the article.</p>}
    <h2>Run the examples</h2>
    <p>The Verse repository is private during review. <a href="mailto:jordan@prosodylabs.com.au?subject=Verse">Request access or send us a counterexample</a>. If you already have the tools, these examples use the Verse CLI and Lean 4.14.0.</p>
    {edition && <Links links={[examples, { label: 'Article PDF', href: '/editions/verse/blog.pdf' }, { label: 'Writing specification', href: '/editions/verse/prospective-spec.verse' }]} />}
    <h3>Check two copies of a passage</h3>
    <p>Download the <a href="/examples/core/tempest_pair.json" download><em>Tempest</em> example</a>. The plan calls for one copy to break after <em>stuff</em> and the other after <em>life</em>.</p>
    <pre><code>verse core check --input tempest_pair.json</code></pre>
    <p>Move the second break to the comma after <em>on</em> without changing the plan. The brief permits that break, but the copy no longer matches the plan. Run the check again to see it fail.</p>
    <h3>Check one listener’s report</h3>
    <p>The <a href="/examples/core/hamlet_observer_dissent.json" download>observer record</a> for Listener A supports a divided reading. This command checks one report, not a consensus.</p>
    <pre><code>verse core check --input hamlet_observer_dissent.json</code></pre>
    <h3>Replay a judgement</h3>
    <p>Did the Ghost issue a command? Download the <a href="/examples/core/hamlet_laya_spec.json" download>question</a>, <a href="/examples/core/hamlet_laya_receipt.json" download>receipt</a> and <a href="/examples/core/hamlet_command.txt" download>passage</a>. The checker verifies the recorded decision, including what happened when the options were reversed.</p>
    <pre><code>{`verse judge verify --lean \\
  --spec hamlet_laya_spec.json \\
  --receipt hamlet_laya_receipt.json \\
  --text-file hamlet_command.txt`}</code></pre>
    <Links links={[{ label: 'All research', href: '/research/' }, { label: 'Reading Desk (sign-in)', href: 'https://verse.prosodylabs.com.au/' }]} />
  </article>
}
