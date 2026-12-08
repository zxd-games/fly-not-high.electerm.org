# Fly Not High · 飞得不高

The static website for [Fly Not High](https://github.com/zxd-games/fly-not-high) is published at [fly-not-high.electerm.org](https://fly-not-high.electerm.org).

## Source layout

| Path | Purpose |
| --- | --- |
| `src/views/` | Pug pages. Each top-level template generates an HTML page. |
| `src/views/parts/` | Shared layout and page sections. |
| `src/css/` | CSS entry point and style partials. |
| `src/js/pages/` | Optional browser JavaScript. A file such as `index.js` bundles and loads on the corresponding page. |
| `src/data/` | Build-time site metadata. |
| `src/static/` | Files copied as-is, including images and Cloudflare `_headers`. |
| `public/` | Generated output served by Cloudflare Workers Static Assets. |

## Develop, build, and deploy

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm run build
npm run deploy
```

`npm run dev` starts a local Cloudflare preview and rebuilds when `src/` changes. `npm run build` generates `public/`. GitHub Actions runs the build on pushes and pull requests. `npm run deploy` builds and publishes directly to Cloudflare using your Wrangler login or API token for the `electerm.org` zone.
