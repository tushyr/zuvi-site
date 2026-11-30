import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const pages = (await readdir(root)).filter((name) => name.endsWith('.html'));
const files = new Map(await Promise.all(pages.map(async (file) => [file, await readFile(new URL(file, root), 'utf8')])));
const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8');
for (const [file, html] of files) {
  if (file !== '404.html') assert(sitemap.includes(file === 'index.html' ? '<loc>https://getzuvi.in/</loc>' : 'https://getzuvi.in/' + file));
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs in ' + file);
  for (const [, ref] of html.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
    if (/^\w+:/.test(ref)) continue;
    const url = new URL(ref, 'https://getzuvi.in/' + file);
    const target = url.pathname.slice(1) || 'index.html';
    await access(new URL(target, root));
    if (url.hash && files.has(target)) {
      assert(files.get(target).includes('id="' + url.hash.slice(1) + '"'), 'Missing ' + ref + ' from ' + file);
    }
  }
}
console.log('Local links, asset references, sitemap entries, and fragments passed');
