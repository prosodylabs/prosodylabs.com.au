import { Programmes, Publications } from '@/components/ledger'
import { Action, Arrow } from '@/components/links'
import { Resonator } from '@/components/resonator'
import { freehand } from '@/lib/research'
import { edition, introduction } from '@/lib/edition'

const instruments = [
  { name: 'Mochi', href: '/mochi/', copy: 'Meet our first inkling. Turn on your microphone and watch how Mochi moves to the sounds around you.' },
  { name: 'Verse', href: edition ? introduction.href : '/verse/', copy: edition ? 'Move a line break in Shakespeare and check the result against a director’s instructions.' : 'See how to check the wording and line breaks of a rehearsal script using Lean.' },
  { name: 'FreeHand', href: freehand, copy: 'Our fork of Microsoft’s minimal agent harness. The model has one tool, Bash, and manages its own context.' },
]

export default function Home() {
  return <>
    <section className="intro">
      <div>
        <h1>Prosody Labs</h1>
        <p>We’re an independent research laboratory in Perth, Western Australia. We study how people convey meaning through the words they choose and the way they say them, and how machines might do the same.</p>
      </div>
      <Resonator />
    </section>
    <section>
      <div className="section-heading"><h2>Research</h2><Action href="/research/" label="All research" /></div>
      <Programmes />
    </section>
    <Publications />
    <section className="instruments">
      <div className="section-heading"><h2>Software &amp; experiments</h2></div>
      <div className="instrument-list">
        {instruments.map(({ name, href, copy }) => <a key={name} href={href}>
          <h3>{name} <Arrow external={href.startsWith('https:')} /></h3>
          <p>{copy}</p>
        </a>)}
      </div>
    </section>
  </>
}
