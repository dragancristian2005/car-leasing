import { inject, Injectable } from '@angular/core';
import { AuthService, BaseFacadeService } from 'shared-lib';
import { Router } from '@angular/router';
import { finalize, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService extends BaseFacadeService {
  private authService = inject(AuthService);
  private router = inject(Router);

  whoami() {
    this.isLoading.set(true);
    return this.authService.whoami().pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }
}
