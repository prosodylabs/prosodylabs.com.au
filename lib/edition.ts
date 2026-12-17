import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// Only a local publication build has a manuscript. A public checkout must work
// without access to the authors' private repositories or stale placeholder copy.
const path = join(process.cwd(), 'public/editions/verse/index.json')
export const edition: {
  title: string
  abstract: string
  date: string
  revisions: { paper: string; blog: string; core: string }
} | null = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null

export const paper = { label: 'Paper PDF', href: '/editions/verse/paper.pdf' }
export const introduction = { label: 'Interactive introduction', href: '/blog/verse/' }
export const examples = { label: 'Lean examples', href: '/editions/verse/Try.lean' }
