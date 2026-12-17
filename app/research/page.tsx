import { Programmes, Publications } from '@/components/ledger'

export const metadata = { title: 'Research' }

export default function Research() {
  return <section className="index">
    <h1>Research</h1>
    <p className="overview">Say <em>I didn’t say she took it</em> twice, stressing <em>I</em> the first time and <em>she</em> the second. The transcript is identical. What would a model need to know to answer you differently?</p>
    <h2 className="section-heading">Research programmes</h2>
    <Programmes />
    <Publications />
  </section>
}
