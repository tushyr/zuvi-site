# Zuvi website

`npm ci` and `npx playwright install chromium webkit` set up the browser checks. Run `npm run check` before publishing.

## Publish desktop release information

Run `node scripts/releases.mjs --refresh` after the public desktop release is published. For a new tag, set `ZUVI_RELEASE_SUMMARY` to its public notes, with one item per line. The command requires GitHub's asset digests to match `SHA256SUMS.txt`. It regenerates both HTML pages together from the tagged binaries and their metadata.

For a Microsoft Store update, confirm the public package version, add its notes to the top of the Windows list in `scripts/releases.json`, and run `node scripts/releases.mjs --write`. The Windows download goes through Microsoft Store.

GitHub Actions validates pull requests. On main, the publishing workflow checks for a new desktop release on each push and once daily. It also supports a manual run. It uses the public GitHub release description for new builds, verifies the asset checksums, and tests the generated site before deploying to GitHub Pages. The tagged links and checksums are published together.
