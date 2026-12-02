import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { translations } from './site-content';
import { SiteLanguage } from './site-language';
import { Language, PageId, SitePage, languages, pagePath, siteOrigin } from './site-pages';

const brand = 'MAR.tech';
const titles: Record<Language, Record<PageId, string>> = {
  en: {
    home: 'Smart Home Automation in Egypt',
    knx: 'KNX Home & Building Automation in Egypt',
    zigbee: 'Zigbee Smart Home Automation in Egypt',
  },
  ar: {
    home: 'أنظمة سمارت هوم في مصر',
    knx: 'أنظمة KNX للمنازل والمباني في مصر',
    zigbee: 'أنظمة Zigbee للمنازل الذكية في مصر',
  },
};

const descriptions: Record<Language, Record<PageId, string>> = {
  en: {
    home: translations.en.description,
    knx: 'MAR.tech designs KNX automation for homes, hotels, and commercial spaces in Egypt, integrating lighting, climate, and curtain controls.',
    zigbee: 'Explore Zigbee smart home systems in Egypt with MAR.tech, from ORVIBO control panels and switches to compatible lighting, curtains, and climate control.',
  },
  ar: {
    home: translations.ar.description,
    knx: 'تصمّم MAR.tech أنظمة KNX للمنازل والفنادق والمباني التجارية في مصر، لدمج التحكم في الإضاءة والتكييف والستائر في نظام واحد.',
    zigbee: 'تعرّف على حلول Zigbee للمنازل الذكية في مصر من MAR.tech، ومنها لوحات ومفاتيح ORVIBO والتحكم في الإضاءة والستائر والتكييف.',
  },
};

function structuredData({ id, language, path }: SitePage, image: string) {
  const copy = translations[language];
  const protocol = id === 'home' ? undefined : copy.protocols[id];
  const url = `${siteOrigin}${path}`;
  const organization = `${siteOrigin}/#organization`;
  const website = `${siteOrigin}/#website`;
  const egypt = { '@type': 'Country', name: 'Egypt', identifier: 'EG' };
  const name = protocol?.heading ?? copy.hero.eyebrow;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': organization, name: brand, url: `${siteOrigin}/`,
        description: translations.en.description,
        logo: { '@type': 'ImageObject', url: `${siteOrigin}/apple-touch-icon.png`, width: 180, height: 180 },
        areaServed: egypt,
      },
      {
        '@type': 'WebSite', '@id': website, name: brand, alternateName: 'MAR.tech Smart Solutions',
        url: `${siteOrigin}/`, inLanguage: [...languages], publisher: { '@id': organization },
      },
      {
        '@type': 'WebPage', '@id': `${url}#webpage`, url, name: titles[language][id],
        description: descriptions[language][id], inLanguage: language, isPartOf: { '@id': website },
        primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 },
        mainEntity: { '@id': `${url}#service` },
        ...(protocol ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      },
      {
        '@type': 'Service', '@id': `${url}#service`, name, url, areaServed: egypt,
        description: protocol?.detail ?? copy.description, provider: { '@id': organization },
        ...(!protocol ? { serviceType: copy.solutions.cards.map(card => card.title) } : {}),
      },
      ...(protocol ? [{
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: copy.protocolPage.home, item: `${siteOrigin}${pagePath('home', language)}` },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      }] : []),
    ],
  };
}

@Injectable({ providedIn: 'root' })
export class SiteSeo {
  private readonly document = inject(DOCUMENT);
  private readonly language = inject(SiteLanguage);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    effect(() => this.update(this.language.page()));
  }

  private update(page: SitePage): void {
    const { id, language, path } = page;
    const title = `${titles[language][id]} | ${brand}`;
    const canonical = `${siteOrigin}${path}`;
    const description = descriptions[language][id];
    const image = `${siteOrigin}/media/share-${id}.jpg`;
    const locale = language === 'ar' ? 'ar_EG' : 'en_EG';
    const copy = translations[language];
    const imageAlt = id === 'home' ? copy.hero.imageAlt : copy.protocols[id].heading;

    this.title.setTitle(title);
    for (const [name, content] of Object.entries({
      description,
      robots: 'max-image-preview:large',
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': imageAlt,
    })) this.meta.updateTag({ name, content });

    for (const [property, content] of Object.entries({
      'og:type': 'website',
      'og:title': title,
      'og:description': description,
      'og:url': canonical,
      'og:site_name': brand,
      'og:locale': locale,
      'og:locale:alternate': language === 'ar' ? 'en_EG' : 'ar_EG',
      'og:image': image,
      'og:image:type': 'image/jpeg',
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': imageAlt,
    })) this.meta.updateTag({ property, content });

    this.setLink('canonical', canonical);
    for (const code of languages) this.setLink('alternate', `${siteOrigin}${pagePath(id, code)}`, code);
    this.setLink('alternate', `${siteOrigin}${pagePath(id, 'en')}`, 'x-default');

    let schema = this.document.getElementById('martech-structured-data');
    if (!schema) {
      schema = this.document.createElement('script');
      schema.id = 'martech-structured-data';
      schema.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(structuredData(page, image)).replace(/</g, '\\u003c');
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = `link[rel="${rel}"]${hreflang ? `[hreflang="${hreflang}"]` : ''}`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }
}
