import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MotorcycleService {
    private http = inject(HttpClient); 

  getMotorcyclesByBrand(brandId : any): Observable<any> {
    let apiUrl = 'https://localhost:7036/api/motorcycle/getByBrand';
    return this.http.get<any>(apiUrl,
        {
      params: {
        brandId: brandId
      }
    });
  }

  getMotorcyclesByCategory(categoryId : any): Observable<any> {
    let apiUrl = 'https://localhost:7036/api/motorcycle/getByCategory';
    return this.http.get<any>(apiUrl,
        {
      params: {
        categoryId: categoryId
      }
    });
  }

  getMotorcycleDetails(id : any): Observable<any> {
    let apiUrl = 'https://localhost:7036/api/motorcycle/getDetails';
    return this.http.get<any>(apiUrl,
        {
      params: {
        id: id
      }
    });
  }

  search(keyword : any): Observable<any> {
    let apiUrl = 'https://localhost:7036/api/motorcycle/search';
    return this.http.get<any>(apiUrl,
        {
      params: {
        keyword : keyword
      }
    });
  }
}
