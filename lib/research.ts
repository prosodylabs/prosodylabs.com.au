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

export const research: (Publication | Software)[] = [
  {
    slug: 'verse',
    title: 'Verse: A Typed Verification Data Model and Lean 4 Core for Soft Constraints in Code, Text, and Speech',
    date: '2026-12',
    author: 'Jordan Hill',
    affiliation: 'The University of Western Australia / Prosody Labs',
    status: 'Working preprint · NeurIPS-style arXiv preparation',
    licence: 'MIT (software)',
    summary: 'An ongoing project proposing a Lean-inspired typed verification data model and 36-theorem Lean 4.14.0 core for soft constraints against AI slop across code, text, and speech.',
    links: [
      { label: 'Paper', href: '/research/verse/' },
      { label: 'Blog post', href: '/blog/verse/' },
      { label: 'GitHub', href: verseRepo },
      { label: 'Reading Desk', href: desk },
    ],
    abstract: 'When post-training moves beyond hard pass/fail checks into softer prose and coding goals, language models default to AI slop while mixed verifiers fold formal rules, empirical conventions, reviewer dissent, and preference scores into one scalar. Verse is an ongoing research project proposing a typed verification data model and Lean-inspired kernel boundary isolating deterministic checking from training loops and neural inference across poetic form, spoken prosody, codebase style, plan-bound refactoring, and maintainability preferences. Its initial Lean 4.14.0 core compiles 36 public theorems (3 private helper lemmas) under standard axioms: reflection equivalence for a paired line-break checker, a proved-monotone four-grade empirical warrant scale kept off the axis of contradictions and lookup errors, observer-indexed compatibility preserving dissenting readings, and two-phase 64-hex SHA-256 judge-receipt validation with proved trust-tier non-elevation.',
    contributions: [
      'Background analysis of AI slop, surface suppression, and scalar writing-quality reward models, plus a pure verification boundary and diagnostic blame rule separating Lean 4.14.0 checking (36 public theorems, 3 private lemmas, zero custom axioms) from external RLVR policies.',
      'Reflection-verified paired line-break checker binding declared plans to verbatim outputs, illustrated on Shakespeare’s The Tempest (IV.1.156–158), alongside stand-off quotation projection and its parallel for plan-bound code refactoring.',
      'Pinned empirical backbones with four-grade warrant (Direct > Scoped > Analogy > Unattested) and machine-checked monotonicity proofs under corpus and non-contradicting grammar extension, grounded in Smyth §1349 and Xenophon’s Symposium.',
      'Per-observer compatibility preserving dissenting readings on Hamlet (III.1.56), two-phase 64-hex SHA-256 judge-receipt checking on Hamlet (I.5.91, 110–112) with proved trust-tier non-elevation, plus multi-tradition corpus (20/20 recall, 10/10 mutants), Mimir speech-codec (26 LibriSpeech clips), and 19-word metrical shortcut diagnostics.',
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
  title  = {Verse: A Typed Verification Data Model and {Lean~4} Core for Soft
            Constraints in Code, Text, and Speech},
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
