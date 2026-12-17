export const github = 'https://github.com/prosodylabs'
export const verseRepo = `${github}/verse`
export const wiki = `${verseRepo}/wiki`
export const desk = 'https://verse.prosodylabs.com.au/'
export const freehand = `${github}/FreeHand`
export const verseAccess = 'The repository and wiki currently require GitHub access. The Reading Desk requires sign-in.'
export const demo = 'https://mascot.yarn.prosodylabs.com.au/?demo'

export type Resource = { label: string; href: string }

type Entry = {
  title: string
  date: string // YYYY-MM, newest first; editorial order within a month
  author: string
  summary: string
  links: Resource[]
}

type Publication = Entry & {
  slug: string
  affiliation: string
  status: string
  licence: string
  abstract: string
  contributions: string[]
  figure?: 'verse'
  resources: Resource[]
  forthcoming?: string
  access?: string
  bibtex: string
}

type Software = Entry & { repository: string; description: string }

const verseTitle = 'Verse: A Typed Verification Data Model and Lean 4 Core for Soft Constraints in Text, Speech, and Code'

export const research: (Publication | Software)[] = [
  {
    slug: 'verse',
    title: verseTitle,
    date: '2026-12',
    author: 'Jordan Hill',
    affiliation: 'The University of Western Australia',
    status: 'Working preprint · NeurIPS-style arXiv preparation',
    licence: 'MIT (software)',
    summary: 'Verse separates what a checker can prove about text, speech, and code from what a corpus, a recording, or a reviewer can tell us.',
    links: [
      { label: 'Paper', href: '/research/verse/' },
      { label: 'Blog post', href: '/blog/verse/' },
      { label: 'GitHub', href: verseRepo },
      { label: 'Reading Desk', href: desk },
    ],
    abstract: `Reinforcement learning with verifiable rewards succeeds on formal proofs and executable software because type checkers and test suites verify stated structural rules without folding corpus statistics, anti-repetition heuristics, or learned preference scores into the kernel. Once post-training moves onto softer objectives in writing, spoken delivery, and software maintenance, outputs drift toward AI slop—excess prestige vocabulary, stock rhetorical templates, and mechanical code boilerplate—while existing remedies split between surface pattern filters that ignore structural plans and scalar reward models that collapse formal rules, finite conventions, reviewer disagreement, and taste into one unattributed score. We introduce Verse, an ongoing research project proposing a Lean-inspired verification data model that keeps formal obligations, plug-and-play empirical evidence, and audited preference judgements on distinct typed tracks. A compact verification core implemented in Lean 4.14.0 isolates deterministic checking from training curricula and external models across four boundaries: stand-off source projections and reflection-verified paired edits that bind declared plans to rendered outputs; content-addressed empirical backbones graded on a monotone five-level warrant scale kept separate from rule contradictions and citation errors; observer-indexed compatibility and provenance-graded corroboration that preserve disagreement across listeners or code reviewers instead of averaging it away; and two-phase SHA-256 receipt checking for external closed-option judges with proved trust-tier non-elevation. Under the same plug-and-play empirical boundary, discrete multimodal audio codecs attach as swappable observation instruments bound to raw waveform provenance rather than acting as ground truth. Exercised on Shakespeare, classical Attic Greek, and spoken prosody, the design is motivated by three empirical studies: a declarative prosody evaluation across six poetic traditions that exposes lexicon fallbacks alongside structural passes; a controlled gain-intervention audit on Kyutai's public Mimi speech codec showing that local amplitude cues vanish in semantic-only decoding while uniform volume shifts perturb 8-codebook streaming reconstructions by over a decibel on nearly a third of clips before disappearing at 32 codebooks; and a metrical-control shortcut study showing that prompt-derived word lookups clear single-passage revisions and recurring-word pairs without scanning a syllable, failing only when reversed option order meets held-out vocabulary. We close with the architectural path from literary and prosodic verification to AST-level refactoring plans, pinned codebase style backbones, and calibrated maintainability judges.`,
    contributions: [
      'The Lean 4.14.0 core (10 verified modules) checks claims independently of training loops and neural inference. Lean proves that combining a judged claim with a formal check cannot elevate the result to Pure Formal.',
      'Stand-off spans preserve the source and distinguish quoted speech from assertions. A single pronunciation witness must satisfy all constraints, and reflection proofs connect executable checks for paired line breaks, modifier insertions, and span transpositions to the declared edit plans.',
      'The Attic Greek pilot illustrates five grades of empirical warrant (Multi-Work > Single-Work > Scoped > Analogy > Unattested). Lean proves that extending a backbone with corpus records or non-contradicting rules cannot weaken an uncited claim. Contradictions and citation errors are separate failures.',
      'On Hamlet (III.1.56), provenance-graded multi-observer corroboration preserves each listener’s report and marks qualified dissent as contested, regardless of the majority.',
      'The plug-and-play empirical evidence boundary binds speech claims to raw waveforms. In a test of Kyutai’s public Mimi codec on 26 LibriSpeech recordings, halving the volume of each recording changed local loudness contrast by more than 1 dB on 8 recordings with 8 codebooks and none with 32 codebooks.',
      'Two-phase SHA-256 receipt checks on Hamlet (I.5) validate the inputs and option order before judging agreement. In a separate metrical task, a nineteen-word lookup failed only when reversed option order met held-out vocabulary.',
    ],
    figure: 'verse',
    resources: [
      { label: 'Companion Blog Post', href: '/blog/verse/' },
      { label: 'GitHub (prosodylabs/verse)', href: verseRepo },
      { label: 'Documentation Wiki', href: wiki },
      { label: 'Verse Reading Desk', href: desk },
      { label: 'Pure Verse v0.3', href: '/verse/' },
    ],
    forthcoming: 'arXiv preprint (forthcoming)',
    access: verseAccess,
    bibtex: `@unpublished{hill2026verse,
  author = {Hill, Jordan},
  title  = {{${verseTitle}}},
  year   = {2026},
  month  = dec,
  note   = {Working preprint},
  url    = {https://prosodylabs.com.au/research/verse/}
}`,
  },
  {
    title: 'FreeHand',
    date: '2026-12',
    author: 'Prosody Labs',
    repository: freehand,
    summary: 'Our fork of Microsoft’s minimal agent harness, with a single Bash tool and a context the model manages itself.',
    // Description of the upstream design as listed on prosodylabs/FreeHand.
    description: 'The bitter lesson, applied to agent harnesses: preset workflows help weaker models but hold frontier ones back. Freehand keeps only one bash tool, a ~200-word prompt, a context the model manages itself, and a meter for context, cost and time, and leaves the rest to the model.',
    links: [{ label: 'GitHub', href: freehand }],
  },
]

export const publications = research.filter((entry): entry is Publication => 'slug' in entry)

export function monthYear(date: string, month: 'short' | 'long' = 'long') {
  return new Date(`${date}-01T00:00:00Z`).toLocaleDateString('en-AU', {
    month, year: 'numeric', timeZone: 'UTC',
  })
}
