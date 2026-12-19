import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const root = new URL('../docs/', import.meta.url);
const origin = 'https://getzuvi.in';
const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url));
assert(paths.length > 0, 'The production sitemap is empty');

const localFile = url => url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
for (const url of paths) {
  assert.equal(url.origin, origin);
  const html = await readFile(new URL(localFile(url), root), 'utf8');
  assert([...html.matchAll(/<link\b[^>]*>/gi)].some(([link]) => link.includes('rel="canonical"') && link.includes('href="' + url.href + '"')), 'Wrong canonical for ' + url.pathname);
  for (const [, ref] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = new URL(ref, url);
    if (target.origin === origin) await access(new URL(localFile(target), root));
  }
}
console.log('Production sitemap, canonicals and local resources passed');
