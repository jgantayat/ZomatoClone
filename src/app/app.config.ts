import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideNzI18n, en_US } from 'ng-zorro-antd/i18n';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideStore } from '@ngxs/store';
import { RestaurantState } from './store/restaurant/restaurants.state';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { UserState } from './store/user.stste';



export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), 
    provideZonelessChangeDetection(),
    provideHttpClient(withFetch()),
    provideAnimationsAsync(),
    provideNzI18n(en_US),
    provideStore([RestaurantState, UserState], {
      developmentMode: true  // freezes state with deep-freeze-strict
    })
  ]
};
