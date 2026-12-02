import { spawnSync } from 'node:child_process';
import { rename, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultSiteOrigin, languages, pagePath, sitePages } from '../src/app/site-pages.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const browser = resolve(root, 'dist/martech-angular/browser');
const url = new URL(process.env.MARTECH_SITE_URL || defaultSiteOrigin);
if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
  throw new Error('MARTECH_SITE_URL must be an HTTPS origin, such as https://www.example.com.');
}

const build = spawnSync(process.execPath, [
  resolve(root, 'node_modules/@angular/cli/bin/ng.js'), 'build',
  `--define=MARTECH_SITE_ORIGIN=${JSON.stringify(url.origin)}`,
], { cwd: root, stdio: 'inherit' });
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const entries = sitePages.map(({ id, path }) => {
  const alternates = [...languages, 'x-default'].map(language => {
    const target = pagePath(id, language === 'x-default' ? 'en' : language);
    return `    <xhtml:link rel="alternate" hreflang="${language}" href="${url.origin}${target}"/>`;
  });
  return ['  <url>', `    <loc>${url.origin}${path}</loc>`, ...alternates, '  </url>'].join('\n');
});

await Promise.all([
  ...sitePages.filter(page => page.path !== '/').map(({ path }) =>
    rename(resolve(browser, `.${path}/index.html`), resolve(browser, `.${path}.html`)),
  ),
  rm(resolve(browser, 'index.csr.html'), { force: true }),
  writeFile(resolve(browser, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries, '</urlset>', '',
  ].join('\n')),
  writeFile(resolve(browser, 'robots.txt'), `User-agent: *\nDisallow: /api/\n\nSitemap: ${url.origin}/sitemap.xml\n`),
]);
