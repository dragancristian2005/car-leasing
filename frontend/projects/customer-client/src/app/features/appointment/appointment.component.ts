import { Component, inject } from '@angular/core';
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
import { AppointmentPostRequest, AppointmentType } from './models/appointment.types';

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
export class AppointmentComponent {
  private fb = inject(FormBuilder);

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
  });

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
      };

      console.log('Booking submitted:', payload);
    }
  }

  protected readonly AppointmentType = AppointmentType;
}
