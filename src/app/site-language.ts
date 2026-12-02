import { DOCUMENT, Location } from '@angular/common';
import { Injectable, afterRenderEffect, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { translations } from './site-content';
import { PageId, SitePage, pagePath, sitePages } from './site-pages';

@Injectable({ providedIn: 'root' })
export class SiteLanguage {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly initialPath = this.location.path().split('?')[0].replace(/\/$/, '') || '/';
  private readonly initialPage = sitePages.find(page => page.path === this.initialPath) ?? sitePages[0];

  readonly page = computed(() => {
    if (!this.router.lastSuccessfulNavigation()) return this.initialPage;
    return (this.router.routerState.snapshot.root.firstChild?.data['sitePage'] as SitePage | undefined)
      ?? this.initialPage;
  });
  readonly code = computed(() => this.page().language);
  readonly rtl = computed(() => this.code() === 'ar');
  readonly text = computed(() => translations[this.code()]);
  readonly alternateCode = computed(() => this.rtl() ? 'en' : 'ar');
  private readonly alternateTree = computed(() => {
    const currentUrl = this.router.lastSuccessfulNavigation()?.finalUrl;
    return this.router.createUrlTree([pagePath(this.page().id, this.alternateCode())], {
      queryParams: currentUrl?.queryParams,
      fragment: currentUrl?.fragment ?? undefined,
    });
  });
  readonly alternateHref = computed(() => this.location.prepareExternalUrl(
    this.router.serializeUrl(this.alternateTree()),
  ));

  constructor() {
    this.updateDocument();
    // Update direction with the translated DOM so the previous text never uses the new direction.
    afterRenderEffect({ write: () => this.updateDocument() });
  }

  path(id: PageId = this.page().id): string {
    return pagePath(id, this.code());
  }

  switchLanguage(event: MouseEvent): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void this.router.navigateByUrl(this.alternateTree(), { scroll: 'manual' });
  }

  private updateDocument(): void {
    const root = this.document.documentElement;
    root.lang = this.code();
    root.dir = this.rtl() ? 'rtl' : 'ltr';
  }
}
