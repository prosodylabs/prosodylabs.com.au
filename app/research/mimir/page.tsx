import { Links } from '@/components/links'
export const metadata = { title: 'Mimir · Speech coding' }

export default function Mimir() {
  return <article className="reader">
    <p className="eyebrow">Research / Speech coding</p>
    <h1>Mimir</h1>
    <p className="lead">Say <em>you’re coming</em> as a question, then as an instruction. A transcript of the words alone loses the difference.</p>
    <p>Mimir is our neural audio codec. Its encoder turns a waveform into a sequence of codes. Its decoder tries to recover the sound from those codes. The fewer bits we allow it each second, the more it has to leave out.</p>
    <h2>Listening for the difference</h2>
    <p>Suppose the decoder recovers every word but moves the strongest emphasis from <em>you’re</em> to <em>coming</em>. A listener asked to write down what they heard might score both recordings equally well. Ask which part of the message the speaker is questioning and the answers may differ.</p>
    <p>We study what happens to pitch, timing and relative loudness as we change the amount of information the codec can keep. Comparing the original and reconstructed signals tells us what changed in the sound. Listening tests tell us which changes mattered to someone hearing it.</p>
    <h2>Mimir and Mimi</h2>
    <p>Our codec, Mimir, is distinct from Kyutai’s Mimi. The amplitude experiment in the Verse paper uses Kyutai’s published codec, not ours.</p>
    <Links links={[{ label: 'Verse', href: '/verse/' }, { label: 'All research', href: '/research/' }]} />
  </article>
}
