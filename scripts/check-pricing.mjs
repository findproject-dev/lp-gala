import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';
import { packages, addons, included, catalogTranslations, addonPrice } from '../src/data/pricing.ts';

assert.deepEqual(packages.map(p => p.price), [249000, 499000, 899000, 1499000, 5599000, null, null]);
assert.deepEqual(packages.map(p => p.revisions), [1, 1, 2, 3, 3, 3, 3]);
assert.equal(packages.length, 7);
assert.equal(addons.length, 11);
assert.equal(included.length, 7);
assert.equal(packages[2].sections[0], 'Hingga 10–12 Section');
assert.equal(packages[4].features[2][0], 'Import 50 Produk Awal');
assert.equal(packages[5].features.length, 10);
assert.equal(packages[6].features.length, 8);
for (const lang of ['id', 'en']) {
  const dict = catalogTranslations(lang);
  assert.equal(dict['pricing.inc.1.title'].includes('.my.id'), true);
  assert.equal(dict['pricing.inc.1.title'].includes('.com'), true);
  assert.equal(dict['pricing.faq.2.a'], dict['faq.a9']);
  addons.forEach((a, i) => assert.equal(dict[`pricing.addon.${i}.price`], addonPrice(a, lang)));
  for (const plan of packages) assert.ok(dict[`pkg.${plan.id}.wa`].includes(dict[`pkg.${plan.id}.price`]));
}

const root = resolve('dist');
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const target = resolve(root, '.' + pathname, extname(pathname) ? '' : 'index.html');
    if (!target.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
    res.setHeader('Content-Type', types[extname(target)] || 'application/octet-stream');
    res.end(await readFile(target));
  } catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
let browser;
try {
  browser = await chromium.launch({ headless: true });
  await mkdir('.local/pricing-evidence', { recursive: true });
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const lang of ['id', 'en']) {
    const prefix = lang === 'id' ? '' : '/en';
    const dict = catalogTranslations(lang);
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`${base}${prefix}/pricing/`);
      await page.waitForLoadState('networkidle');
      assert.equal(await page.locator('.pricing-card').count(), 7);
      assert.equal(await page.locator('#pricing-addons dl > div').count(), 11);
      const catalogNodes = await page.locator('[data-i18n]').evaluateAll(nodes => nodes.map(node => [node.dataset.i18n, node.textContent]));
      for (const [key, content] of catalogNodes) if (key in dict) assert.equal(content, dict[key], key);
      for (const plan of packages) {
        assert.equal(await page.locator(`#panel-website [data-i18n="pkg.${plan.id}.price"]`).textContent(), dict[`pkg.${plan.id}.price`]);
        const link = await page.locator(`#panel-website [data-i18n-wa="pkg.${plan.id}.wa"]`).getAttribute('href');
        assert.equal(new URL(link).searchParams.get('text'), dict[`pkg.${plan.id}.wa`]);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await page.locator('[data-modal-target="modal-starter"]').click();
      await page.locator('#modal-starter').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#modal-starter [data-i18n="pkg.starter.g0.f1"]').textContent(), dict['pkg.starter.g0.f1']);
      await page.keyboard.press('Escape');
      await page.locator('#modal-starter').waitFor({ state: 'hidden' });
      await page.locator('#tab-redesign').click();
      assert.equal(await page.locator('#panel-redesign .pricing-card').count(), 0);
      assert.ok(await page.locator('#panel-redesign a').isVisible());
      assert.equal(new URL(await page.locator('#panel-redesign a').getAttribute('href')).hostname, 'wa.me');
      await page.locator('#tab-website').click();
      await page.screenshot({ path: `.local/pricing-evidence/${lang}-${width}.png`, fullPage: true });
    }
    await page.goto(`${base}${prefix}/contact/`);
    assert.equal(await page.locator('#wa-type option').count(), 9);
    await page.locator('#wa-name').fill('QA');
    await page.locator('#wa-business').fill('QA Business');
    await page.locator('#wa-type').selectOption('starter');
    await page.locator('#wa-budget').selectOption('budget-1');
    await page.locator('#wa-desc').fill('Landing page');
    await page.evaluate(() => { window.open = url => { window.__qaWhatsApp = url; return null; }; });
    await page.locator('#wa-submit').click();
    await page.waitForFunction(() => window.__qaWhatsApp);
    const message = new URL(await page.evaluate(() => window.__qaWhatsApp)).searchParams.get('text');
    assert.ok(message.includes(dict['pkg.starter.option']));
    // Scan all generated routes for obsolete public prices and unresolved copy.
    for (const route of ['', '/pricing', '/faq', '/layanan', '/tentang', '/contact', '/portfolio']) {
      await page.goto(`${base}${prefix}${route}/`);
      const body = await page.locator('body').innerText();
      assert.doesNotMatch(body, /Rp(?:699\.000|2\.699\.000|5\.999\.000|299\.000|999\.000|2\.499\.000)|\bAUD\b|A\$|undefined/);
      const missing = await page.locator('[data-i18n]').evaluateAll(nodes => nodes.filter(n => !n.textContent.trim()).map(n => n.dataset.i18n));
      assert.deepEqual(missing, []);
    }
    await page.goto(`${base}${prefix}/pricing/`);
    const nextLang = lang === 'id' ? 'en' : 'id';
    await page.locator('.lang-toggle:visible').click();
    await page.locator(`.lang-option[data-lang="${nextLang}"]:visible`).click();
    assert.equal(await page.locator('html').getAttribute('lang'), nextLang);
    assert.equal(await page.locator('#panel-website [data-i18n="pkg.spark.price"]').textContent(), catalogTranslations(nextLang)['pkg.spark.price']);
  }
  assert.deepEqual(errors, []);
  console.log('PASS: catalog, 14 routes, ID/EN and language switching, desktop/tablet/mobile, all catalog copy, modals, WhatsApp links, contact form, no obsolete prices or browser errors.');
} finally {
  await browser?.close();
  await new Promise(r => server.close(r));
}
