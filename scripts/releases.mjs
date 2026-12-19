
import { readFile } from 'node:fs/promises';

const repo = 'https://github.com/tushyr/zuvi-desktop-releases';
const api = 'https://api.github.com/repos/tushyr/zuvi-desktop-releases/releases';
const manifest = new URL('./releases.json', import.meta.url);
const root = new URL('../docs/', import.meta.url);
const data = JSON.parse(await readFile(manifest, 'utf8'));
const desktopVersion = data.desktop.tag.slice(1, -'-desktop'.length);
const artifacts = [
  `Zuvi-${desktopVersion}-mac-arm64.dmg`, `Zuvi-${desktopVersion}-mac-x64.dmg`,
  `Zuvi-${desktopVersion}-linux-x86_64.AppImage`, `Zuvi-${desktopVersion}-linux-amd64.deb`,
];
const windowsRepo = 'https://github.com/tushyr/zuvi-downloads';
const windowsApi = 'https://api.github.com/repos/tushyr/zuvi-downloads/releases';

function validate({ desktop, windows }) {
  if (!/^v\d+\.\d+\.\d+-desktop$/.test(desktop.tag) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(desktop.date) ||
      !desktop.notes?.length || !windows?.length) throw Error('Incomplete release metadata');
  for (const filename of artifacts) {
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
  for (const filename of artifacts) {
    const asset = published.assets.find((candidate) => candidate.name === filename);
    const sha256 = checksums.get(filename);
    if (!asset || !sha256 || asset.digest !== 'sha256:' + sha256) throw Error('Missing or mismatched GitHub checksum for ' + filename);
    assets[filename] = { bytes: asset.size, sha256 };
  }
  return { tag: published.tag_name, date: published.published_at.slice(0, 10), assets };
}

validate(data);
const page = await readFile(new URL('download/index.html', root), 'utf8');
if (!page.includes('release-data.js')) throw Error('Missing distribution script');
const downloads = await readFile(new URL('download/release-data.js', root), 'utf8');
for (const file of artifacts) {
  if (!downloads.includes(repo + '/releases/download/' + data.desktop.tag + '/' + file) ||
      !downloads.includes(data.desktop.assets[file].sha256)) {
    throw Error('Production downloads differ from the release manifest for ' + file);
  }
}

const win = data.windowsInstaller;
if (!/^v\d+\.\d+\.\d+$/.test(win.tag) ||
    win.filename !== `Zuvi-${win.tag.slice(1)}-Setup.exe` ||
    !Number.isSafeInteger(win.bytes) || win.bytes <= 0 ||
    !/^[a-f0-9]{64}$/.test(win.sha256)) {
  throw Error('Invalid Windows installer metadata');
}
const windowsLink = windowsRepo + '/releases/download/' + win.tag + '/' + win.filename;
const windowsGuide = await readFile(new URL('download/windows/index.html', root), 'utf8');
if (!downloads.includes(windowsLink) || !downloads.includes(win.sha256) || !windowsGuide.includes('/download/#windows') || !windowsGuide.includes(win.filename) || !windowsGuide.includes(win.sha256) || !windowsGuide.includes(windowsRepo + '/releases/tag/' + win.tag)) {
  throw Error('Production Windows downloads differ from the release manifest');
}

if (process.argv.includes('--remote')) {
  const windows = await fetchData(windowsApi + '/tags/' + win.tag);
  const installer = windows.assets.find(asset => asset.name === win.filename);
  if (windows.draft || windows.prerelease || installer?.size !== win.bytes ||
      installer?.digest !== 'sha256:' + win.sha256) {
    throw Error('Production Windows metadata differs from the tagged GitHub release');
  }
  const published = await readPublishedRelease(data.desktop.tag);
  if (published.tag !== data.desktop.tag || published.date !== data.desktop.date ||
      artifacts.some(file => published.assets[file].bytes !== data.desktop.assets[file].bytes ||
        published.assets[file].sha256 !== data.desktop.assets[file].sha256)) {
    throw Error('Production download metadata differs from the tagged GitHub release.');
  }
}

console.log('Production download metadata checked for ' + data.desktop.tag);
