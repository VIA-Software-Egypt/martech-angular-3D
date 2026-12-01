import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { App } from './app';
import { ProtocolPage } from './protocol-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter([
      { path: '', component: App, pathMatch: 'full' },
      { path: 'knx', component: ProtocolPage, data: { protocol: 'knx' } },
      { path: 'zigbee', component: ProtocolPage, data: { protocol: 'zigbee' } },
      { path: '**', redirectTo: '' },
    ], withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
  ],
};
