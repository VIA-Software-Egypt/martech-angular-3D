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

export const defaultSiteOrigin = 'https://martech-demo-3d.vercel.app';

declare const MARTECH_SITE_ORIGIN: string;
export const siteOrigin = typeof MARTECH_SITE_ORIGIN === 'string'
  ? MARTECH_SITE_ORIGIN
  : defaultSiteOrigin;
