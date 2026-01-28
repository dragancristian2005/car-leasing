import { inject, Injectable } from '@angular/core';
import { AuthService, Role } from 'shared-lib';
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
      next: (_) => {
        this.authService.whoami().subscribe({
          next: (user) => {
            if (user.role === Role.ADMIN) {
              this.router.navigate(['/']);
            } else {
              this.authService.logout();
              this.showSnackBar('Access denied. Admin privileges required.');
            }
          },
          error: (err) => {
             this.authService.logout();
             this.showSnackBar('Failed to verify user role.');
          }
        });
      },
      error: (err) => {
        console.error(err);
        this.showSnackBar(err.error?.message || 'Login failed');
      },
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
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
