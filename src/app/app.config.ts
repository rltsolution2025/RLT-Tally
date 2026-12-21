import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

import { provideRouter, withInMemoryScrolling, UrlSerializer } from '@angular/router';

import { provideHttpClient, withFetch } from '@angular/common/http';

import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { routes, TrailingSlashUrlSerializer } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Browser error listeners
    provideBrowserGlobalErrorListeners(),

    // HTTP client with Fetch support
    provideHttpClient(withFetch()),

    // Angular routing and scroll configuration
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      }),
    ),

    // Server-side rendering hydration
    provideClientHydration(withEventReplay()),

    // Global trailing slash configuration
    {
      provide: UrlSerializer,
      useClass: TrailingSlashUrlSerializer,
    },
  ],
};
