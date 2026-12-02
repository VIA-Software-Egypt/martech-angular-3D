import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  ActivatedRouteSnapshot, BaseRouteReuseStrategy, RouteReuseStrategy, provideRouter,
  withInMemoryScrolling,
} from '@angular/router';
import { App } from './app';
import { ProtocolPage } from './protocol-page';
import { sitePages } from './site-pages';

class LocalizedPageReuse extends BaseRouteReuseStrategy {
  override shouldReuseRoute(future: ActivatedRouteSnapshot, current: ActivatedRouteSnapshot): boolean {
    const page = future.data['sitePage'];
    return super.shouldReuseRoute(future, current) ||
      (page !== undefined && page.id === current.data['sitePage']?.id);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    { provide: RouteReuseStrategy, useClass: LocalizedPageReuse },
    provideRouter([
      ...sitePages.map(page => ({
        path: page.path.slice(1),
        pathMatch: 'full' as const,
        component: page.id === 'home' ? App : ProtocolPage,
        data: { sitePage: page },
      })),
      { path: '**', redirectTo: '' },
    ], withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
  ],
};
