import { Links } from '@/components/links'
export const metadata = { title: 'Mimir · Speech coding' }

export default function Mimir() {
  return <article className="reader">
    <p className="eyebrow">Research / Speech coding</p>
    <h1>Mimir</h1>
    <p className="lead">Mimir is a neural audio codec. It compresses a recording into a sequence of codes from which it tries to reconstruct the sound.</p>
    <p>The encoder has a limited number of bits to spend on each second of speech. What must it keep for a listener to hear how something was said?</p>
    <h2>What survives compression</h2>
    <p>A reconstructed recording can remain easy to transcribe even after compression has smoothed a pitch contour, clipped a brief pause or shifted relative loudness across syllables.</p>
    <p>Take an ordinary two-word phrase such as <em>you’re coming</em>. Try saying it as a question, then as an instruction. Where does your pitch rise or fall? Which word do you stress? If the decoder recovers both words intact while flattening the pitch contour or moving the main stress, a transcript records no error at all, even though a listener asked what the speaker meant may answer differently.</p>
    <p>Mimir studies how pitch, timing, pauses and relative loudness behave as the available bit budget narrows, and asks which coding choices keep those cues intact instead of optimising solely for word recognition.</p>
    <h2>Sound measurements and listeners’ reports</h2>
    <p>Evaluating prosody in reconstructed speech requires separating two kinds of evidence. Comparing an original recording with a decoded waveform gives acoustic measurements: how much fundamental frequency drifted, how far a pause shrank or how energy redistributed across a phrase. Those figures establish what changed in the sound, not whether the change mattered perceptually.</p>
    <p>Listening tests address a different question. Asking people which word carried emphasis, or whether a clip sounded hesitant or assured, gathers listeners’ reports rather than physical waveform properties. Attentive listeners can still disagree about the same recording. Treating acoustic measurements and human judgements as distinct kinds of evidence keeps a convenient signal metric from standing in for a listener, and keeps a reported interpretation from being mistaken for a settled physical measurement.</p>
    <h2>Mimir and Mimi</h2>
    <p>Mimir is under development at Prosody Labs. Kyutai’s similarly named Mimi is a separate codec.</p>
    <Links links={[{ label: 'All research', href: '/research/' }]} />
  </article>
}
