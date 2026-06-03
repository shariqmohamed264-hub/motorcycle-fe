import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../../shared/models/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
    private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7036/api/categories';

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.apiUrl);
  }
}
