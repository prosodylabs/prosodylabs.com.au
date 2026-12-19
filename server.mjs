import { readFileSync } from 'node:fs'

// Serve the Next export and the existing public Inklings app on one origin.
// Never proxy arbitrary paths, client credentials or the private conversation API.
const demo = 'https://mascot.yarn.prosodylabs.com.au/?demo'
const companion = new Set([
  '/api/spotify/config', '/manifest.webmanifest', '/app.css', '/wordmark.json',
  '/icon.svg', '/icon-180.png', '/icon-192.png', '/icon-512.png', '/mochi-okay.wav',
])
const noStore = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' }
const redirect = location => new Response(null, { status: 302, headers: { ...noStore, location } })

async function mochi(path, origin, preview) {
  // Spotify returns to the registered public origin. A preview cannot complete
  // its PKCE handshake there, so keep the embedded player but don't start OAuth.
  if (preview && path === '/api/spotify/config') return Response.json({}, { headers: noStore })
  if (!origin) return new Response('Mochi is not configured for this build.', { status: 503 })
  const upstream = await fetch(new URL(path, origin), { redirect: 'error', signal: AbortSignal.timeout(5000) })
  const headers = new Headers({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'Permissions-Policy': 'microphone=(self), camera=()' })
  for (const header of ['content-type', 'cache-control']) {
    if (upstream.headers.has(header)) headers.set(header, upstream.headers.get(header))
  }
  if (upstream.ok && path === '/manifest.webmanifest') {
    const manifest = await upstream.json()
    return new Response(JSON.stringify({ ...manifest, id: '/', start_url: '/mochi/' }), { headers })
  }
  if (upstream.ok && path === '/') {
    let html = await upstream.text()
    html = html.replace('<span>prosody labs</span>', '<a href="/" style="color:inherit;text-underline-offset:.2em">prosody labs</a>')
    if (preview) html = html.replace('<button id="spotify-connect"', '<p>Account sign-in is available on the live site. You can use the embedded player here.</p><button disabled id="spotify-connect"')
    return new Response(html, { headers })
  }
  return new Response(upstream.body, { status: upstream.status, headers })
}

export function site({ root = 'out', origin, preview = true } = {}) {
  const files = new Map()
  for (const name of new Bun.Glob('**/*').scanSync({ cwd: root, onlyFiles: true })) {
    // Previous review builds may have left unpublished downloads in the export.
    if (/^(?:verse|research\/verse|editions|examples\/core)\//.test(name)) continue
    if (name.startsWith('blog/verse/') && !/^blog\/verse\/(index\.html|article\.pdf|Try\.lean|edition\.json|proof\/index\.html)$/.test(name)) continue
    const file = Bun.file(`${root}/${name}`)
    files.set('/' + name, file)
    if (name === 'index.html' || name.endsWith('/index.html')) files.set('/' + name.slice(0, -'index.html'.length), file)
  }
  if (!files.has('/')) throw Error('No static export: run bun run build first')
  if (files.has('/blog/verse/proof/') && !files.has('/blog/verse/')) throw Error('Orphaned Verse proof tour')
  if (files.has('/blog/verse/') && !preview) {
    const edition = JSON.parse(readFileSync(`${root}/blog/verse/edition.json`, 'utf8'))
    if (edition.review !== false) throw Error('Private article: rebuild for release before serving publicly')
  }
  return async function handle(request) {
    if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
    const { pathname: path, search, searchParams: params } = new URL(request.url)
    const home = path === '/' || path === '/index.html'
    const app = path === '/mochi/' || path === '/mochi' || path === '/mochi/index.html'
    if ((home || app) && params.has('demo')) return redirect(demo)
    if (home && (params.has('chill') || params.has('code') || params.has('error'))) return redirect('/mochi/' + search)
    if (path === '/mochi' || files.has(path + '/')) return redirect(path + '/' + search)
    if (app || companion.has(path) || /^\/[a-z-]+\.js$/.test(path)) {
      try {
        return await mochi(app ? '/' : path, origin, preview)
      } catch {
        return new Response('Mochi is temporarily unavailable.', { status: 502 })
      }
    }
    const file = files.get(path)
    if (!file) return new Response(files.get('/404.html') ?? 'Not found', { status: 404 })
    const headers = new Headers({ 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' })
    if (preview) headers.set('X-Robots-Tag', 'noindex, nofollow')
    if (path.startsWith('/_next/static/')) headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    if (path.endsWith('/Try.lean')) {
      headers.set('Content-Type', 'text/plain; charset=utf-8')
      headers.set('Content-Disposition', 'attachment; filename="Try.lean"')
    }
    return new Response(file, { headers })
  }
}

if (import.meta.main) {
  const server = Bun.serve({
    hostname: process.env.BIND ?? '127.0.0.1', port: Number(process.env.PORT ?? 8080),
    fetch: site({ origin: process.env.MOCHI_ORIGIN, preview: process.env.SITE_MODE !== 'public' }),
  })
  console.log(`Prosody Labs listening on ${server.url}`)
}
