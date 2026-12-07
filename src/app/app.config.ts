import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { withComponentInputBinding } from '@angular/router';
import { withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { catchError } from 'rxjs';
import { AuthCustomService } from './core/auth/auth-custom.service';
import { of } from 'rxjs';
import { provideAppInitializer } from '@angular/core';
import { inject } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => {
      const auth = inject(AuthCustomService);
      return auth.refresh().pipe(catchError(() => of(null)));
    }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([errorInterceptor, AuthInterceptor])),
  ]
};
