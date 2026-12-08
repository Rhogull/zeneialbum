/*
 * Név: [Ide írd a neved]
 * Csoport: [Ide írd a csoportod]
 * Készítés dátuma: 2026. 12. 08.
 */

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
