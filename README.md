# andrewyao.app

Cloudflare serves `public/` from the `andrewyao-app` Worker, bound to the
`andrewyao.app` custom domain. Files are served first; `src/worker.js` only
handles `/api/*` (see [Usage stats](#usage-stats)). Pushing to `main` deploys it through
Workers Builds.

`public/draw/` is the [lightdraw](https://github.com/andrewyao/lightdraw)
client, built and copied here by lightdraw's `scripts/deploy-web.sh`. Its rooms,
at `/draw/ws/{room}`, are a separate Worker in lightdraw (`crates/cloudflare`),
routed at `andrewyao.app/draw/ws/*` in front of this one.

`public/seek/` is the [lightandseek](https://github.com/andrewyao/lightandseek)
client, built the same way by lightandseek's `scripts/deploy-web.sh`. Its rooms,
at `/seek/ws/{room}`, are a Worker in lightandseek (`crates/cloudflare`), routed
at `andrewyao.app/seek/ws/*`.

## Update lightdraw

```sh
(cd ../lightdraw && scripts/deploy-web.sh)
node scripts/app-pages.mjs draw
```

That deploys the rooms Worker and rebuilds `public/draw`. Then commit and push
here, so the client and the Worker come from the same lightdraw revision.

## Update lightandseek

```sh
(cd ../lightandseek && scripts/deploy-web.sh)
node scripts/app-pages.mjs seek
```

Then commit and push here, as for lightdraw.

`public/explore/` is the [lightandexplore](https://github.com/andrewyao/lightandexplore)
client, built the same way by lightandexplore's `scripts/deploy-web.sh`. Its
rooms, at `/explore/ws/{room}`, are a Worker in lightandexplore
(`crates/cloudflare`), routed at `andrewyao.app/explore/ws/*`.

## Update lightandexplore

```sh
(cd ../lightandexplore && scripts/deploy-web.sh)
node scripts/app-pages.mjs explore
```

Then commit and push here, as for lightdraw.

`public/life/` is [lightlifesim](https://github.com/andrewyao/lightlifesim), a
static Vite build copied here by lightlifesim's `scripts/deploy-web.sh`. It has
no server part.

## Update lightlifesim

```sh
(cd ../lightlifesim && scripts/deploy-web.sh)
node scripts/app-pages.mjs life
```

Then commit and push here.

`public/cricket/` is [lightcricket](https://github.com/andrewyao/lightcricket),
a static trunk build copied here by lightcricket's `scripts/deploy-web.sh`. It
has no server part.

## Update lightcricket

```sh
(cd ../lightcricket && scripts/deploy-web.sh)
node scripts/app-pages.mjs cricket
```

Then commit and push here.

`public/waltz/` is [lightwaltz](https://github.com/andrewyao/lightwaltz), a
static Vite build copied here by lightwaltz's `scripts/deploy-web.sh`. It has
no server part.

## Update lightwaltz

```sh
(cd ../lightwaltz && scripts/deploy-web.sh)
node scripts/app-pages.mjs waltz
```

Then commit and push here.

## The museum

`public/index.html` is a 3D gallery (Three.js, `public/museum/museum.js`). Each
app is a framed screenshot (or a short movie) from `public/museum/`, with a
plaque built from its entry in the page's `#exhibits` list. That list is also
the page on phones and when WebGL isn't available.

Each project owns its exhibit, in a `showcase/` folder in its own repo:
`showcase.json` (title, built, description, GitHub and open links),
`screenshot.jpg` and an optional `demo.mp4`. `scripts/sync-museum.mjs` copies
them in and rewrites the `#exhibits` list, and `scripts/deploy-all.sh` runs it
on every rebuild. Don't edit the list by hand.

```sh
node scripts/sync-museum.mjs
```

To add an app, give it a `showcase/` folder, add it to `ORDER` in
`sync-museum.mjs` and add a slot in `SLOTS`.

Three.js is vendored as one file. After bumping `three` in `package.json`:

```sh
npm install && npm run vendor
```

## Search engines

`public/robots.txt` points crawlers at `public/sitemap.xml`, which lists the
museum and each web app. Add a new app's path there.

Each app's `deploy-web.sh` replaces its `index.html`, so
`scripts/app-pages.mjs` puts the search-engine text back after every release:
the title, meta description, canonical URL and share tags, and a heading and
paragraph in the body for crawlers and screen readers. The description and
GitHub link come from the project's `showcase/showcase.json`; the page titles,
and all of lightwaltz's text (it has no showcase), are in the script's `APPS`.
`scripts/deploy-all.sh` runs it; after running a `deploy-web.sh` by hand, run
it yourself:

```sh
node scripts/app-pages.mjs        # every app
node scripts/app-pages.mjs seek   # one app
```

## Usage stats

Each app's web client calls `usage::track(name)`, which sends
`{"app","name"}` with `navigator.sendBeacon` to `POST /api/e`. The Worker checks
the pair against `EVENTS` in `src/worker.js` and adds 1 to that UTC day's row
in the `andrewyao_usage` D1 database (`migrations/`).

| App | Event | When |
| --- | --- | --- |
| cricket | game_started | Play or play again |
| draw | document_created | New document, including a first visit's |
| draw | session_started | A page opens a document |
| explore | town_reached | The player arrives at a town other than their last one |
| life | game_started | Entering the game from the name or make-yourself screen |
| seek, xmas | game_started | The host clicks Start |

[andrewyao.app/stats/](https://andrewyao.app/stats/) shows the counts per day,
and the account's daily Workers and Durable Objects usage against the free-plan
limits, from Cloudflare's GraphQL Analytics API. It asks for `STATS_KEY`.

Set three secrets once with `npx wrangler secret put <NAME>`:

- `ACCOUNT_ID`: the Cloudflare account ID.
- `CF_API_TOKEN`: an API token with Account Analytics Read and Workers Scripts
  Read.
- `STATS_KEY`: any long password for the page.

To add an event, add it to `EVENTS` and call `usage::track` in the app. Anyone
can post to `/api/e`, so the counts are estimates, not an audit.

## Run locally

```sh
npm install
npm run dev
```

Opens on http://localhost:8787. Rooms don't run here, so `/draw/`, `/seek/` and `/explore/`
can't join one.
