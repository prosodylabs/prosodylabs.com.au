import { Links } from '@/components/links'
import { github } from '@/lib/research'
import Link from 'next/link'

export const metadata = { title: 'About' }

export default function About() {
  return <article className="reader">
    <h1>About</h1>
    <p className="lead">Prosody Labs is an independent research laboratory in Perth, Western Australia, founded by Jordan Hill.</p>
    <p>Jordan is a PhD candidate in Artificial Intelligence at The University of Western Australia, where his work draws on philosophy, computer science and linguistics. Prosody Labs operates independently of the university as a home for research, software and interactive experiments around language and speech.</p>
    <h2>Why prosody</h2>
    <p>In linguistics and poetry, prosody names the rhythm, stress, pitch and pause structure through which words unfold in time. Those temporal features are often the first things stripped away when speech is reduced to text or when language systems are judged solely on surface strings.</p>
    <p>In <Link href="/research/wren/">Wren</Link>, the lab studies language models with a recurrent core that updates hidden states across repeated passes, asking when extra internal steps help under a matched compute budget. In <Link href="/research/mimir/">Mimir</Link>, a neural audio codec programme examines which cues of pitch, timing and emphasis survive compression, and how acoustic measurements compare with what listeners report hearing. Alongside both, Prosody Labs investigates formal verification of claims about language in Lean — separating properties of a text or specification that a checker can settle mechanically from questions that rest on measurement or human judgement.</p>
    <h2>Experiments and software</h2>
    <p>The lab also maintains small browser experiments and software utilities. <a href="/mochi/">Mochi</a> is a hand-drawn resonator and the lab’s first inkling: it responds locally in your browser to sound from your microphone, keeping audio on your device without calling an AI model. A separate <a href="/mochi/?demo">conversational demo</a> runs on its own service and requires sign-in. A fork of Microsoft’s minimal FreeHand agent harness is hosted on GitHub.</p>
    <h2>Contact</h2>
    <Links links={[
      { label: 'jordan@prosodylabs.com.au', href: 'mailto:jordan@prosodylabs.com.au' },
      { label: 'Prosody Labs on GitHub', href: github },
    ]} />
  </article>
}
