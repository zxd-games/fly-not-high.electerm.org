# Fly Not High · 飞得不高

The static website for [Fly Not High](https://github.com/zxd-games/fly-not-high) is published at [fly-not-high.electerm.org](https://fly-not-high.electerm.org). Edit the HTML, CSS, and images in `public/`. The game repository provides the screenshot and rider artwork.

## Preview and deploy

Use an installed [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/).

```sh
wrangler dev
```

From the repository root, run `wrangler deploy` with Cloudflare access to the `electerm.org` zone. Wrangler uploads `public/` directly to Workers Static Assets and attaches the custom domain configured in `wrangler.toml`.
