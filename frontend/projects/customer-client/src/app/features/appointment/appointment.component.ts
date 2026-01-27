import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatOption } from '@angular/material/core';
import { MatSelect } from '@angular/material/select';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { CarsFacadeService } from '../buy-lease/services/cars-facade.service';
import { CarView, AppointmentPostRequest, AppointmentType } from 'shared-lib';
import { AppointmentFacadeService } from './services/appointment-facade.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-appointment',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatDatepickerToggle,
    MatDatepicker,
    MatOption,
    MatSelect,
    MatIcon,
    MatButton,
    MatInput,
    MatDatepickerInput,
  ],
  templateUrl: './appointment.component.html',
  styleUrl: './appointment.component.scss',
})
export class AppointmentComponent implements OnInit {
  private fb = inject(FormBuilder);
  private carsFacade = inject(CarsFacadeService);
  private appointmentFacade = inject(AppointmentFacadeService);
  private snackBar = inject(MatSnackBar);

  isAppointmentLoading = this.appointmentFacade.isLoading;
  isCarsLoading = this.carsFacade.isLoading;
  availableCars = signal<CarView[]>([]);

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

  appointmentForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    type: ['', Validators.required],
    date: [null as Date | null, Validators.required],
    time: ['', Validators.required],
    notes: [''],
    carId: [''],
  });

  ngOnInit() {
    this.appointmentForm.get('type')?.valueChanges.subscribe((type) => {
      if (type === AppointmentType.TEST_DRIVE) {
        this.loadCars();
        this.appointmentForm.get('carId')?.setValidators(Validators.required);
      } else {
        this.appointmentForm.get('carId')?.clearValidators();
        this.appointmentForm.get('carId')?.setValue('');
      }
      this.appointmentForm.get('carId')?.updateValueAndValidity();
    });
  }

  onSubmit() {
    if (this.appointmentForm.valid) {
      const formValue = this.appointmentForm.value;

      if (!formValue.date || !formValue.time) {
        return;
      }

      const dateObj = new Date(formValue.date);

      const timeString = formValue.time;
      const [time, modifier] = timeString.split(' ');
      let [hours, minutes] = time.split(':');

      if (hours === '12') {
        hours = '00';
      }
      if (modifier === 'PM') {
        hours = (parseInt(hours, 10) + 12).toString();
      }

      dateObj.setHours(parseInt(hours, 10), parseInt(minutes, 10));

      const payload: AppointmentPostRequest = {
        firstName: formValue.firstName || '',
        lastName: formValue.lastName || '',
        email: formValue.email || '',
        phone: formValue.phone || '',
        type: formValue.type as AppointmentType,
        appointmentDate: dateObj.toISOString(),
        notes: formValue.notes || '',
        ...(formValue.carId ? { carId: formValue.carId } : {}),
      };

      this.appointmentFacade.createAppointment(payload).subscribe({
        next: () => {
          this.snackBar.open('Appointment booked successfully!', 'Close', {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'bottom',
          });
          this.appointmentForm.reset();
        },
      });
    }
  }

  private loadCars() {
    if (this.availableCars().length === 0)
      this.carsFacade.browseCars({}).subscribe((cars) => this.availableCars.set(cars));
  }

  protected readonly AppointmentType = AppointmentType;
}
