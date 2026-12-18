import { Links } from '@/components/links'
import { github } from '@/lib/research'
import Link from 'next/link'

export const metadata = { title: 'About' }

export default function About() {
  return <article className="reader">
    <h1>About</h1>
    <p className="lead">Prosody Labs is an independent research laboratory in Perth, Western Australia, founded by Jordan Hill.</p>
    <p>Jordan is a PhD candidate in Artificial Intelligence at The University of Western Australia, where his work draws on philosophy, computer science and linguistics. The lab is independent of the university.</p>
    <h2>Why prosody</h2>
    <p>In linguistics and poetry, prosody names the rhythm, stress, pitch and pause structure through which words unfold in time. Those temporal features are often the first things stripped away when speech is reduced to text or when language systems are judged solely on surface strings.</p>
    <p>In <Link href="/research/wren/">Wren</Link>, the lab studies language models with a recurrent core that updates hidden states across repeated passes, asking when extra internal steps help under a matched compute budget. In <Link href="/research/mimir/">Mimir</Link>, a neural audio codec programme examines which cues of pitch, timing and emphasis survive compression, and how acoustic measurements compare with what listeners report hearing.</p>
    <p>We also use Lean, a proof assistant, to make precise which claims about language we can verify. We can check that a script marks a pause after a particular word. To find out whether the actor paused, we need the performance.</p>
    <h2>Experiments and software</h2>
    <p><a href="/mochi/">Mochi</a> is a hand-drawn resonator and the lab’s first inkling: it responds locally in your browser to sound from your microphone, keeping audio on your device without calling an AI model. A separate <a href="/mochi/?demo">conversational demo</a> runs on its own service and requires sign-in. FreeHand, our fork of Microsoft’s minimal agent harness, is on GitHub.</p>
    <h2>Contact</h2>
    <Links links={[
      { label: 'jordan@prosodylabs.com.au', href: 'mailto:jordan@prosodylabs.com.au' },
      { label: 'Prosody Labs on GitHub', href: github },
    ]} />
  </article>
}
