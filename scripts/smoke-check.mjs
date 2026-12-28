// Smoke checks for the plan catalog, WhatsApp links and page metadata. Read-only: sends no messages.
//
//   pnpm smoke                    checks the last local build (run `pnpm build` first)
//   pnpm smoke https://some.url   checks a running site, such as a Vercel preview
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.mariniosiptv.vip';

// Written out here on purpose: a changed price in lib/plans.ts must fail until this is changed too.
const EXPECTED_PRICES = {
  3: { 1: '27.99', 2: '44.99', 3: '59.99' },
  6: { 1: '42.99', 2: '71.99', 3: '94.99' },
  12: { 1: '59.99', 2: '99.99', 3: '134.99' },
};
const EXPECTED_LABELS = { 1: '1 Device', 2: '2 Devices (Dual)', 3: '3 Devices' };
const ROUTES = ['/', '/pricing', '/setup', '/blog', '/about', '/contact', '/privacy', '/terms', '/refund-policy', '/dmca'];

let passed = 0;
const failures = [];
function check(name, ok, detail = '') {
  if (ok) passed += 1;
  else failures.push(detail === '' ? name : `${name}: ${detail}`);
}
const same = (name, actual, expected) =>
  check(name, actual === expected, `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);

// Loads a lib/*.ts file without a build step.
const modules = new Map();
function loadTs(file) {
  if (!modules.has(file)) {
    const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    const mod = { exports: {} };
    modules.set(file, mod);
    const requireTs = (id) => {
      if (!/^(\.|@\/)/.test(id)) throw new Error(`${file} imports ${id}, which this check cannot load`);
      const target = id.startsWith('@/') ? path.join(root, id.slice(2)) : path.resolve(path.dirname(file), id);
      return loadTs(`${target}.ts`);
    };
    new Function('module', 'exports', 'require', outputText)(mod, mod.exports, requireTs);
  }
  return modules.get(file).exports;
}
const lib = (name) => loadTs(path.join(root, 'lib', `${name}.ts`));

function checkCatalog() {
  const { DEVICE_LABELS, PLANS, PLAN_MONTHS, DEVICE_OPTIONS, buildOrderMessage, catalogOffers, price } = lib('plans');
  const { WHATSAPP_ENDPOINT, whatsappUrl } = lib('contact');

  same('plan durations', PLAN_MONTHS.join(), '3,6,12');
  same('device options', DEVICE_OPTIONS.join(), '1,2,3');
  same('number of offers', catalogOffers(SITE).length, 9);

  for (const months of [3, 6, 12]) {
    for (const devices of [1, 2, 3]) {
      const id = `${months} months, ${devices} device(s)`;
      const expected = EXPECTED_PRICES[months][devices];
      same(`price, ${id}`, price(months, devices), `$${expected}`);
      same(`device label, ${id}`, DEVICE_LABELS[devices], EXPECTED_LABELS[devices]);

      const message = buildOrderMessage(months, devices);
      same(
        `order message, ${id}`,
        message,
        [
          'Hello, I would like to order a Marinios IPTV subscription.',
          `Plan: ${PLANS[months].name}`,
          `Duration: ${months} months`,
          `Devices: ${devices}`,
          `Price shown: $${expected} USD`,
        ].join('\n'),
      );
      check(`order message has no emoji, ${id}`, !/\p{Extended_Pictographic}|\uFFFD/u.test(message));

      const url = new URL(whatsappUrl(message));
      same(`order link host, ${id}`, url.origin, new URL(WHATSAPP_ENDPOINT).origin);
      same(`order link keeps the message, ${id}`, url.searchParams.get('text'), message);
    }
  }

  for (const [months, devices] of [[1, 1], [3, 4]]) {
    let threw = false;
    try {
      buildOrderMessage(months, devices);
    } catch {
      threw = true;
    }
    check(`unknown plan is refused, ${months} months, ${devices} device(s)`, threw);
  }

  const typed = 'Olá 👍 & 50% off?\nline #2 + more';
  same('link keeps emoji and symbols a visitor types', new URL(whatsappUrl(typed)).searchParams.get('text'), typed);
}

const decode = (text) =>
  text
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

function attribute(html, tag, marker, name) {
  const found = (html.match(new RegExp(`<${tag}\\b[^>]*>`, 'g')) ?? []).find((item) => item.includes(marker));
  const value = found?.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
  return value === undefined ? undefined : decode(value);
}

const jsonLd = (html) =>
  [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

async function checkSite(base) {
  const get = async (route) => {
    const response = await fetch(new URL(route, base), { signal: AbortSignal.timeout(20_000) });
    return { status: response.status, headers: response.headers, text: await response.text() };
  };

  const sitemap = await get('/sitemap.xml');
  same('sitemap status', sitemap.status, 200);
  const listed = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  check('sitemap uses the site domain', listed.length > 0 && listed.every((url) => new URL(url).origin === SITE));
  const posts = listed.map((url) => new URL(url).pathname).filter((route) => route.startsWith('/blog/'));
  check('sitemap lists blog posts', posts.length > 0);

  const pages = new Map();
  await Promise.all(
    [...new Set([...ROUTES, ...posts])].map(async (route) => {
      const page = await get(route);
      pages.set(route, page);
      same(`${route} status`, page.status, 200);
      const title = decode(page.text.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
      page.title = title;
      check(`${route} title`, title.length >= 10 && !/undefined|\[object/.test(title), title || 'missing');
      const description = attribute(page.text, 'meta', 'name="description"', 'content') ?? '';
      check(`${route} description`, description.length >= 40, description || 'missing');
      const canonical = attribute(page.text, 'link', 'rel="canonical"', 'href');
      same(`${route} canonical`, canonical?.replace(/\/$/, ''), `${SITE}${route}`.replace(/\/$/, ''));
      check(`${route} loads no analytics before consent`, !/<script[^>]+googletagmanager/.test(page.text));
      try {
        jsonLd(page.text);
      } catch (error) {
        check(`${route} structured data is valid JSON`, false, error.message);
      }
    }),
  );
  const titles = [...pages.values()].map((page) => page.title);
  same('page titles are all different', new Set(titles).size, titles.length);

  const expectedOffers = Object.values(EXPECTED_PRICES).flatMap((row) => Object.values(row)).sort().join();
  for (const route of ['/', '/pricing']) {
    const offers = jsonLd(pages.get(route).text).flatMap((item) => item.offers ?? item.hasOfferCatalog?.itemListElement ?? []);
    same(`${route} structured data prices`, offers.map((offer) => offer.price).sort().join(), expectedOffers);
  }
  const table = pages.get('/pricing').text.match(/<table[\s\S]*?<\/table>/)?.[0].replace(/<!--.*?-->/g, '') ?? '';
  for (const amount of new Set(expectedOffers.split(','))) check(`/pricing table shows $${amount}`, table.includes(`$${amount}`));

  // The home page must not download the text of every article. Each article contains this marker.
  const marker = 'article-image';
  check('blog marker still exists in articles', posts.some((route) => pages.get(route).text.includes(marker)));
  const home = pages.get('/').text;
  const scripts = [...new Set([...home.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+\.js[^"]*)"/g)].map((m) => decode(m[1])))];
  check('home page scripts found', scripts.length > 0);
  const bodies = await Promise.all(scripts.map(async (src) => (await get(src)).text));
  check('home page does not ship article text', !home.includes(marker) && !bodies.some((body) => body.includes(marker)));

  same('robots.txt status', (await get('/robots.txt')).status, 200);
  const missing = await get('/smoke-check-missing-page');
  same('missing page status', missing.status, 404);
  check('missing page has no canonical', !missing.text.includes('rel="canonical"'));
  same('nosniff header', pages.get('/').headers.get('x-content-type-options'), 'nosniff');
}

async function startLocal() {
  if (!existsSync(path.join(root, '.next', 'BUILD_ID'))) throw new Error('No build found. Run `pnpm build` first.');
  const port = await new Promise((resolve, reject) => {
    const probe = createServer().once('error', reject);
    probe.listen(0, () => {
      const { port: free } = probe.address();
      probe.close(() => resolve(free));
    });
  });
  const next = path.join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [next, 'start', '-p', String(port)], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  for (const stream of [server.stdout, server.stderr]) stream.on('data', (chunk) => (log += chunk));
  const base = `http://localhost:${port}`;
  for (let attempt = 0; attempt < 100 && server.exitCode === null; attempt += 1) {
    try {
      await fetch(`${base}/robots.txt`);
      return { base, stop: () => server.kill() };
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  server.kill();
  throw new Error(`The local server did not start.\n${log}`);
}

checkCatalog();
const target = process.argv[2];
let local;
try {
  local = target ? undefined : await startLocal();
  await checkSite(target ?? local.base);
} catch (error) {
  failures.push(`site checks stopped: ${error.message}`);
} finally {
  local?.stop();
}

for (const failure of failures) console.error(`FAIL  ${failure}`);
console.log(`Smoke check of ${target ?? 'the local build'}: ${passed} passed, ${failures.length} failed`);
process.exitCode = failures.length ? 1 : 0;
