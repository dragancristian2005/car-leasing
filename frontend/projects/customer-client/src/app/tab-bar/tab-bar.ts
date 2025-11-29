import {Component, inject} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { NgOptimizedImage } from '@angular/common';
import {AuthService} from 'shared-lib';

@Component({
  selector: 'app-tab-bar',
  imports: [RouterLink, MatButton, NgOptimizedImage],
  templateUrl: './tab-bar.html',
  styleUrl: './tab-bar.scss',
})
export class TabBar {
  private authService = inject(AuthService);

  logout() {
    return this.authService.logout();
  }
}
