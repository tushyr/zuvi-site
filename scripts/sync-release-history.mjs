
import { readFile, writeFile } from 'node:fs/promises';

const page = new URL('../docs/releases/index.html', import.meta.url);
const start = '<!-- release-history:start -->';
const end = '<!-- release-history:end -->';
const repositories = [
  ['zuvi-downloads', 'Windows', 'windows'],
  ['zuvi-desktop-releases', 'macOS and Linux', 'mac-linux'],
];
const isoDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata', dateStyle: 'short' });
const displayDate = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', dateStyle: 'long' });
const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = value => value.replace(/[&<>"']/g, char => escapes[char]);

function inline(text) {
  const parts = text.split(/(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\(https:\/\/getzuvi\.in\/[^)\s]*\))/g);
  return parts.map(part => {
    if (part.startsWith('**') && part.endsWith('**')) return '<strong>' + escape(part.slice(2, -2)) + '</strong>';
    const link = part.match(/^\[([^\]]+)\]\((https:\/\/getzuvi\.in\/[^)\s]*)\)$/);
    if (link) return '<a href="' + escape(link[2]) + '">' + escape(link[1]) + '</a>';
    return escape(part);
  }).join('');
}

function renderNotes(body) {
  const lines = body.trim().split(/\r?\n/);
  const blocks = [];
  let list = [];
  for (const line of [...lines, '']) {
    const item = line.match(/^\s*[-*•]\s+(.+)$/);
    if (item) {
      list.push('<li>' + inline(item[1]) + '</li>');
      continue;
    }
    if (list.length) {
      blocks.push('<ul>' + list.join('') + '</ul>');
      list = [];
    }
    const heading = line.match(/^#{1,6}\s+(.+)$/);
    if (heading) blocks.push('<p><strong>' + inline(heading[1]) + '</strong></p>');
    else if (line.trim()) blocks.push('<p>' + inline(line.trim()) + '</p>');
  }
  return blocks.join('\n');
}

async function releases(repo, platform, section, html) {
  const entry = html.match(new RegExp('id="' + section + '-title">Version ([0-9.]+)<'));
  if (!entry) throw Error('Latest version missing for ' + platform);
  const latestTag = 'v' + entry[1] + (section === 'mac-linux' ? '-desktop' : '');
  const items = [];
  for (let number = 1; ; number++) {
    const response = await fetch('https://api.github.com/repos/tushyr/' + repo + '/releases?per_page=100&page=' + number, {
      signal: AbortSignal.timeout(25_000),
    });
    if (!response.ok) throw Error(repo + ' returned HTTP ' + response.status);
    const batch = await response.json();
    items.push(...batch);
    if (batch.length < 100) break;
  }
  if (!items.some(item => item.tag_name === latestTag)) throw Error(repo + ' is missing ' + latestTag);
  return items.filter(item => !item.draft && item.published_at && item.tag_name !== latestTag)
    .map(item => {
      const date = new Date(item.published_at);
      return { date, day: isoDate.format(date), platform, repo, item };
    });
}

const html = await readFile(page, 'utf8');
const items = (await Promise.all(repositories.map(args => releases(...args, html)))).flat()
  .sort((a, b) => b.date - a.date || a.platform.localeCompare(b.platform));
const days = new Map();
for (const item of items) {
  if (!days.has(item.day)) days.set(item.day, []);
  days.get(item.day).push(item);
}
const archive = Array.from(days, ([day, entries]) => {
  const count = entries.length + (entries.length === 1 ? ' release' : ' releases');
  const notes = entries.map(({ item, repo, platform }) => {
    const version = escape(item.tag_name.replace(/^v/, '').replace(/-desktop$/, ''));
    const url = 'https://github.com/tushyr/' + repo + '/releases/tag/' + encodeURIComponent(item.tag_name);
    return '<article class="release-archive-entry">\n' +
      '<h3>Version ' + version + ' <span>· ' + platform + '</span></h3>\n' +
      renderNotes(item.body || '') + '\n' +
      '<a class="release-archive-source" href="' + url + '">View ' + platform + ' release on GitHub</a>\n</article>';
  }).join('\n');
  return '<details id="release-' + day + '" class="release-day">\n' +
    '<summary><time datetime="' + day + '">' + displayDate.format(entries[0].date) + '</time><span>' + count + '</span></summary>\n' +
    '<div class="release-day-notes">\n' + notes + '\n</div>\n</details>';
}).join('\n');

const first = html.indexOf(start);
const last = html.indexOf(end);
if (first < 0 || last < first) throw Error('Release history markers are missing');
await writeFile(page, html.slice(0, first + start.length) + '\n' + archive + '\n' + html.slice(last));
console.log('Archived ' + items.length + ' releases on ' + days.size + ' publication dates (India time).');

