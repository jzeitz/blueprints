// Scans every page listed in the site's sitemap.xml with axe-core, plus the home page
// with search results open, and writes
// results.json: [{ url, path, violations: [{ id, impact, help, helpUrl, nodes: [...] }] }]
import { writeFileSync } from 'node:fs';
import puppeteer from 'puppeteer';
import { AxePuppeteer } from '@axe-core/puppeteer';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const SEARCH_QUERY = 'encapsulation';

const base = process.argv[2];
if (!base) {
  console.error('usage: node scan.mjs <site-base-url>');
  process.exit(2);
}
const siteBase = base.endsWith('/') ? base : `${base}/`;

const sitemap = await (await fetch(new URL('sitemap.xml', siteBase))).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim(), siteBase).href);
if (urls.length === 0) {
  console.error(`No URLs found in ${siteBase}sitemap.xml`);
  process.exit(1);
}

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
const results = [];

async function scan(url, label, prepare) {
  const page = await browser.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
    if (prepare) await prepare(page);
    const { violations } = await new AxePuppeteer(page).withTags(TAGS).analyze();
    console.log(`${violations.length === 0 ? 'PASS' : 'FAIL'} ${label} (${violations.length} rule(s))`);
    results.push({
      url,
      path: label,
      violations: violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        helpUrl: v.helpUrl,
        nodes: v.nodes.map((n) => ({ target: n.target.join(' '), html: n.html, summary: n.failureSummary })),
      })),
    });
  } finally {
    await page.close();
  }
}

try {
  for (const url of urls) await scan(url, new URL(url).pathname);

  // The search UI only renders results after typing, so check that state explicitly.
  // If search itself is broken, still write the page results, but fail the job.
  await scan(siteBase, `${new URL(siteBase).pathname} (search results)`, async (page) => {
    const trigger = await page.waitForSelector('pagefind-modal-trigger button', { timeout: 15000 });
    await trigger.click();
    const input = await page.waitForSelector('pagefind-modal input[type="search"]', { visible: true, timeout: 15000 });
    await input.type(SEARCH_QUERY);
    await page.waitForSelector('pagefind-modal a[href]', { visible: true, timeout: 15000 });
    await page.waitForNetworkIdle({ idleTime: 500 });
  }).catch((err) => {
    console.error(`ERROR search results scan: ${err.message}`);
    process.exitCode = 1;
  });
} finally {
  await browser.close();
}

writeFileSync('results.json', JSON.stringify(results, null, 2));
