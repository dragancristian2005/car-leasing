import { inject, Injectable } from '@angular/core';
import { AuthService, BaseFacadeService } from 'shared-lib';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService extends BaseFacadeService {
  private authService = inject(AuthService);
  private router = inject(Router);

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
}
