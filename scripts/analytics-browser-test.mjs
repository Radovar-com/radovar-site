// The site asks nothing about analytics, keeps nothing in the browser and clears what the
// retired optional analytics left behind. Also covers the home page's "You decide" example.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'out');
const shared = process.env.OWNED_ANALYTICS_SITE_ROOT ?? path.resolve(root, '../owned-analytics-site-20261015');
const { chromium } = createRequire(path.join(shared, 'package.json'))('playwright');
const prefix = process.env.BASE_PATH ?? '';
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let local = decodeURIComponent(new URL(req.url, 'http://fixture').pathname.slice(prefix.length));
  if (local.endsWith('/')) local += 'index.html';
  const filename = path.resolve(output, `.${local}`);
  try {
    assert.ok(filename.startsWith(output + path.sep));
    const data = await readFile(filename);
    res.setHeader('Content-Type', mime[path.extname(filename)] ?? 'application/octet-stream');
    res.end(data);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ headless: true });
const errors = [], outside = [];

try {
  for (const width of [320, 390, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    await ctx.route('**/*', route => {
      if (new URL(route.request().url()).origin === origin) return route.continue();
      outside.push(route.request().url());
      return route.abort();
    });
    const page = await ctx.newPage();
    page.on('pageerror', error => errors.push(error.message));

    // A returning visitor who once answered the old analytics question.
    await ctx.addCookies([{ name: 'radovar_consent', value: 'old', url: origin }]);
    await page.addInitScript(() => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('owned_analytics:radovar:identity', 'old');
      localStorage.setItem('radovar-theme', 'light');
    });
    await page.goto(`${origin}${prefix}/`);
    await page.waitForFunction(() => localStorage.getItem('owned_analytics:radovar:identity') === null);
    assert.equal(await page.evaluate(() => localStorage.getItem('radovar-theme')), 'light', 'the theme choice stays');
    assert.deepEqual(await ctx.cookies(), [], 'no cookie remains');

    for (const route of ['/privacy/', '/company/', '/']) {
      await page.goto(`${origin}${prefix}${route}`);
      await page.getByRole('heading', { level: 1 }).waitFor();
      assert.equal(await page.getByRole('button', { name: /analytics|decline|cookies/i }).count(), 0, `${route}: no analytics question`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${width}px ${route} fits the screen`);
      assert.deepEqual(await ctx.cookies(), [], `${route}: sets no cookie`);
    }

    const example = page.getByRole('region', { name: 'Example: you decide what an agent may do' });
    const press = name => example.getByRole('button', { name, exact: true }).click();
    const says = text => example.getByRole('heading', { name: text }).waitFor();
    const size = () => example.evaluate(element => element.offsetHeight);
    await says('The agent wants to run a command.');
    const height = await size();
    for (const [button, text] of [['Deny', 'The command did not run.'], ['Start again', 'The agent wants to run a command.'], ['Allow once', 'It ran. Now read what changed.'], ['Undo it', 'The file is back as it was.'], ['Start again', 'The agent wants to run a command.'], ['Allow once', 'It ran. Now read what changed.'], ['Keep the change', 'The change stays, because you said so.']]) {
      await press(button);
      await says(text);
      assert.equal(await example.evaluate(element => element.contains(document.activeElement)), true, `focus stays in the example after ${button}`);
      if (width >= 390) assert.ok(await size() - height <= 40, `the example does not jump after ${button}: ${await size()} from ${height}`);
    }
    await ctx.close();
  }
  assert.deepEqual(outside, [], 'nothing is requested from another host on a local copy');
  assert.deepEqual(errors, []);
  console.log('PASS no analytics question, no cookies, old analytics data cleared; the example works at 320, 390 and 1440px.');
} finally {
  await browser.close();
  server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
