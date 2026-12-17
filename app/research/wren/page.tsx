import { Links } from '@/components/links'
export const metadata = { title: 'Wren · Language modelling' }

export default function Wren() {
  return <article className="reader">
    <p className="eyebrow">Research / Language modelling</p>
    <h1>Wren</h1>
    <p className="lead">Read this sentence once: <em>The old man the boats.</em></p>
    <p>If you pictured an old man, you probably went back to the beginning. This time <em>the old</em> are the people and <em>man</em> is what they do. The last two words changed how you read the first three.</p>
    <h2>Reusing a network</h2>
    <p>Wren is a family of language models with a recurrent core. A conventional stack of layers hands its result from one layer to the next. In Wren, part of the network can take another turn with its own result. The same weights act on a different state.</p>
    <p>We want to know when that extra computation helps. One way to ask is to give two models the same budget, spend it on more layers in one and more passes through a shared set of layers in the other, then compare what each can predict.</p>
    <h2>What counts as a better answer?</h2>
    <p>A model might finish the sentence correctly without recognising the ambiguity. Ask it instead to rewrite the line without the ambiguity. We can check that it replaced <em>man</em> with <em>crew</em> by comparing two strings. Deciding whether the rewrite has kept the meaning takes a different kind of evidence. We study that distinction in Verse.</p>
    <Links links={[{ label: 'Verse', href: '/verse/' }, { label: 'All research', href: '/research/' }]} />
  </article>
}
