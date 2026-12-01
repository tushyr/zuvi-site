
import { readFile, writeFile } from 'node:fs/promises';

const repo = 'https://github.com/tushyr/zuvi-desktop-releases';
const api = 'https://api.github.com/repos/tushyr/zuvi-desktop-releases/releases';
const store = 'https://apps.microsoft.com/detail/9NR2LKPSXPN9';
const manifest = new URL('./releases.json', import.meta.url);
const root = new URL('../', import.meta.url);
const mac = [
  ['Zuvi-mac-arm64.dmg', 'Apple Silicon', 'mac-arm64'],
  ['Zuvi-mac-x64.dmg', 'Intel', 'mac-x64'],
];
const linux = [
  ['Zuvi-linux-x64.AppImage', 'AppImage', 'linux'],
  ['Zuvi-linux-x64.deb', 'Debian / Ubuntu'],
];
const artifacts = [...mac, ...linux];
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const list = (items) => '<ul>\n' + items.map((item) => '      <li>' + escape(item) + '</li>').join('\n') + '\n    </ul>';
const mb = (bytes) => Math.round(bytes / 1_000_000) + ' MB';
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

function validate({ desktop, windows }) {
  if (!/^v\d+\.\d+\.\d+-desktop$/.test(desktop.tag) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(desktop.date) ||
      !desktop.notes?.length || !windows?.length) throw Error('Incomplete release metadata');
  for (const [filename] of artifacts) {
    const asset = desktop.assets[filename];
    if (!asset || !Number.isSafeInteger(asset.bytes) || asset.bytes <= 0 || !/^[a-f0-9]{64}$/.test(asset.sha256)) {
      throw Error('Invalid asset metadata for ' + filename);
    }
  }
  for (const release of windows) {
    if (!/^\d+\.\d+\.\d+\.\d+$/.test(release.version) || !release.notes?.length) throw Error('Invalid Windows release notes');
  }
}

async function fetchData(url, text = false) {
  const token = new URL(url).origin === 'https://api.github.com' && process.env.ZUVI_RELEASE_API_TOKEN;
  const headers = token ? { Authorization: 'Bearer ' + token } : undefined;
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(25000) });
  if (!response.ok) throw Error(response.status + ' ' + url);
  return text ? response.text() : response.json();
}

async function readPublishedRelease(tag) {
  const published = await fetchData(api + (tag ? '/tags/' + tag : '/latest'));
  if (!/^v\d+\.\d+\.\d+-desktop$/.test(published.tag_name) || published.draft || published.prerelease) {
    throw Error('Expected a published desktop release');
  }
  const sums = await fetchData(repo + '/releases/download/' + published.tag_name + '/SHA256SUMS.txt', true);
  const checksums = new Map(sums.trim().split(/\r?\n/).map((line) => {
    const entry = line.match(/^([a-f0-9]{64})\s+\*?(.+)$/i);
    if (!entry) throw Error('Invalid SHA256SUMS.txt entry');
    return [entry[2], entry[1].toLowerCase()];
  }));
  const assets = {};
  for (const [filename] of artifacts) {
    const asset = published.assets.find((candidate) => candidate.name === filename);
    const sha256 = checksums.get(filename);
    if (!asset || !sha256 || asset.digest !== 'sha256:' + sha256) throw Error('Missing or mismatched GitHub checksum for ' + filename);
    assets[filename] = { bytes: asset.size, sha256 };
  }
  return {
    metadata: { tag: published.tag_name, date: published.published_at.slice(0, 10), assets },
    notes: (published.body || '').split(/\r?\n/).map((line) => line.trim().replace(/^[-*]\s+/, '')).filter(Boolean),
  };
}

function downloadMarkup({ desktop, windows }) {
  const version = desktop.tag.slice(1, -8);
  const link = ([file, label, platform]) => {
    const hook = platform ? ' data-platform="' + platform + '"' : '';
    const url = repo + '/releases/download/' + desktop.tag + '/' + file;
    return '<a' + hook + ' href="' + url + '">' + '<span>' + label + '</span><span class="download-size">' + (file.endsWith('.dmg') ? 'DMG · ' : file.endsWith('.deb') ? '.deb · ' : '') + mb(desktop.assets[file].bytes) + '</span></a>';
  };
  return `<section aria-labelledby="windows-downloads">
                <img class="platform-logo platform-windows" src="assets/download-windows.svg" alt="" width="28" height="28">
                <div class="platform-summary"><h3 id="windows-downloads">Windows</h3>
                <p>Windows 11 · x64 · ${windows[0].version}</p></div>
                <div class="download-options"><a data-platform="windows" href="${store}">Microsoft Store <span aria-hidden="true">↗</span></a></div>
              </section>
              <section aria-labelledby="mac-downloads">
                <img class="platform-logo platform-apple" src="assets/download-apple.svg" alt="" width="28" height="28">
                <div class="platform-summary"><h3 id="mac-downloads" tabindex="-1">macOS</h3>
                <p>macOS 15+ · ${version}</p><p>Unnotarized · <a href="watch-party-guide.html#install-mac">Find your chip</a></p></div>
                <div class="download-options">${mac.map(link).join('\n                  ')}</div>
              </section>
              <section aria-labelledby="linux-downloads">
                <img class="platform-logo platform-linux" src="assets/download-linux.svg" alt="" width="28" height="28">
                <div class="platform-summary"><h3 id="linux-downloads">Linux</h3>
                <p>x64 · ${version} · <a href="watch-party-guide.html#install-linux">Install help</a></p></div>
                <div class="download-options">${linux.map(link).join('\n                  ')}</div>
              </section>`;
}

function notesMarkup({ desktop, windows, sharedEdition }) {
  const version = desktop.tag.slice(1, -8);
  const shared = sharedEdition?.desktopTag === desktop.tag &&
    sharedEdition.windowsVersion === windows[0].version;
  const olderWindows = windows.slice(1).map(({ version: olderVersion, notes }) =>
    '<h3>' + olderVersion + '</h3>\n          ' + list(notes)).join('\n          ');
  const history = olderWindows ? `
    <details class="release-history">
      <summary>Older Windows releases</summary>
      ${olderWindows}
    </details>` : '';
  return `<nav class="release-jumps" aria-label="Release sections">
      <a href="#windows-notes">Windows</a>
      <a href="#desktop-notes">macOS and Linux</a>
      <a href="#checksums">Checksums</a>
    </nav>
    ${shared ? '<section class="shared-changes" aria-labelledby="shared-changes-title"><h2 id="shared-changes-title">What changed in ' + version +
      '</h2><dl>' + sharedEdition.notes.map(({ title, body }) => '<div><dt>' + escape(title) + '</dt><dd>' + escape(body) + '</dd></div>').join('') + '</dl></section>' : ''}
    <h2 class="package-heading">Current builds</h2>
    <div class="current-releases">
      <section aria-labelledby="windows-notes">
        <h3 id="windows-notes"><img src="assets/download-windows.svg" width="20" height="20" alt="">Windows · Microsoft Store</h3>
        <p class="release-label">${windows[0].version} · x64</p>
${shared ? '' : '        ' + list(windows[0].notes) + '\n'}        <p class="release-action"><a href="${store}">Open in Microsoft Store</a></p>
      </section>
      <section aria-labelledby="desktop-notes">
        <h3 id="desktop-notes"><img class="platform-apple" src="assets/download-apple.svg" width="19" height="19" alt=""><img class="platform-linux" src="assets/download-linux.svg" width="19" height="19" alt="">macOS and Linux</h3>
        <p class="release-label">Zuvi ${version} · <time datetime="${desktop.date}">${dateFormat.format(new Date(desktop.date))}</time></p>
        ${shared ? '<p>Choose the text encoding when importing older subtitle files.</p>' : list(desktop.notes)}
        <p class="release-action"><a href="./#download-details">Choose a download</a></p>
      </section>
    </div>${history}
    <section class="checksum-section" aria-labelledby="checksums">
      <h2 id="checksums">SHA-256 checksums</h2>
      <p>Match your Mac or Linux installer’s filename to its checksum below.</p>
      <details class="verify-file">
        <summary>How to verify a download</summary>
        <p>Open a terminal in your Downloads folder and substitute the name of your installer in the command for your system.</p>
        <dl><div><dt>macOS</dt><dd><code>shasum -a 256 Zuvi-mac-arm64.dmg</code></dd></div>
        <div><dt>Linux</dt><dd><code>sha256sum Zuvi-linux-x64.AppImage</code></dd></div></dl>
        <p>Compare all 64 characters with the matching checksum below.</p>
      </details>
      <dl class="release-checksums">
        ${artifacts.map(([file]) => '<div><dt>' + file + '</dt><dd><code>' + desktop.assets[file].sha256 + '</code></dd></div>').join('\n        ')}
      </dl>
    </section>`;
}

async function pageWithRelease(file, content) {
  const url = new URL(file, root);
  const current = await readFile(url, 'utf8');
  const region = /(<!-- release:begin -->\r?\n)[\s\S]*?([ ]*<!-- release:end -->)/;
  if (!region.test(current)) throw Error('Missing generated release region in ' + file);
  const next = current.replace(region, (_, start, end) => start + content + '\n' + end);
  return { url, next, current, file };
}

const data = JSON.parse(await readFile(manifest, 'utf8'));
const args = new Set(process.argv.slice(2));
validate(data);

if (args.has('--refresh')) {
  const { metadata: next, notes: publishedNotes } = await readPublishedRelease();
  if (next.tag !== data.desktop.tag) {
    const summary = process.env.ZUVI_RELEASE_SUMMARY?.trim();
    const notes = summary ? summary.split(/\r?\n/).filter(Boolean) : args.has('--published-notes') ? publishedNotes : [];
    if (!notes.length) throw Error('Add public release notes before publishing ' + next.tag);
    data.desktop = { ...next, notes };
  } else {
    data.desktop = { ...data.desktop, ...next };
  }
  validate(data);
}

if (args.has('--remote') || args.has('--latest')) {
  const { metadata: published } = await readPublishedRelease(args.has('--latest') ? undefined : data.desktop.tag);
  if (published.tag !== data.desktop.tag || published.date !== data.desktop.date ||
      artifacts.some(([file]) => published.assets[file].bytes !== data.desktop.assets[file].bytes ||
        published.assets[file].sha256 !== data.desktop.assets[file].sha256)) {
    throw Error('Website release metadata differs from GitHub. Refresh the published release data.');
  }
}

const pages = await Promise.all([
  pageWithRelease('index.html', '              ' + downloadMarkup(data)),
  pageWithRelease('release-notes.html', '    ' + notesMarkup(data)),
]);
if (args.has('--refresh') || args.has('--write')) {
  if (args.has('--refresh')) await writeFile(manifest, JSON.stringify(data, null, 2) + '\n');
  for (const { url, next } of pages) await writeFile(url, next);
} else {
  for (const { file, next, current } of pages) {
    if (next.replaceAll('\r\n', '\n') !== current.replaceAll('\r\n', '\n')) throw Error(file + ' is out of sync. Run node scripts/releases.mjs --write.');
  }
}
console.log('Release metadata checked for ' + data.desktop.tag + ' / Windows ' + data.windows[0].version);
