import { InMemoryWebApiModule } from 'angular-in-memory-web-api';
import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { AppData } from './app-data';
import { FormsModule } from '@angular/forms';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(FormsModule, InMemoryWebApiModule.forRoot(AppData, { delay: 500 })),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
  ],
};
