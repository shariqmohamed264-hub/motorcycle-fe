import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { inject } from '@angular/core';

import {
  MatSnackBar
} from '@angular/material/snack-bar';

import {
  catchError,
  throwError
} from 'rxjs';

export const errorInterceptor:
HttpInterceptorFn =
(req, next) => {

  const snackBar =
    inject(MatSnackBar);

  return next(req).pipe(

    catchError(
      (error: HttpErrorResponse) => {

        let message =
          'Something went wrong';

        if (
          error.error &&
          error.error.message
        ) {

          message =
            error.error.message;

        }

        snackBar.open(

          message,

          'Close',

          {
            duration: 3000,
            horizontalPosition:
              'right',
            verticalPosition:
              'top'
          }

        );

        return throwError(
          () => error
        );

      }
    )

  );

};