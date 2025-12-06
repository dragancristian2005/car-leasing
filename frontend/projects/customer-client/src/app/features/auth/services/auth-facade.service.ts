import { inject, Injectable } from '@angular/core';
import { AuthService } from 'shared-lib';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService {
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  login(email: string, password: string) {
    this.authService.login({ email, password }).subscribe({
      next: (_) => this.router.navigate(['/']),
      error: (err) => {
        console.error(err);
        this.showSnackBar(err.error.message);
      },
    });
  }

  register(email: string, password: string, username: string, firstName: string, lastName: string) {
    this.authService.register({ email, password, username, firstName, lastName }).subscribe({
      next: (_) => this.router.navigate(['/']),
      error: (err) => {
        console.error(err);
        this.showSnackBar(err.error.message);
      },
    });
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
