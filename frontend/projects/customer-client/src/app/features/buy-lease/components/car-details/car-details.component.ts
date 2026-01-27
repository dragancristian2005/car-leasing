import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CarsFacadeService } from '../../services/cars-facade.service';
import { CarView, AuthService, AppointmentPostRequest, AppointmentType } from 'shared-lib';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { AppointmentFacadeService } from '../../../appointment/services/appointment-facade.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-car-details',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
  ],
  templateUrl: './car-details.component.html',
  styleUrl: './car-details.component.scss',
})
export class CarDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private carsFacade = inject(CarsFacadeService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);
  private appointmentFacade = inject(AppointmentFacadeService);
  private snackBar = inject(MatSnackBar);

  car = signal<CarView | null>(null);
  isLoading = this.carsFacade.isLoading;
  currentImageIndex = signal(0);
  showBookingForm = signal(false);

  timeSlots: string[] = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '03:00 PM',
    '04:00 PM',
    '05:00 PM',
  ];

  bookingForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    date: [null as Date | null, Validators.required],
    time: ['', Validators.required],
    notes: [''],
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carsFacade.getCarById(id).subscribe((car) => {
        this.car.set(car);
      });
    }
  }

  nextImage() {
    const car = this.car();
    if (car && car.imageUrls && car.imageUrls.length > 0) {
      const length = car.imageUrls.length;
      this.currentImageIndex.update((i) => (i + 1) % length);
    }
  }

  prevImage() {
    const car = this.car();
    if (car && car.imageUrls && car.imageUrls.length > 0) {
      const length = car.imageUrls.length;
      this.currentImageIndex.update((i) => (i - 1 + length) % length);
    }
  }

  toggleBookingForm() {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login']);
      return;
    }
    this.showBookingForm.update((v) => !v);
  }

  submitBooking() {
    if (this.bookingForm.valid && this.car()) {
      const formValue = this.bookingForm.value;

      if (!formValue.date || !formValue.time) return;

      const dateObj = new Date(formValue.date);
      const timeString = formValue.time;
      const [time, modifier] = timeString.split(' ');
      let [hours, minutes] = time.split(':');

      if (hours === '12') hours = '00';
      if (modifier === 'PM') hours = (parseInt(hours, 10) + 12).toString();

      dateObj.setHours(parseInt(hours, 10), parseInt(minutes, 10));

      const payload: AppointmentPostRequest = {
        firstName: formValue.firstName || '',
        lastName: formValue.lastName || '',
        email: formValue.email || '',
        phone: formValue.phone || '',
        type: AppointmentType.TEST_DRIVE,
        appointmentDate: dateObj.toISOString(),
        notes: formValue.notes || '',
        carId: this.car()!.id,
      };

      this.appointmentFacade.createAppointment(payload).subscribe({
        next: () => {
          this.snackBar.open('Test drive request sent successfully!', 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'bottom',
          });
          this.showBookingForm.set(false);
          this.bookingForm.reset();
        },
      });
    }
  }
}
