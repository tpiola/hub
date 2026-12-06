// Post-deploy smoke test on production URLs.
// Usage: node smoke.mjs <outDir> name=url [name=url ...]
import { createRequire } from 'node:module';
const require = createRequire('/home/claude/repos/reidasvendas/package.json');
const { chromium } = require('playwright');
import fs from 'node:fs';

const [outDir, ...targets] = process.argv.slice(2);
fs.mkdirSync(`${outDir}/screenshots`, { recursive: true });
const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium-1248/chrome-linux64/chrome',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const results = [];
for (const t of targets) {
  const [name, url] = t.split('=');
  const r = { name, url, errors: [] };
  for (const vp of [{ w: 390, h: 844, tag: 'mobile' }, { w: 1440, h: 900, tag: 'desktop' }]) {
    const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, locale: 'pt-BR' });
    const page = await ctx.newPage();
    const consoleErrors = [];
    page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text().slice(0, 160)));
    page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + String(e).slice(0, 160)));
    const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch((e) => ({ status: () => 'ERR ' + e.message.slice(0, 80) }));
    r[`status_${vp.tag}`] = resp.status();
    if (vp.tag === 'mobile') {
      r.title = await page.title();
      r.canonical = await page.locator('link[rel=canonical]').first().getAttribute('href').catch(() => null);
      r.h1 = await page.locator('h1').count();
      r.jsonld = await page.locator('script[type="application/ld+json"]').count();
      const wa = await page.locator('a[href*="wa.me"], a[href*="whatsapp"], a[href*="/go/whatsapp"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
      r.whatsapp_links = wa.length;
      r.whatsapp_sample = wa[0] || null;
      r.overflow_x = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      r.robots_meta = await page.locator('meta[name=robots]').first().getAttribute('content').catch(() => null);
    }
    await page.screenshot({ path: `${outDir}/screenshots/${name}-${vp.tag}.png`, fullPage: false });
    r[`console_errors_${vp.tag}`] = consoleErrors;
    await ctx.close();
  }
  const origin = new URL(url).origin;
  const nf = await fetch(origin + '/pagina-que-nao-existe-' + Date.now(), { redirect: 'manual' }).catch(() => null);
  r.status_404 = nf ? nf.status : 'ERR';
  for (const f of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
    const x = await fetch(`${origin}/${f}`, { redirect: 'follow' }).catch(() => null);
    r[f] = x ? x.status : 'ERR';
  }
  results.push(r);
  console.log(JSON.stringify(r));
}
fs.writeFileSync(`${outDir}/smoke.json`, JSON.stringify(results, null, 2));
await browser.close();
