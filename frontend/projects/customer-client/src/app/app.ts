import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TabBar } from './tab-bar/tab-bar';
import { AuthService } from 'shared-lib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterOutlet, TabBar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private authService = inject(AuthService);
  protected readonly isAuthenticated = this.authService.isAuthenticated;
  protected readonly title = signal('customer-client');
}
