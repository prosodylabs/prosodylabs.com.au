import { Blog, Programmes } from '@/components/ledger'
import { Action, Arrow } from '@/components/links'
import { Resonator } from '@/components/resonator'
import { freehand } from '@/lib/research'

const instruments = [
  { name: 'Mochi', href: '/mochi/', copy: 'Our first inkling. With your permission, Mochi moves to the sounds your microphone picks up. The audio stays in your browser.' },
  { name: 'FreeHand', href: freehand, copy: 'Our fork of Microsoft’s minimal agent harness. The model works through a single Bash tool and manages its own context.' },
]

export default function Home() {
  return <>
    <section className="intro">
      <div>
        <h1>Prosody Labs</h1>
        <p>We’re an independent research laboratory in Perth, Western Australia. A pause or a shift in stress can change what we mean without changing a word. We study how machines might pick up on such differences and how to tell whether they have.</p>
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
