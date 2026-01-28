import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { AuthService } from 'shared-lib';
import { AuthFacadeService } from './features/auth/services/auth-facade.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIcon],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private authService = inject(AuthService);
  private authFacade = inject(AuthFacadeService);

  isAuthenticated = this.authService.isAuthenticated;

  logout() {
    this.authFacade.logout();
  }
}
