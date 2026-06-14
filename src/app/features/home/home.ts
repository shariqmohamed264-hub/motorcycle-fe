import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandService } from '../../core/services/brand.service';
import { Brand } from '../../shared/models/brand';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../shared/models/category';
import { CategoryService } from '../../core/services/category.service';
import { debounceTime, distinctUntilChanged, Observable, of, switchMap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MotorcycleService } from '../../core/services/motorcycle.service';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-home',
  imports: [CommonModule,
  FormsModule,
  MatTabsModule,
  MatCardModule,
  MatInputModule,
  MatIconModule,
  AsyncPipe,
  MatAutocompleteModule,
  ReactiveFormsModule,
  MatMenuModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  private brandService = inject(BrandService);
  private categoryService = inject(CategoryService);
  private motorcycleService = inject(MotorcycleService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  searchControl =
  new FormControl('');

  suggestions$ =
  this.searchControl.valueChanges.pipe(

    debounceTime(300),

    distinctUntilChanged(),

    switchMap(value => {

      if (!value || value.length < 2) {

        return of([]);

      }

      return this.motorcycleService.search(
        value
      );

    })

  );

  brands$ = this.brandService.getBrands();
  categories$ = this.categoryService.getCategories();
  selectedTabIndex = 0;
  userName = '';
  role = '';

ngOnInit() {
  this.route.queryParamMap.subscribe(params => {
    this.selectedTabIndex =
      params.get('tab') === 'category' ? 1 : 0;
  });
  this.userName =
    localStorage.getItem('userName') ?? '';

  this.role =
    localStorage.getItem('role') ?? '';
}

  navigateToBrand(id: number) {

  this.router.navigate(
    ['/motorcycles'],
    {
      queryParams: {
        brandId: id
      }
    }
  );
}

navigateToCategory(id: number) {

  this.router.navigate(
    ['/motorcycles'],
    {
      queryParams: {
        categoryId: id
      }
    }
  );
}

openDetails(
  id: number,
  event: any
): void {

  if (!event.isUserInput)
    return;

  this.router.navigate(
    ['/motorcycles/details'],
    {
      queryParams: {
        id: id
      }
    }
  );

}

logout(): void {

  localStorage.removeItem('token');

  this.router.navigate(['/']);
}

}
