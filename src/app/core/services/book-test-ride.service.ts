import { inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class TestRideService {

  private http = inject(HttpClient);

  bookTestRide(
    request: any
  ): Observable<void> {

    return this.http.post<void>(

      'https://localhost:7036/api/testRide/bookTestRide',

      request

    );

  }

}