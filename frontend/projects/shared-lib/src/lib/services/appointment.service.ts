import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AppointmentPostRequest, Appointment } from '../models/appointment.models';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/appointment';

  createAppointment(appointmentData: AppointmentPostRequest) {
    return this.http.post<AppointmentPostRequest>(`${this.API_URL}/create`, appointmentData);
  }

  getUserAppointments() {
    return this.http.get<Appointment[]>(`${this.API_URL}/history`);
  }

  getAllAppointments() {
    return this.http.get<Appointment[]>(`${this.API_URL}/getAll`);
  }
}
