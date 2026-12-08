# Fly Not High · 飞得不高

The static website for [Fly Not High](https://github.com/zxd-games/fly-not-high) is published at [fly-not-high.electerm.org](https://fly-not-high.electerm.org). Edit the HTML, CSS, and images in `public/`. The game repository provides the screenshot and rider artwork.

## Preview and deploy

Run the commands from the repository root with Node.js 22.12 or later. Cloudflare access to the `electerm.org` zone is required to deploy.

```sh
npx wrangler@4.171.1 dev
npx wrangler@4.171.1 deploy
```

Wrangler uploads `public/` directly to Workers Static Assets and attaches the custom domain configured in `wrangler.toml`.
