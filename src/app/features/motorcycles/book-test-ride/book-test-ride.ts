import {Component,EventEmitter,inject,Input, Output} from '@angular/core';

import {FormBuilder,Validators,ReactiveFormsModule} from '@angular/forms';

import {MatSnackBar} from '@angular/material/snack-bar';
import { TestRideService } from '../../../core/services/book-test-ride.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {MatFormFieldModule} from '@angular/material/form-field';



@Component({
  selector: 'app-book-test-ride',
  standalone: true,
  imports: [
    CommonModule,

    ReactiveFormsModule,

    MatCardModule,

    MatFormFieldModule,

    MatInputModule,

    MatButtonModule
  ],
  templateUrl:
    './book-test-ride.html',
  styleUrl:
    './book-test-ride.scss'
})
export class BookTestRide {

  @Input()
  motorcycleId!: number;
  @Output()
  close =
    new EventEmitter<void>();

  @Output()
  bookingSuccess =
    new EventEmitter<void>();

  private testRideService = inject(TestRideService);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  bookRideForm =
    this.fb.group({

      bookingDate: [
        '',
        Validators.required
      ]

    });

 

  bookRide(): void {

    if (
      this.bookRideForm.invalid
    ) {

      this.bookRideForm.markAllAsTouched();

      return;

    }

    const request = {

      motorcycleId:
        this.motorcycleId,

      bookingDate:
        this.bookRideForm
          .value
          .bookingDate!

    };

    this.testRideService
      .bookTestRide(request)
      .subscribe({

        next: () => {

          this.snackBar.open(

            'Test ride booked successfully',

            'Close',

            {
              duration: 3000
            }

          );

          this.bookingSuccess.emit();

        }

      });

  }

  cancel(): void {

    this.close.emit();

  }

}