import { inject, Injectable, signal } from '@angular/core';
import { AuthService } from 'shared-lib';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { finalize, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService {
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  isLoading = signal(false);

  whoami() {
    this.isLoading.set(true);
    return this.authService.whoami().pipe(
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
