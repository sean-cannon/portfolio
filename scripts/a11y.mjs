// Run with: npm run build && npm run test:a11y
// Serves dist/ with `astro preview`, then for every page, in both themes:
//   (in both looks)
//   - runs axe-core (WCAG 2.0/2.1/2.2 A and AA rules, plus best practices)
//   - checks for sideways page scroll at 320px wide
// Pass --shots to save screenshots to .impeccable/review/.
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const PORT = 4399;
const ORIGIN = `http://localhost:${PORT}`;
const BASE = '/portfolio';
const PAGES = ['/', '/work/', '/work/learner-mobile/', '/system/', '/colophon/', '/404.html'];
const THEMES = ['light', 'dark'];
const LOOKS = ['poster', 'feed'];
const shots = process.argv.includes('--shots');
const shotDir = '.impeccable/review';

const server = spawn('npx', ['astro', 'preview', '--port', String(PORT)], { stdio: 'ignore' });
// `astro preview` hands off to a background server, so stop it by command as well.
const stop = () => {
  server.kill();
  spawnSync('npx', ['astro', 'preview', 'stop'], { stdio: 'ignore' });
};
process.on('exit', stop);

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`${ORIGIN}${BASE}/`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Preview server did not start.');
}

await waitForServer();
if (shots) mkdirSync(shotDir, { recursive: true });
const browser = await chromium.launch();
let violations = 0;
let overflows = 0;
let checks = 0;

for (const look of LOOKS) for (const theme of THEMES) {
  const context = await browser.newContext({ colorScheme: theme, reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } });
  await context.addInitScript((l) => {
    try {
      localStorage.setItem('look', l);
    } catch {}
  }, look);
  const page = await context.newPage();
  for (const path of PAGES) {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${ORIGIN}${BASE}${path}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    checks += result.passes.length;
    violations += result.violations.length;
    const status = result.violations.length ? `${result.violations.length} violation(s)` : 'no violations';
    console.log(`axe  ${look.padEnd(6)} ${theme.padEnd(5)} ${path.padEnd(18)} ${status} (${result.passes.length} rules passed)`);
    for (const v of result.violations) {
      console.log(`       ${v.id} [${v.impact}] ${v.help}`);
      for (const n of v.nodes.slice(0, 5)) console.log(`         ${n.target.join(' ')}  ${n.failureSummary?.split('\n').slice(1).join(' ').trim() ?? ''}`);
    }
    if (shots) await page.screenshot({ path: `${shotDir}/${look}-${theme}-desktop${path.replace(/[/.]/g, '_')}.png`, fullPage: true });

    await page.setViewportSize({ width: 320, height: 640 });
    await page.waitForTimeout(200); // let the resize settle before measuring
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) {
      overflows++;
      const culprits = await page.evaluate(() =>
        [...document.querySelectorAll('body *')]
          .filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !el.closest('[tabindex="0"]'))
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}.${el.className}`),
      );
      console.log(`320  ${look.padEnd(6)} ${theme.padEnd(5)} ${path.padEnd(18)} page scrolls sideways by ${over}px: ${culprits.join(', ')}`);
    }
    if (shots) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: `${shotDir}/${look}-${theme}-mobile${path.replace(/[/.]/g, '_')}.png`, fullPage: true });
    }
  }
  await context.close();
}

await browser.close();
stop();
console.log(`\n${PAGES.length} pages x ${LOOKS.length} looks x ${THEMES.length} themes: ${violations} axe violation(s), ${overflows} page(s) with sideways scroll at 320px, ${checks} rule passes.`);
process.exit(violations || overflows ? 1 : 0);
