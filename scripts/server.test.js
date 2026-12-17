import { afterAll, expect, test } from 'bun:test'
import { site } from '../server.mjs'

// Mock only public Inklings. Tests never contact Spotify or the voice service.
const upstream = Bun.serve({ port: 0, hostname: '127.0.0.1', fetch(req) {
  if (req.headers.has('cookie') || req.headers.has('authorization')) return new Response(null, { status: 403 })
  const { pathname } = new URL(req.url)
  if (pathname === '/manifest.webmanifest') return Response.json({ start_url: '/' })
  if (pathname === '/api/spotify/config') return Response.json({ client_id: 'fixture' })
  return new Response('public:' + pathname)
} })
afterAll(() => upstream.stop())
const serve = site({ origin: upstream.url })
const get = path => serve(new Request(`http://site.test${path}`, { headers: { cookie: 'private=example', authorization: 'example' } }))

test('all programme pages have distinct, usable headings', async () => {
  for (const [path, title] of [['/research/wren/', 'Wren'], ['/research/mimir/', 'Mimir'], ['/verse/', 'Verse']]) {
    expect(await (await get(path)).text()).toContain(`<h1>${title}</h1>`)
  }
  expect(await (await get('/research/')).text()).not.toContain('FreeHand')
})

test('interactive article and PDF are available together, or neither is advertised', async () => {
  const homepage = await (await get('/')).text()
  const article = await get('/blog/verse/')
  if (await Bun.file('out/editions/verse/index.json').exists()) {
    expect(homepage).toContain('/blog/verse/')
    expect(await article.text()).toContain('id="stress"')
    for (const pdf of ['paper', 'blog']) expect((await get(`/editions/verse/${pdf}.pdf`)).headers.get('content-type')).toContain('application/pdf')
  } else {
    expect(homepage).not.toContain('/blog/verse/')
    expect(article.headers.get('location')).toBe('/verse/')
  }
})

test('Mochi stays on this origin without passing credentials to the companion', async () => {
  expect(await (await get('/mochi/')).text()).toBe('public:/')
  expect(await (await get('/audio-worklet.js')).text()).toBe('public:/audio-worklet.js')
  expect((await (await get('/manifest.webmanifest')).json()).start_url).toBe('/mochi/')
  for (const path of ['/api/chat', '/api/conversations', '/server.mjs']) expect((await get(path)).status).toBe(404)
})

test('demo links go to the sign-in service; callback parameters stay on the same origin', async () => {
  for (const path of ['/?demo', '/index.html?demo', '/mochi/?demo=1']) {
    expect((await get(path)).headers.get('location')).toBe('https://mascot.yarn.prosodylabs.com.au/?demo')
  }
  for (const query of ['?chill', '?code=example&state=123', '?error=access_denied']) {
    expect((await get('/' + query)).headers.get('location')).toBe('/mochi/' + query)
  }
  expect(await (await get('/api/spotify/config')).json()).toEqual({})
  const live = site({ origin: upstream.url, preview: false })
  expect(await (await live(new Request('https://site.test/api/spotify/config'))).json()).toEqual({ client_id: 'fixture' })
})
