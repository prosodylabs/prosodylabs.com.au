import { Links } from '@/components/links'
import { github } from '@/lib/research'
import Link from 'next/link'

export const metadata = { title: 'About' }

export default function About() {
  return <article className="reader">
    <h1>About</h1>
    <p className="lead">Prosody Labs is an independent research laboratory in Perth, Western Australia.</p>
    <p>Jordan Hill, our founder, is a PhD candidate in Artificial Intelligence at The University of Western Australia. His research draws on philosophy, computer science and linguistics.</p>
    <h2>What we study</h2>
    <p>We study how people convey meaning in speech and writing. In <Link href="/research/wren/">Wren</Link> we investigate how a language model can reconsider an interpretation. In <Link href="/research/mimir/">Mimir</Link> we ask which details of a voice survive compression. <Link href="/verse/">Verse</Link> gives us a way to say precisely what we have checked in either case.</p>
    <p>Some of our work is easier to try than to describe. <a href="/mochi/">Mochi</a> is a little resonator that moves to the sounds around you. The <a href="/mochi/?demo">conversation demo</a> runs separately and requires sign-in.</p>
    <h2>Contact</h2>
    <Links links={[
      { label: 'jordan@prosodylabs.com.au', href: 'mailto:jordan@prosodylabs.com.au' },
      { label: 'Prosody Labs on GitHub', href: github },
    ]} />
  </article>
}
