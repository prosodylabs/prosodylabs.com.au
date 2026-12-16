import { Links } from '@/components/links'
import { github } from '@/lib/research'
import Link from 'next/link'

export const metadata = { title: 'About' }

export default function About() {
  return <article className="reader">
    <h1>About</h1>
    <p className="lead">Prosody Labs is an independent research laboratory in Perth, Western Australia.</p>
    <p>Jordan Hill, our founder, is a PhD candidate in Artificial Intelligence at The University of Western Australia. His research draws on philosophy, computer science and linguistics.</p>
    <h2>Research areas</h2>
    <h3>Formal Verification &amp; Language</h3>
    <p>Which claims about a text can we check exactly? <Link prefetch={false} href="/verse/">Verse</Link> separates those claims from ones that depend on a particular corpus, performance or reader.</p>
    <h3>Prosodic Speech &amp; Companions</h3>
    <p>We study how rhythm, stress and timing shape a spoken exchange. <Link prefetch={false} href="/mochi/">Mochi</Link>, our first inkling, explores how a companion can respond to sound without speaking.</p>
    <h3>Non-Linear Recurrent Architectures</h3>
    <p>We investigate how recurrent systems carry information through time, and how their internal state changes as they encounter a sequence of sounds or words.</p>
    <h2>Contact</h2>
    <Links links={[
      { label: 'jordan@prosodylabs.com.au', href: 'mailto:jordan@prosodylabs.com.au' },
      { label: 'Prosody Labs on GitHub', href: github },
    ]} />
  </article>
}
