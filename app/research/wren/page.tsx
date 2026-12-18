import { Links } from '@/components/links'
export const metadata = { title: 'Wren · Language modelling' }

export default function Wren() {
  return <article className="reader">
    <p className="eyebrow">Research / Language modelling</p>
    <h1>Wren</h1>
    <p className="lead">A conventional transformer uses the same stack of layers to predict the next token, whether the continuation is routine or genuinely difficult.</p>
    <p>Wren is a family of language models built around a recurrent core. In a standard stack, each layer hands its output to the next layer once. In Wren, a shared block of weights acts repeatedly on a carried hidden state before the model commits to an output. That recurrence operates over hidden states rather than re-reading the input words: each pass updates an internal representation already altered by the pass before it.</p>
    <h2>More layers or more passes</h2>
    <p>Suppose we have enough computation for twelve layers. Should we use twelve different layers, or pass the result of four layers back through those same four twice more? Wren lets us ask when the second arrangement helps and when it falls short.</p>
    <p>Even within one recurrent model, more passes are not automatically better. On a predictable continuation, an early pass may already settle the output; on a knotty passage, further updates may sharpen the prediction; and past some point, continuing to iterate can leave the answer unchanged or degrade it. The programme studies where those boundaries fall across different contexts: which predictions benefit from further internal steps, and which gain nothing from delay.</p>
    <h2>Deciding when to stop</h2>
    <p>With a passage in front of us, we can look back and ask which pass gave the highest probability to the token that actually came next. Choosing at inference time whether to take another pass, without seeing the answer, is a different problem altogether.</p>
    <p>Wren separates the two questions. A recurrent core may be able to refine its state when given extra steps while still lacking a reliable signal for when further computation has stopped paying off. Can the model use the way its own state is changing to decide when to stop?</p>
    <h2>Measuring what changed</h2>
    <p>Average prediction loss across a large corpus can tell you whether one architecture predicts better overall, yet it says little about which local judgements changed. A model can supply a plausible continuation on a tricky sentence without resolving the grammatical structure behind it.</p>
    <p>Asking more specific questions — for example, prompting a model to rewrite an ambiguous line under an explicit constraint — runs into an evidential boundary that recurs across Prosody Labs. Some properties of the resulting text can be checked mechanically, including in Lean; deciding whether the rewrite kept the original meaning calls for human judgement rather than formal proof.</p>
    <Links links={[{ label: 'All research', href: '/research/' }]} />
  </article>
}
