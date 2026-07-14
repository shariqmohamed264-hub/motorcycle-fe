import { CommonModule, Location } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { MotorcycleService } from '../../../core/services/motorcycle.service';
import { map, switchMap } from 'rxjs';
import { BookTestRide } from '../book-test-ride/book-test-ride';

@Component({
  selector: 'app-motorcycle-details',
  imports: [CommonModule,
  MatCardModule,
  MatButtonModule,
  MatIconModule,
  BookTestRide],
  templateUrl: './motorcycle-details.html',
  styleUrl: './motorcycle-details.scss',
})
export class MotorcycleDetails {
  private route = inject(ActivatedRoute);
  private motorcycleService = inject(MotorcycleService);
  private router = inject(Router);
  showBooking = false;
  showBookingDialog =
    signal(false);

  motorcycle$ = this.route.queryParamMap.pipe(

    map(params =>
        Number(params.get('id'))
    ),

    switchMap(id =>
        this.motorcycleService.getMotorcycleDetails(id)
    )

);

 openBookingDialog(): void {

    this.showBookingDialog.set(
      true
    );

  }

  closeBookingDialog(): void {

    this.showBookingDialog.set(
      false
    );

  }

  onBookingSuccess(): void {

    this.showBookingDialog.set(
      false
    );

  }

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
      this.router.navigate(['/home']);
    }
}
}
