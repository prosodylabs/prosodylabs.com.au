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
    title: 'Verse: Formally Verified Claims over Text, Corpora, and Spoken Prosody',
    date: '2026-12',
    author: 'Jordan Hill',
    affiliation: 'The University of Western Australia / Prosody Labs',
    status: 'Working preprint · arXiv preparation',
    licence: 'MIT (software)',
    summary: 'A language and Lean 4 checker for distinguishing what a text establishes from what depends on evidence or a reader’s judgement.',
    links: [
      { label: 'Paper', href: '/research/verse/' },
      { label: 'GitHub', href: verseRepo },
      { label: 'Reading Desk', href: desk },
    ],
    abstract: 'Two readers can agree on every word of a line and disagree about which word bears the stress. Verse gives them a way to state both readings against the same text. Its Lean 4 checker separates claims that follow from explicit rules from those that rely on a corpus, a recording or a judgement. The result identifies the evidence each claim needs, even when several claims are combined.',
    contributions: [
      'Stand-off spans locate a claim in an immutable source. Quotation boundaries and the observer’s context travel with the claim.',
      'A pinned body of evidence gives a claim a grade of warrant. Weak attestation does not make a form ungrammatical.',
      'The checker reports three trust tiers. Combining results cannot turn an empirical or judged premise into a purely formal proof.',
    ],
    figure: 'verse',
    resources: [
      { label: 'GitHub (prosodylabs/verse)', href: verseRepo },
      { label: 'Documentation Wiki', href: wiki },
      { label: 'Verse Reading Desk', href: desk },
      { label: 'Pure Verse v0.3', href: '/verse/' },
    ],
    forthcoming: 'arXiv preprint (forthcoming)',
    access: verseAccess,
    bibtex: `@unpublished{hill2026verse,
  author = {Hill, Jordan},
  title  = {Verse: Formally Verified Claims over Text,
            Corpora, and Spoken Prosody},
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
