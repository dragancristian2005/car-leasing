import { inject, Injectable } from '@angular/core';
import { AuthService, Role, BaseFacadeService } from 'shared-lib';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService extends BaseFacadeService {
  private authService = inject(AuthService);
  private router = inject(Router);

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
}
