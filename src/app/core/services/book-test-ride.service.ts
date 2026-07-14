import { inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { environment } from "../../../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class TestRideService {

  private http = inject(HttpClient);

  bookTestRide(
    request: any
  ): Observable<void> {

    return this.http.post<void>(

      `${environment.apiBaseUrl}/testRide/bookTestRide`,

      request

    );

  }

}