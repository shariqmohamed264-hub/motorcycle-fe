import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { map, of, switchMap, tap } from 'rxjs';
import { MotorcycleService } from '../../../core/services/motorcycle.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-motorcycle-list',
  imports: [CommonModule,
  MatButtonModule,
  MatIconModule,
  MatCardModule],
  templateUrl: './motorcycle-list.html',
  styleUrl: './motorcycle-list.scss',
})
export class MotorcycleList {
  private route = inject(ActivatedRoute);
  private motorcycleService = inject(MotorcycleService);
  private router = inject(Router);

isBrandView = false;

motorcycles$ = this.route.queryParamMap.pipe(

  tap(params => {

    this.isBrandView = params.has('brandId');

  }),

  switchMap(params => {

    const brandId = params.get('brandId');
    const categoryId = params.get('categoryId');

    if (brandId) {
      return this.motorcycleService.getMotorcyclesByBrand(brandId);
    }

    return this.motorcycleService.getMotorcyclesByCategory(categoryId!);
  })
);

viewDetails(id: number, navigateObj : any): void {

  this.router.navigate(
    ['motorcycles/details'],
    {
      queryParams: {
        id : id,
        isBrandView : this.isBrandView ? '1' : '0',
        navigateId : this.isBrandView ? navigateObj.brandId : navigateObj.categoryId
      }
    }
  );

}

goBack(): void {
  this.router.navigate(
    ['/home'],
    {
      queryParams: {
        tab: this.isBrandView ? 'brand' : 'category'
      }
    }
  );
}
}
