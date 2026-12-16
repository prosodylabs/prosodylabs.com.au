# Prosody Labs

The public research site is a static Next.js export. Use Bun and Node.js 22 or later.

```sh
bun install --frozen-lockfile
bun run dev
```

`bun run build` writes the site to `out/`. Check it with `bun run lint`,
`bunx tsc --noEmit` and a local file server, for example
`python3 -m http.server 8080 --bind 127.0.0.1 --directory out`.
The Dockerfile serves the same export with Nginx. No Next.js server is required.

## Publishing

Add an entry to `lib/research.ts`, newest first. Publications with a `slug`
get a static `/research/<slug>/` page. Software entries link directly to their
repository. Both appear on the homepage and in the research index. Keep the
paper itself in its own publication format; the site carries metadata, an
abstract, contributions, an optional figure, links and a BibTeX citation.

## Inklings

`public/mochi/` contains the eight public drawing, audio and preference assets.
The site uses the original drawing functions for the wordmark and resonator.
`app/mochi/` connects a local Web Audio level meter to the drawing engine. Test
microphone access on localhost or HTTPS. `?demo` leaves this site and opens the
separate demo service. Neither that service nor any recordings belong here.
