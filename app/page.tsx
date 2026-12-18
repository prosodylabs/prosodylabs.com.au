import { Blog, Programmes } from '@/components/ledger'
import { Action, Arrow } from '@/components/links'
import { Resonator } from '@/components/resonator'
import { freehand } from '@/lib/research'

const instruments = [
  { name: 'Mochi', href: '/mochi/', copy: 'The lab’s first inkling: a hand-drawn resonator that moves locally in your browser to sound from your microphone. A separate conversational demo requires sign-in.' },
  { name: 'FreeHand', href: freehand, copy: 'A fork of Microsoft’s minimal agent harness, maintained on GitHub. The model works through a single Bash tool and manages its own context.' },
]

export default function Home() {
  return <>
    <section className="intro">
      <div>
        <h1>Prosody Labs</h1>
        <p>An independent research laboratory in Perth, Western Australia. In speech and writing, meaning unfolds in time: a brief pause or shift in stress can reverse what the bare words seem to say, and a difficult problem may call for repeated updates to a model’s internal state before it answers. The lab studies neural speech coding, recurrent language models and what claims about language can be verified formally.</p>
      </div>
      <Resonator />
    </section>
    <section>
      <div className="section-heading"><h2>Research</h2><Action href="/research/" label="All research" /></div>
      <Programmes />
    </section>
    <Blog />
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
