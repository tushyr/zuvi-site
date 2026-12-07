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
        ['/', '.studio-preview[data-studio-theme="dark"].is-loaded'],
        ['/how-it-works/', '#screening-questions'],
        ['/download/', '.download-platforms'],
        ['/download/windows/', '.install-guide'],
        ['/download/mac/', '.install-guide'],
        ['/download/linux/', '.install-guide'],
        ['/releases/', '#release-title'],
        ['/help/', '.help-search'],
      ]) {
        const response = await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200, path);
        await page.locator(selector).first().waitFor();
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://getzuvi.in' + path);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Horizontal overflow on ' + path);
        if (path === '/how-it-works/' && mobile) {
          const question = page.locator('#screening-questions details').first();
          await question.locator('summary').tap();
          await question.locator('p').waitFor();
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
