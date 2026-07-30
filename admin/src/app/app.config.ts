import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MAT_ICON_DEFAULT_OPTIONS } from '@angular/material/icon';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { InMemoryWebApiModule } from 'angular-in-memory-web-api';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { InMemoryDataService } from './mock/in-memory-data.service';
import * as ordersEffects from './store/orders/orders.effects';
import { ordersFeature } from './store/orders/orders.feature';
import * as plansEffects from './store/plans/plans.effects';
import { plansFeature } from './store/plans/plans.feature';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideAnimationsAsync(),
    // index.html loads Material Symbols (the current icon font), not the
    // legacy Material Icons ligature font mat-icon defaults to.
    { provide: MAT_ICON_DEFAULT_OPTIONS, useValue: { fontSet: 'material-symbols-outlined' } },
    provideStore({
      [ordersFeature.name]: ordersFeature.reducer,
      [plansFeature.name]: plansFeature.reducer,
    }),
    provideEffects(ordersEffects, plansEffects),
    // The deployed demo intercepts HttpClient with an in-memory backend, so it
    // runs statically on GitHub Pages. Flip useMockApi off to hit the real
    // NestJS reference API in api/.
    ...(environment.useMockApi
      ? [
          importProvidersFrom(
            InMemoryWebApiModule.forRoot(InMemoryDataService, {
              apiBase: 'api/',
              delay: 300,
              passThruUnknownUrl: true,
            }),
          ),
        ]
      : []),
  ],
};
