# Genco Data homepage

Static Genco Data marketing homepage. The site is served directly from this repository root with GitHub Pages; no build step is required.

## Publish with GitHub Pages

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions**.
4. Pushes to `main` will deploy through `.github/workflows/pages.yml`.

The workflow deploys the repository's tracked files from its root. `.sites-checkout/` is a local preview checkout and is excluded.

## Cloudflare Workers

The `gencodata` Worker uses `main` and `npx wrangler deploy`. The build in `wrangler.jsonc` stages the homepage, About page, logos and assets in `dist`. Verify the About Us navigation opens `/about/` on the same domain after deployment.
