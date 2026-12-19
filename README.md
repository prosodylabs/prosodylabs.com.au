# Prosody Labs

The site is a Next.js static export. `server.mjs` serves it with
the existing Inklings application on the same origin. Use Bun 1.3.9 and
Node.js 22 or later.

```sh
bun install --frozen-lockfile
bun run lint
bun run typecheck
bun run build
bun run test
MOCHI_ORIGIN=http://127.0.0.1:8273 bun run start
```

Open `http://127.0.0.1:8080/`. Set `MOCHI_ORIGIN` to the **public-mode**
Inklings backend, not the separate conversation service. The server binds to
loopback unless `BIND` is set. `PORT` defaults to 8080. `bun run dev` only
previews the Next.js pages; test the full export with `bun run start`.
The container uses the same server on port 80. Private manuscripts, examples
and other pre-release material must stay outside the static export. A build will
refuse to run if the previous review bundle is still under `public/`.

## Mochi

The lab illustration uses the drawing functions in `public/mochi/`. The live
app at `/mochi/` is served by the existing Inklings backend. Its modules,
manifest, icons and Spotify configuration keep their root-relative URLs.
The site never forwards cookies, authorisation headers or private voice APIs.
`/?demo` still opens the separately authenticated demo; `/?chill` and Spotify
callbacks return to `/mochi/`. The preview enables embeds but disables Spotify
account sign-in since the registered return URL is on the production origin.
`SITE_MODE=public` enables the real OAuth configuration only when deploying
on that registered origin. It does not publish a site or change ingress auth.

## One interactive article

`DOCUMENTS=$HOME/Documents bun run article` builds a **private review** export from
committed `verse-blog` and `verse` main snapshots. Use the blog's Lean, Pandoc,
LaTeX and uv build environment. Only the post, PDF, Lean examples, optional proof tour and build
metadata go in `out/blog/verse/`. The print and web versions share a temporary
availability correction. No changes are made to Editor, and no private application,
notebook, technical paper or credentials belong in the export. Run `bun run test`
then serve `out/` with `server.mjs` behind SSO. Do not serve a review export
from a public static file host. The server rejects it in `SITE_MODE=public`.

After editorial approval and release of the code and issue tracker, rebuild with
`ARTICLE_RELEASE=yes bun run article` for the unmodified announcement. This checks
anonymous access but does not publish anything. A normal `bun run build` skips the
post entirely; keep `out/` out of Git and the container context.

### The proof tour

When the committed Verse snapshot contains `examples/core/proof-tour`, the article
build also generates `/blog/verse/proof/`. The standalone page contains the source
of the worked examples, recorded results of four native checks, and the audits of
four Lean theorems. The browser never runs Lean. A private build can test an
unmerged, **reviewed** Verse commit from the local Verse repository:

```sh
DOCUMENTS=$HOME/Documents VERSE_REVIEW_REV="$(git -C "$HOME/Documents/verse" rev-parse feature/proof-tour)" bun run article
bun run test
```

The resolved commit supplies both the article checker
and the demo generator, which execute locally. Release builds refuse this override.
The normal export still omits the article and the tour.
