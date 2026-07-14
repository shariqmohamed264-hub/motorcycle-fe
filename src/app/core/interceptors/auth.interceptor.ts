import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  catchError,
  switchMap,
  throwError
} from 'rxjs';

import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (

  req,
  next

) => {

  const authService = inject(AuthService);

  const router = inject(Router);

  const token =
    localStorage.getItem('token');

  if (token) {

    req = req.clone({

      setHeaders: {

        Authorization:
          `Bearer ${token}`

      }

    });

  }

  return next(req).pipe(

    catchError((error: HttpErrorResponse) => {

      // Ignore refresh endpoint itself
      if (
        error.status !== 401 ||
        req.url.includes('/auth/refresh')
      ) {

        return throwError(() => error);

      }

      return authService
        .refreshToken()
        .pipe(

          switchMap(response => {

            localStorage.setItem(
              'token',
              response.token
            );

            localStorage.setItem(
              'refreshToken',
              response.refreshToken
            );

            const retryRequest =
              req.clone({

                setHeaders: {

                  Authorization:
                    `Bearer ${response.token}`

                }

              });

            return next(retryRequest);

          }),

          catchError(refreshError => {

            localStorage.clear();

            router.navigate(['/']);

            return throwError(
              () => refreshError
            );

          })

        );

    })

  );

};