import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { chromium, firefox, webkit, devices } from 'playwright';

const root = new URL('../docs/', import.meta.url);
const types = {
  html: 'text/html', css: 'text/css', js: 'application/javascript', mjs: 'application/javascript',
  svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2',
};
const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = pathname.slice(1) + (pathname.endsWith('/') ? 'index.html' : '');
  try {
    const content = await readFile(new URL('./' + file, root));
    response.writeHead(200, { 'Content-Type': types[file.split('.').at(-1)] || 'application/octet-stream' }).end(content);
  } catch {
    response.writeHead(404).end();
  }
});
if (!process.env.ZUVI_TEST_ORIGIN) await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = process.env.ZUVI_TEST_ORIGIN || 'http://127.0.0.1:' + server.address().port;

try {
  for (const [engine, options, mobile] of [
    [chromium, { viewport: { width: 1440, height: 900 } }, false],
    [firefox, { viewport: { width: 1280, height: 900 } }, false],
    [webkit, devices['iPhone 13'], true],
  ]) {
    const browser = await engine.launch(engine === chromium ? { channel: 'chromium' } : {});
    try {
      const page = await browser.newPage({ ...options, colorScheme: 'dark', reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      for (const [path, selector] of [
        ['/', '#players .seat img'],
        ['/how-it-works/', 'button.guest:visible'],
        ['/download/', '#platforms'],
        ['/download/windows/', '#installer-title'],
        ['/download/mac/', '#installer-title'],
        ['/download/linux/', '#installer-title'],
        ['/releases/', '#release-title'],
        ['/help/', '#find'],
      ]) {
        const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200, path);
        await page.locator(selector).first().waitFor();
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://getzuvi.in' + path);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Horizontal overflow on ' + path);
        if (path === '/how-it-works/' && mobile) {
          const question = page.locator('button.guest:visible').first();
          // The cinema translates while it settles. Use a real touch at a hit-tested point.
          const point = await question.evaluate(async button => {
            await document.fonts.ready;
            const bounds = button.getBoundingClientRect();
            const x = bounds.left + bounds.width / 2;
            const y = bounds.top + bounds.height / 2;
            if (!button.contains(document.elementFromPoint(x, y))) throw Error('Guest button is obscured');
            return { x, y };
          });
          await page.touchscreen.tap(point.x, point.y);
          await page.locator('dialog[open] #heading').waitFor();
          await page.locator('dialog[open] button.exit').tap();
        }
      }
      for (const [legacy, destination] of [
        ['/watch-party-guide.html', '/how-it-works/'],
        ['/watch-party-guide.html#install-linux', '/download/linux/'],
        ['/release-notes.html', '/releases/'],
      ]) {
        await page.goto(origin + legacy, { waitUntil: 'domcontentloaded' });
        await page.waitForURL(origin + destination);
      }
      assert.deepEqual(errors, []);
      console.log(engine.name() + ' checked the production routes and redirects');
    } finally {
      await browser.close();
    }
  }
} finally {
  server.close();
}

