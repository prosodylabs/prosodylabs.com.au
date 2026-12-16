import Link from 'next/link'
import { Ledger } from '@/components/ledger'
import { Action, Arrow } from '@/components/links'
import { Resonator } from '@/components/resonator'
import { freehand } from '@/lib/research'

const instruments = [
  { name: 'Verse', href: '/verse/', copy: 'Write and check claims about a text, a corpus or a spoken reading.' },
  { name: 'Mochi', href: '/mochi/', copy: 'Meet the first of the Inklings, a little resonator that moves to the sounds around you.' },
  { name: 'FreeHand', href: freehand, copy: 'A minimal agent harness with one Bash tool. Our fork of Microsoft’s FreeHand.' },
]

export default function Home() {
  return <>
    <section className="intro">
      <div>
        <h1>Prosody Labs</h1>
        <p>An independent research laboratory in Perth, Western Australia, working on formal verification for language and prosody, interactive voice companions, and non-linear recurrent architectures.</p>
      </div>
      <Resonator />
    </section>
    <section>
      <div className="section-heading">
        <h2>Research</h2>
        <Action href="/research/" label="All research" />
      </div>
      <Ledger />
    </section>
    <section className="instruments">
      <div className="section-heading"><h2>Instruments &amp; Open Software</h2></div>
      <div className="instrument-list">
        {instruments.map(({ name, href, copy }) => <Link prefetch={false} key={name} href={href}>
          <h3>{name} <Arrow external={href.startsWith('https:')} /></h3>
          <p>{copy}</p>
        </Link>)}
      </div>
    </section>
  </>
}
