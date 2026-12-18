import { Links } from '@/components/links'
export const metadata = { title: 'Wren · Language modelling' }

export default function Wren() {
  return <article className="reader">
    <p className="eyebrow">Research / Language modelling</p>
    <h1>Wren</h1>
    <p className="lead">In a conventional language model, every step runs once through a fixed stack of layers before the model predicts what comes next, whether the continuation is routine or genuinely difficult.</p>
    <p>Wren is a family of language models built around a recurrent core. In a standard stack, each layer hands its output to the next layer once. In Wren, a shared block of weights acts repeatedly on a carried hidden state before the model commits to an output. That recurrence operates over hidden states rather than re-reading the input words: each pass updates an internal representation already altered by the pass before it.</p>
    <h2>More layers or more passes</h2>
    <p>Extra computation almost always helps when nothing is held constant, so the central question in Wren is comparative. Given the same budget, when does spending computation on repeated passes through shared weights beat a deeper stack of separate layers, and when does it fall short?</p>
    <p>Even within one recurrent model, more passes are not automatically better. On a predictable continuation, an early pass may already settle the output; on a knotty passage, further updates may sharpen the prediction; and past some point, continuing to iterate can leave the answer unchanged or degrade it. The programme studies where those boundaries fall across different contexts: which predictions benefit from further internal steps, and which gain nothing from delay.</p>
    <h2>Deciding when to stop</h2>
    <p>Knowing which pass was best is straightforward in hindsight, once the correct continuation is known. Choosing at inference time whether to take another pass, without seeing the answer, is a different problem altogether.</p>
    <p>Wren separates the two questions. A recurrent core may be able to refine its state when given extra steps while still lacking a reliable signal for when further computation has stopped paying off. Investigating how features of the model’s own changing state might guide that decision is part of the programme, not a solved capability.</p>
    <h2>Measuring what changed</h2>
    <p>Average prediction loss across a large corpus can tell you whether one architecture predicts better overall, yet it says little about which local judgements changed. A model can supply a plausible continuation on a tricky sentence without resolving the grammatical structure behind it.</p>
    <p>Asking more specific questions — for example, prompting a model to rewrite an ambiguous line under an explicit constraint — runs into an evidential boundary that recurs across Prosody Labs. Some properties of the resulting text can be checked mechanically, including in Lean; deciding whether the rewrite kept the original meaning calls for human judgement rather than formal proof.</p>
    <Links links={[{ label: 'All research', href: '/research/' }]} />
  </article>
}
