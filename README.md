# andrewyao.app

Static files only. Cloudflare serves `public/` from the `andrewyao-app` Worker,
bound to the `andrewyao.app` custom domain. Pushing to `main` deploys it through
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
cd ../lightdraw && scripts/deploy-web.sh
```

That deploys the rooms Worker and rebuilds `public/draw`. Then commit and push
here, so the client and the Worker come from the same lightdraw revision.

## Update lightandseek

```sh
cd ../lightandseek && scripts/deploy-web.sh
```

Then commit and push here, as for lightdraw.

`public/explore/` is the [lightandexplore](https://github.com/andrewyao/lightandexplore)
client, built the same way by lightandexplore's `scripts/deploy-web.sh`. Its
rooms, at `/explore/ws/{room}`, are a Worker in lightandexplore
(`crates/cloudflare`), routed at `andrewyao.app/explore/ws/*`.

## Update lightandexplore

```sh
cd ../lightandexplore && scripts/deploy-web.sh
```

Then commit and push here, as for lightdraw.

`public/life/` is [lightlifesim](https://github.com/andrewyao/lightlifesim), a
static Vite build copied here by lightlifesim's `scripts/deploy-web.sh`. It has
no server part.

## Update lightlifesim

```sh
cd ../lightlifesim && scripts/deploy-web.sh
```

Then commit and push here.

`public/cricket/` is [lightcricket](https://github.com/andrewyao/lightcricket),
a static trunk build copied here by lightcricket's `scripts/deploy-web.sh`. It
has no server part.

## Update lightcricket

```sh
cd ../lightcricket && scripts/deploy-web.sh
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

## Run locally

```sh
npm install
npm run dev
```

Opens on http://localhost:8787. Rooms don't run here, so `/draw/`, `/seek/` and `/explore/`
can't join one.
