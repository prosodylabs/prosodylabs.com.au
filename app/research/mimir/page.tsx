import { Links } from '@/components/links'
export const metadata = { title: 'Mimir · Speech coding' }

export default function Mimir() {
  return <article className="reader">
    <p className="eyebrow">Research / Speech coding</p>
    <h1>Mimir</h1>
    <p className="lead">Before a speech model can work with spoken audio, a neural audio codec usually compresses the waveform into a sequence of discrete codes.</p>
    <p>An encoder maps continuous sound into those codes; a decoder reconstructs audio from them. The fewer bits the codec is allowed each second, the more acoustic detail it must discard — and anything lost at that bottleneck is gone before a downstream system ever sees it. Mimir is Prosody Labs’ research programme in neural audio coding, asking what happens to spoken delivery under that constraint.</p>
    <h2>What survives compression</h2>
    <p>Under tight bit budgets, plain word intelligibility often outlasts prosody. A reconstructed recording can remain easy to transcribe even after compression has smoothed a pitch contour, clipped a brief pause or shifted relative loudness across syllables.</p>
    <p>Take an ordinary two-word phrase such as <em>you’re coming</em>. Spoken with a rising pitch at the end, it asks a question; with a falling contour and heavier stress on <em>you’re</em>, it lands as an instruction. If a decoder recovers both words intact while flattening that contour or moving the main stress onto <em>coming</em>, a transcript records no error at all, even though a listener asked what the speaker meant may answer differently.</p>
    <p>Mimir studies how pitch, timing, pauses and relative loudness behave as the available bit budget narrows, and asks which coding choices keep those cues intact instead of optimising solely for word recognition.</p>
    <h2>Sound measurements and listeners’ reports</h2>
    <p>Evaluating prosody in reconstructed speech requires separating two kinds of evidence. Comparing an original recording with a decoded waveform gives acoustic measurements: how much fundamental frequency drifted, how far a pause shrank or how energy redistributed across a phrase. Those figures establish what changed in the sound, not whether the change mattered perceptually.</p>
    <p>Listening tests address a different question. Asking people which word carried emphasis, or whether a clip sounded hesitant or assured, gathers listeners’ reports rather than physical waveform properties. Attentive listeners can still disagree about the same recording. Treating acoustic measurements and human judgements as distinct kinds of evidence keeps a convenient signal metric from standing in for a listener, and keeps a reported interpretation from being mistaken for a settled physical measurement.</p>
    <h2>Mimir and Mimi</h2>
    <p>Despite the similar name, Mimir is distinct from Kyutai’s Mimi codec. It is an ongoing research programme at Prosody Labs rather than a released codec or public audio demonstration.</p>
    <Links links={[{ label: 'All research', href: '/research/' }]} />
  </article>
}
