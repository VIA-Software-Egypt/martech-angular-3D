export const languages = ['en', 'ar'] as const;
export type Language = (typeof languages)[number];

export const pageIds = ['home', 'knx', 'zigbee'] as const;
export type PageId = (typeof pageIds)[number];

export interface SitePage {
  readonly id: PageId;
  readonly language: Language;
  readonly path: string;
}

export function pagePath(id: PageId, language: Language): string {
  const prefix = language === 'ar' ? '/ar' : '';
  return id === 'home' ? prefix || '/' : `${prefix}/${id}`;
}

export const sitePages: readonly SitePage[] = languages.flatMap(language =>
  pageIds.map(id => ({ id, language, path: pagePath(id, language) })),
);

export const defaultSiteOrigin = 'https://www.martecheg.com';

export function resolveSiteOrigin(configuredOrigin = defaultSiteOrigin): string {
  const url = new URL(configuredOrigin || defaultSiteOrigin);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('MARTECH_SITE_URL must be an HTTPS origin, such as https://www.example.com.');
  }

  return url.origin === 'https://martecheg.com' ? defaultSiteOrigin : url.origin;
}

declare const MARTECH_SITE_ORIGIN: string;
export const siteOrigin = typeof MARTECH_SITE_ORIGIN === 'string'
  ? MARTECH_SITE_ORIGIN
  : defaultSiteOrigin;
