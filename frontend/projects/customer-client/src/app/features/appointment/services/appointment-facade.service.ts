import { inject, Injectable, signal } from '@angular/core';
import { AppointmentService, AppointmentPostRequest } from 'shared-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppointmentFacadeService {
  private appointmentService = inject(AppointmentService);
  private snackBar = inject(MatSnackBar);

  isLoading = signal(false);

  createAppointment(appointmentData: AppointmentPostRequest) {
    this.isLoading.set(true);
    return this.appointmentService.createAppointment(appointmentData).pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }

  private showSnackBar(message: string, action: string = 'Close') {
    this.snackBar.open(message, action, {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['error-snack-bar'],
    });
  }
}
