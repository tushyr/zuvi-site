import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium, firefox, webkit, devices } from 'playwright';

const root = new URL('../', import.meta.url);
const types = { html: 'text/html', css: 'text/css', js: 'application/javascript', png: 'image/png', svg: 'image/svg+xml', webp: 'image/webp' };
const server = createServer(async (request, response) => {
  const file = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html';
  const extension = file.split('.').at(-1);
  try {
    const content = await readFile(new URL('./' + file, root));
    response.writeHead(200, { 'Content-Type': types[extension] || 'application/octet-stream' }).end(content);
  } catch {
    response.writeHead(404, { 'Content-Type': types.html }).end(await readFile(new URL('404.html', root)));
  }
});
if (!process.env.ZUVI_TEST_ORIGIN) await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = process.env.ZUVI_TEST_ORIGIN || 'http://127.0.0.1:' + server.address().port;
const axe = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

async function check(label, engine, options, launch = {}) {
  const browser = await engine.launch(launch);
  try {
    const page = await browser.newPage({ ...options, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(origin);
    assert.equal(await page.evaluate(() => scrollY), 0);
    const footer = page.locator('#site-footer');
    assert.equal(await footer.isVisible(), false, 'The landing page should hide the footer');
    await page.getByRole('link', { name: 'See how it works' }).click();
    await footer.waitFor({ state: 'visible' });
    assert(await footer.evaluate((element) =>
      element.getBoundingClientRect().top >= document.querySelector('#walkthrough').getBoundingClientRect().bottom - 1),
    'The footer should follow the walkthrough');
    assert.deepEqual(await footer.getByRole('link').allTextContents(),
      ['Watch party guide', 'Release notes', 'Privacy policy', 'Report a bug']);
    await page.getByRole('link', { name: 'Zuvi home', exact: true }).click();
    await footer.waitFor({ state: 'hidden' });
    await page.goto(origin);
    if (engine === webkit) await page.getByRole('link', { name: 'Skip to screening checklist' }).focus();
    else await page.keyboard.press('Tab');
    assert(await page.getByRole('link', { name: 'Skip to screening checklist' }).evaluate((link) => document.activeElement === link));
    await page.keyboard.press('Enter');
    await page.getByRole('heading', { name: 'Before your first screening' }).waitFor();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'quick-start');
    const opener = page.getByRole('link', { name: 'Choose a download' });
    await opener.click();
    const modal = page.getByRole('dialog', { name: 'Download Zuvi' });
    await modal.waitFor();
    assert.equal(await modal.locator('.download-size').count(), 4);
    const logos = modal.locator('.platform-logo');
    assert.equal(await logos.count(), 3);
    await page.waitForFunction(() => [...document.querySelectorAll('.platform-logo')].every(image => image.complete && image.naturalWidth > 0));
    assert(await modal.evaluate(element => element.scrollWidth <= element.clientWidth));
    assert.equal(await modal.locator('a[href*="/latest/"]').count(), 0);
    assert.equal(await modal.locator('a[href*="/releases/download/"]').count(), 4);
    await page.addScriptTag({ path: axe });
    assert.deepEqual(await page.evaluate(async () => (await axe.run()).violations.map((violation) => violation.id)), []);
    await page.getByRole('button', { name: 'Close downloads' }).click();
    await modal.waitFor({ state: 'hidden' });
    assert(await opener.evaluate((link) => link === document.activeElement));
    await page.locator('.chapter-guide a[href="#invite"]').click();
    await page.getByRole('button', { name: 'Replay the invite' }).click();
    await page.getByText('Amir and Rowan joined from their browsers.').waitFor();
    const rooms = page.locator('.host-window, .guest-window, .third-window');
    assert.deepEqual(await rooms.evaluateAll(windows => windows.map(window => getComputedStyle(window).opacity)), ['1', '1', '1']);
    await page.locator('.chapter-guide a[href="#watch"]').click();
    const zoom = page.getByRole('link', { name: 'Enlarge screenshot of room chat' });
    await page.getByRole('button', { name: 'Play demo' }).click();
    await page.waitForFunction(() => document.querySelector('.film-count').textContent === '4');
    await page.getByRole('button', { name: 'Pause demo' }).click();
    const frames = await page.locator('.film-count').allTextContents();
    assert.equal(frames[0], frames[1]);
    assert.notEqual(frames[0], '5');
    const times = await page.locator('.screen-credit time').allTextContents();
    assert.equal(times[0], times[1]);
    await zoom.click();
    await page.getByRole('button', { name: 'Next screenshot' }).click();
    await page.getByRole('button', { name: 'Previous screenshot' }).click();
    await page.locator('.screenshot-viewer img').waitFor();
    await page.getByRole('button', { name: 'Close screenshot' }).click();
    await page.locator('.screenshot-viewer').waitFor({ state: 'hidden' });

    await page.goto(origin + '/#download-details');
    const chipLink = page.getByRole('link', { name: 'Find your chip' });
    if (options.hasTouch) await chipLink.tap();
    else await chipLink.click();
    await page.waitForURL('**/watch-party-guide.html#install-mac');
    const chipGuide = page.locator('.chip-guide:target');
    await chipGuide.getByRole('heading', { name: 'Find your Mac’s chip' }).waitFor();
    assert(await chipGuide.evaluate(element => {
      const bounds = element.getBoundingClientRect();
      return bounds.top >= 0 && bounds.top < innerHeight;
    }));
    await chipGuide.getByRole('link', { name: 'Back to downloads' }).click();
    await page.getByRole('dialog', { name: 'Download Zuvi' }).waitFor();
    await page.getByRole('link', { name: 'Install help', exact: true }).click();
    await page.waitForURL('**/watch-party-guide.html#install-linux');
    await page.locator('#install-linux:target').waitFor();

    await page.goto(origin + '/release-notes.html');
    await page.getByRole('heading', { name: 'Windows · Microsoft Store' }).waitFor();
    const history = page.locator('.release-history');
    if (await history.count()) {
      const toggleHistory = history.locator('summary');
      if (options.hasTouch) await toggleHistory.tap();
      else await toggleHistory.click();
      await history.locator('h3').first().waitFor();
    }
    assert.equal(await page.locator('.release-checksums code').count(), 4);
    await page.getByRole('link', { name: 'Checksums', exact: true }).click();
    assert.equal(new URL(page.url()).hash, '#checksums');
    await page.goto(origin + '/watch-party-guide.html#troubleshooting');
    const inviteHelp = page.locator('.guide-support summary').filter({ hasText: 'The invite won’t open' });
    if (options.hasTouch) await inviteHelp.tap();
    else await inviteHelp.click();
    await page.getByText('Copy the full link into a browser', { exact: false }).waitFor();
    await page.getByRole('link', { name: 'tushyplee@gmail.com' }).waitFor();
    await page.getByRole('link', { name: 'Privacy policy' }).click();
    await page.getByRole('heading', { name: 'Privacy policy' }).waitFor();
    await page.getByRole('navigation', { name: 'Privacy topics' })
      .getByRole('link', { name: 'When services receive information' }).click();
    assert.equal(new URL(page.url()).hash, '#services');
    for (const route of ['/', '/release-notes.html', '/watch-party-guide.html', '/privacy.html']) {
      await page.goto(origin + route);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow on ' + route);
    }
    assert.deepEqual(errors, []);
    console.log(label + ' passed');
  } finally {
    await browser.close();
  }
}
try {
  const localChromium = process.env.ZUVI_CHROMIUM ? { executablePath: process.env.ZUVI_CHROMIUM } : {};
  const cases = [
    ['Desktop Chromium', chromium, { viewport: { width: 1536, height: 735 } }, localChromium],
    ['Narrow Android', chromium, { ...devices['Pixel 7'], viewport: { width: 320, height: 568 } }, localChromium],
    ['Mobile WebKit', webkit, devices['iPhone 13']],
    ['Landscape WebKit', webkit, devices['iPhone 13 landscape']],
    ['Tablet WebKit', webkit, devices['iPad Mini']],
  ];
  if (process.env.CI) cases.push(['Desktop Firefox', firefox, { viewport: { width: 1280, height: 800 } }]);
  await Promise.all(cases.map((test) => check(...test)));
} finally {
  server.close();
}
