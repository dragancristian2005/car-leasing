import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AppointmentsFacadeService } from './services/appointments-facade.service';
import { Appointment } from 'shared-lib';
import { DatePipe, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule, DatePipe, TitleCasePipe],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.scss',
})
export class AppointmentsComponent implements OnInit {
  private appointmentsFacade = inject(AppointmentsFacadeService);

  appointments = signal<Appointment[]>([]);
  displayedColumns: string[] = ['date', 'type', 'customer', 'email', 'phone', 'notes'];

  ngOnInit() {
    this.loadAppointments();
  }

  loadAppointments() {
    this.appointmentsFacade.getAllAppointments().subscribe((appointments) => {
      this.appointments.set(appointments);
    });
  }
}
