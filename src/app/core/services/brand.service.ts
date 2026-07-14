import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Brand } from '../../shared/models/brand';
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: 'root',
})
export class BrandService {
    private http = inject(HttpClient);

  private apiUrl = `${environment.apiBaseUrl}/brands`;

  getBrands(): Observable<Brand[]> {
    return this.http.get<Brand[]>(this.apiUrl);
  }
}
