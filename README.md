# Prosody Labs

The site is a Next.js static export. `server.mjs` serves it with the article
and the existing Inklings application on the same origin. Use Bun 1.3.9 and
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
The container uses the same server on port 80. Neither the container context
nor a clean public checkout includes the manuscript bundle.

## Updating the review edition on Athena

Run `bun run edition` **before** building the site. It reads the local `main`
refs of `verse-paper`, `verse-blog` and `verse` under `$DOCUMENTS` (by default
`~/Documents`). Confirm the three commits printed at the start of the build.
The script exports them into a temporary directory. It never edits the working
copies, picks up uncommitted drafts, pulls from GitHub or changes access rights.

```sh
bun run edition && bun run build && bun run test
```

The edition needs the manuscripts’ TeX, XeLaTeX, latexmk, Pandoc, Poppler,
Python/uv and Lean 4.14.0 toolchains. It runs `make check` in the paper, then
`make interactive` in the blog with the same checkout of VerseCore. The PDF
metadata and TeX abstract supply the publication page. The blog build supplies
the article, its computed examples and the Lean download. No copy of the article
or abstract is maintained here. `public/editions/verse/index.json` records
the three source revisions. Both `public/editions/` and `out/` are generated
and must stay out of Git. **Do not deploy the review edition publicly.** For
a public-only build, start from a fresh checkout without `public/editions/`.

For a private preview, install only `server.mjs` and `out/` together on Athena
behind Yarn SSO. Verify that `/`, `/blog/verse/` and `/editions/verse/paper.pdf`
require sign-in, and compare the served `index.json` with the build output.
Run the browser exercises before replacing a preview. This is independent of
both the live domain and the historical `landing/` deployment.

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
