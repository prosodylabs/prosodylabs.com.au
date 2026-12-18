import { Blog, Programmes } from '@/components/ledger'

export const metadata = { title: 'Research' }

export default function Research() {
  return <section className="index">
    <h1>Research</h1>
    <p className="overview">A half-second hesitation before <em>it’s fine</em> can turn agreement into reluctance while leaving the transcript untouched. Research at Prosody Labs examines that distance between words on a page and how language works in time — across recurrent language modelling, neural speech coding and formal verification of claims about language in Lean.</p>
    <h2 className="section-heading">Research programmes</h2>
    <Programmes />
    <Blog />
  </section>
}
