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
