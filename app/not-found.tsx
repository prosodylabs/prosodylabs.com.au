import { Action } from '@/components/links'

export default function NotFound() {
  return <article className="reader">
    <p className="eyebrow">404</p>
    <h1>Page not found</h1>
    <p>We couldn’t find that page.</p>
    <Action href="/" label="Return to Prosody Labs" />
  </article>
}
