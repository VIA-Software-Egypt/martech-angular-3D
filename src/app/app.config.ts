import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { App } from './app';
import { ProtocolPage } from './protocol-page';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter([
      { path: '', component: App, pathMatch: 'full' },
      { path: 'knx', component: ProtocolPage, data: { protocol: 'knx' }, title: 'KNX | MAR.tech' },
      { path: 'zigbee', component: ProtocolPage, data: { protocol: 'zigbee' }, title: 'Zigbee | MAR.tech' },
      { path: '**', redirectTo: '' },
    ], withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
  ],
};
