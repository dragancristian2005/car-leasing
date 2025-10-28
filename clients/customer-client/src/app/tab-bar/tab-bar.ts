import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-tab-bar',
  imports: [RouterLink, MatButton, NgOptimizedImage],
  templateUrl: './tab-bar.html',
  styleUrl: './tab-bar.scss',
})
export class TabBar {
  isLoggedIn = signal(false);
  userPhotoUrl = computed(() => {
    if (this.isLoggedIn()) {
      return 'replace with user photo url';
    } else {
      return '';
    }
  });
}
