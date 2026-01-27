import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthFacadeService } from './services/auth-facade.service';
import { AppointmentFacadeService } from './services/appointment-facade.service';
import { User } from 'shared-lib';
import { Appointment } from 'shared-lib';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-profile',
  imports: [
    DatePipe,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatIcon,
    MatProgressSpinner,
    MatTabsModule,
    TitleCasePipe,
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  private authFacade = inject(AuthFacadeService);
  private appointmentFacade = inject(AppointmentFacadeService);

  user = signal<User | null>(null);
  appointments = signal<Appointment[]>([]);

  isAuthLoading = this.authFacade.isLoading;
  isAppointmentLoading = this.appointmentFacade.isLoading;

  upcomingAppointments = signal<Appointment[]>([]);
  pastAppointments = signal<Appointment[]>([]);

  ngOnInit() {
    this.loadUserProfile();
  }

  private loadUserProfile() {
    this.authFacade.whoami().subscribe({
      next: (user) => {
        this.user.set(user);
        if (user && user.id) {
          this.loadUserAppointments();
        }
      },
    });
  }

  private loadUserAppointments() {
    this.appointmentFacade.getUserAppointment().subscribe({
      next: (appointments: Appointment[]) => {
        this.appointments.set(appointments);
        this.categorizeAppointments(appointments);
      },
    });
  }

  private categorizeAppointments(appointments: Appointment[]) {
    const now = new Date();
    const upcoming: Appointment[] = [];
    const past: Appointment[] = [];

    appointments.forEach((app) => {
      const appDate = new Date(app.appointmentDate);
      if (appDate >= now) {
        upcoming.push(app);
      } else {
        past.push(app);
      }
    });

    // Sort upcoming by date ascending (nearest first)
    upcoming.sort(
      (a, b) => new Date(a.appointmentDate).getTime() - new Date(b.appointmentDate).getTime(),
    );

    // Sort past by date descending (most recent first)
    past.sort(
      (a, b) => new Date(b.appointmentDate).getTime() - new Date(a.appointmentDate).getTime(),
    );

    this.upcomingAppointments.set(upcoming);
    this.pastAppointments.set(past);
  }
}
