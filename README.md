# Zuvi website

The production site lives in `docs/`. GitHub Pages publishes `main:/docs`. GitHub Actions checks that directory on pushes, pull requests and scheduled runs.

Run `npm ci`, `npx playwright install chromium firefox webkit`, and `npm run check` to check the production site locally.

When publishing a new desktop release, update the tagged installer links, file sizes, checksums and release notes in `docs/` together with `scripts/releases.json`. Run `node scripts/releases.mjs --remote` to compare the manifest with the tagged GitHub assets and `SHA256SUMS.txt`.
