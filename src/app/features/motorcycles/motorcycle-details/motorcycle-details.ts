import { CommonModule, Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { MotorcycleService } from '../../../core/services/motorcycle.service';
import { map, switchMap } from 'rxjs';

@Component({
  selector: 'app-motorcycle-details',
  imports: [CommonModule,
  MatCardModule,
  MatButtonModule,
  MatIconModule],
  templateUrl: './motorcycle-details.html',
  styleUrl: './motorcycle-details.scss',
})
export class MotorcycleDetails {
  private route = inject(ActivatedRoute);
  private motorcycleService = inject(MotorcycleService);
  private router = inject(Router);

  motorcycle$ = this.route.queryParamMap.pipe(

    map(params =>
        Number(params.get('id'))
    ),

    switchMap(id =>
        this.motorcycleService.getMotorcycleDetails(id)
    )

);

goBack(){
  const isBrandView =
    this.route.snapshot.queryParamMap.get('isBrandView');
    const navigateId = this.route.snapshot.queryParamMap.get('navigateId');
    if(isBrandView == '1'){
      
      this.router.navigate(
    ['/motorcycles'],
    {
      queryParams: {
        brandId: navigateId
      }
    }
  );
    }
    else if(isBrandView == '0'){
      
      this.router.navigate(
    ['/motorcycles'],
    {
      queryParams: {
        categoryId: navigateId
      }
    }
  );
    }
    else{
      this.router.navigate(['/']);
    }
}
}
