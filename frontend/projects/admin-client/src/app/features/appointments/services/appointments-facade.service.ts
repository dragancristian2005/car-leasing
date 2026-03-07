import { inject, Injectable } from '@angular/core';
import { AppointmentService, Appointment, BaseFacadeService } from 'shared-lib';
import { tap, finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppointmentsFacadeService extends BaseFacadeService {
  private appointmentService = inject(AppointmentService);

  getAllAppointments() {
    this.isLoading.set(true);
    return this.appointmentService.getAllAppointments().pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }
}
