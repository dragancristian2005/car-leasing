import { inject, Injectable } from '@angular/core';
import { AppointmentService, BaseFacadeService } from 'shared-lib';
import { finalize, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppointmentFacadeService extends BaseFacadeService {
  private appointmentService = inject(AppointmentService);

  getUserAppointment() {
    this.isLoading.set(true);
    return this.appointmentService.getUserAppointments().pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }
}
