/*
 * Név: [Ide írd a neved]
 * Csoport: [Ide írd a csoportod]
 * Készítés dátuma: 2026. 12. 08.
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
