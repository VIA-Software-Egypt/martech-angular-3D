import assert from 'node:assert/strict';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import { createMartechServer } from '../server/server.mjs';
import { pagePath, resolveSiteOrigin, sitePages } from '../src/app/site-pages.ts';

const canonicalOrigin = resolveSiteOrigin(process.env.MARTECH_SITE_URL);
const server = createMartechServer();
let origin;

before(async () => {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  const closed = once(server, 'close');
  server.close();
  await closed;
});

const attribute = (tag, name) => tag?.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
const tags = (html, tag) => html.match(new RegExp(`<${tag}\\b[^>]*>`, 'g')) ?? [];
const headings = {
  en: { home: /Your home,/, knx: /KNX Smart Automation/, zigbee: /Zigbee Smart Automation/ },
  ar: { home: /كل تفاصيل بيتك/, knx: /الأتمتة الذكية بنظام KNX/, zigbee: /الأتمتة الذكية بنظام Zigbee/ },
};

test('The default and legacy production origins resolve to the final WWW host', () => {
  assert.equal(resolveSiteOrigin(), 'https://www.martecheg.com');
  assert.equal(resolveSiteOrigin('https://martecheg.com/'), 'https://www.martecheg.com');
  assert.equal(resolveSiteOrigin('https://staging.example.com/'), 'https://staging.example.com');
});

test('All six URLs expose localized content, routing, and SERP metadata in raw HTML', async () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const { id, language, path } of sitePages) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal(attribute(tags(html, 'html')[0], 'lang'), language, path);
    assert.equal(attribute(tags(html, 'html')[0], 'dir'), language === 'ar' ? 'rtl' : 'ltr', path);
    assert.equal(tags(html, 'h1').length, 1, path);
    assert.match(html.match(/<h1\b[^>]*>.*?<\/h1>/s)?.[0] ?? '', headings[language][id], path);
    assert.match(html, /\sngh="/);
    assert.match(html, /<main\b/);
    if (id === 'home') assert.match(html, /smart-living-room-640\.webp 640w/);

    const head = html.match(/<head>.*?<\/head>/s)[0];
    const links = tags(head, 'link');
    const canonical = links.filter(link => attribute(link, 'rel') === 'canonical');
    assert.equal(canonical.length, 1, path);
    assert.equal(attribute(canonical[0], 'href'), canonicalOrigin + path, path);
    const alternates = links.filter(link => attribute(link, 'rel') === 'alternate');
    assert.equal(alternates.length, 3, path);
    for (const code of ['en', 'ar', 'x-default']) {
      const tag = alternates.find(link => attribute(link, 'hreflang') === code);
      assert.equal(attribute(tag, 'href'), canonicalOrigin + pagePath(id, code === 'ar' ? 'ar' : 'en'), path);
    }

    const metas = tags(head, 'meta');
    const meta = (name, type = 'name') => attribute(metas.find(tag => attribute(tag, type) === name), 'content');
    const title = head.match(/<title>(.*?)<\/title>/s)?.[1];
    assert.ok(title?.includes('MAR.tech') && !titles.has(title), path);
    const description = meta('description');
    assert.ok(description && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
    assert.equal(meta('og:url', 'property'), canonicalOrigin + path, path);
    assert.equal(meta('og:title', 'property'), title, path);
    assert.equal(meta('og:description', 'property'), description, path);
    assert.equal(meta('og:locale', 'property'), `${language}_EG`, path);
    assert.equal(meta('og:image', 'property'), `${canonicalOrigin}/media/share-${id}.jpg`, path);
    assert.equal(meta('twitter:image'), meta('og:image', 'property'), path);
    assert.equal(meta('robots'), 'max-image-preview:large', path);

    const script = head.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s);
    const graph = JSON.parse(script?.[1] ?? '{}')['@graph'];
    const schema = type => graph.find(node => node['@type'] === type);
    assert.equal(schema('Organization').areaServed.identifier, 'EG', path);
    assert.equal(schema('Service').provider['@id'], schema('Organization')['@id'], path);
    assert.equal(schema('WebSite').name, 'MAR.tech', path);
    assert.equal(schema('WebPage').url, canonicalOrigin + path, path);
    assert.equal(schema('WebPage').inLanguage, language, path);
    assert.equal(schema('BreadcrumbList')?.itemListElement[0].item,
      id === 'home' ? undefined : canonicalOrigin + pagePath('home', language), path);

    const switcher = tags(html, 'a').find(tag => attribute(tag, 'class')?.includes('language-button'));
    assert.equal(attribute(switcher, 'href'), pagePath(id, language === 'en' ? 'ar' : 'en'), path);
    assert.ok(tags(html, 'a').some(tag => attribute(tag, 'href') === `${pagePath('home', language)}#consultation`), path);
  }
});

test('Sitemap and robots.txt expose every production URL and its translations', async () => {
  const response = await fetch(`${origin}/sitemap.xml`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^application\/xml/);
  const sitemap = await response.text();
  const entries = [...sitemap.matchAll(/<url>\s*(.*?)\s*<\/url>/gs)];
  assert.equal(entries.length, sitePages.length);
  for (const { id, path } of sitePages) {
    const entry = entries.find(match => match[1].includes(`<loc>${canonicalOrigin}${path}</loc>`))?.[1];
    assert.ok(entry, path);
    assert.ok(entry.includes(`hreflang="en" href="${canonicalOrigin}${pagePath(id, 'en')}"`), path);
    assert.ok(entry.includes(`hreflang="ar" href="${canonicalOrigin}${pagePath(id, 'ar')}"`), path);
    assert.ok(entry.includes(`hreflang="x-default" href="${canonicalOrigin}${pagePath(id, 'en')}"`), path);
  }
  const robots = await fetch(`${origin}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.equal(await robots.text(), `User-agent: *\nDisallow: /api/\n\nSitemap: ${canonicalOrigin}/sitemap.xml\n`);
});

test('Crawlers can fetch favicons and social images', async () => {
  const assets = {
    '/favicon.ico': ['image/x-icon'],
    '/favicon-96.png': ['image/png', 96],
    '/apple-touch-icon.png': ['image/png', 180],
    '/media/share-home.jpg': ['image/jpeg'],
    '/media/share-knx.jpg': ['image/jpeg'],
    '/media/share-zigbee.jpg': ['image/jpeg'],
    '/media/smart-living-room-640.webp': ['image/webp'],
    '/media/day-640.webp': ['image/webp'],
    '/media/engineering-plan-640.webp': ['image/webp'],
  };
  for (const [asset, [type, size]] of Object.entries(assets)) {
    const response = await fetch(origin + asset);
    assert.equal(response.status, 200, asset);
    assert.equal(response.headers.get('content-type'), type, asset);
    const contents = Buffer.from(await response.arrayBuffer());
    assert.ok(contents.length > 512, asset);
    if (size) {
      assert.equal(contents.readUInt32BE(16), size, asset);
      assert.equal(contents.readUInt32BE(20), size, asset);
    }
  }
});

test('Static text responses are compressed for supported clients', async () => {
  const headers = encoding => ({ 'Accept-Encoding': encoding });
  const compressed = await fetch(origin, { headers: headers('br, gzip') });
  const identity = await fetch(origin, { headers: headers('gzip;q=0, *;q=1') });
  assert.equal(compressed.headers.get('content-encoding'), 'gzip');
  assert.equal(identity.headers.get('content-encoding'), null);
  assert.equal(compressed.headers.get('vary'), 'Accept-Encoding');
  assert.equal(await compressed.text(), await identity.text());
});

test('Duplicate URLs redirect and unknown URLs return 404', async () => {
  for (const { path } of sitePages) {
    for (const alias of path === '/' ? ['/index.html'] : [`${path}/`, `${path}.html`, `${path}/index.html`]) {
      const response = await fetch(`${origin}${alias}?ref=search`, { redirect: 'manual' });
      assert.equal(response.status, 308, alias);
      assert.equal(response.headers.get('location'), `${path}?ref=search`, alias);
    }
  }
  const unknown = await fetch(`${origin}/ar/missing-page`);
  assert.equal(unknown.status, 404);
  assert.equal(unknown.headers.get('x-robots-tag'), 'noindex');
  assert.match(await unknown.text(), /Page not found/);
});
