import { mergeApplicationConfig } from '@angular/core';
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { RenderMode, provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app/app.config';
import { sitePages } from './app/site-pages';
import { SiteShell } from './app/site-shell';

const config = mergeApplicationConfig(appConfig, {
  providers: [provideServerRendering(withRoutes([
    ...sitePages.map(page => ({ path: page.path.slice(1), renderMode: RenderMode.Prerender as const })),
    { path: '**', renderMode: RenderMode.Client },
  ]))],
});

export default (context: BootstrapContext) => bootstrapApplication(SiteShell, config, context);
