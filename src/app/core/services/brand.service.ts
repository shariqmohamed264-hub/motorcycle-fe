import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Brand } from '../../shared/models/brand';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
    private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7036/api/brands';

  getBrands(): Observable<Brand[]> {
    return this.http.get<Brand[]>(this.apiUrl);
  }
}
