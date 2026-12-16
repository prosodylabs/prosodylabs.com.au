import Link from 'next/link'

export const metadata = { title: 'Terms' }

export default function Terms() {
  return <article className="reader">
    <h1>Terms</h1>
    <p className="lead">Prosody Labs Pty Ltd (ABN 71 677 629 113) publishes this site from Perth, Western Australia.</p>
    <h2>Research and software</h2>
    <p>Our preprints and research notes describe work in progress. They may change as we check claims and gather evidence. Please cite the version you consulted.</p>
    <p>Each software project has its own licence. The licence for a piece of software does not automatically cover the accompanying paper, artwork or recordings. For permission to reuse material beyond its stated terms, please contact us.</p>
    <h2>Using the site</h2>
    <p>Use the site lawfully and respect other people’s privacy. Please don’t interfere with its operation or try to bypass access controls. See our <Link prefetch={false} href="/privacy/">privacy notice</Link> for details of microphone use in chill mode.</p>
    <p>We may change or withdraw experimental features. Nothing in these terms limits rights you have under Australian law that cannot be excluded.</p>
    <h2>Contact</h2>
    <p><a href="mailto:jordan@prosodylabs.com.au">jordan@prosodylabs.com.au</a></p>
  </article>
}
