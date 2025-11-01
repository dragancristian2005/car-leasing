import { AfterViewInit, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AnimationService } from '../../core/animation.service';

@Component({
  selector: 'app-home',
  imports: [MatButton, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  host: { '[class.initial-load]': 'isInitialLoad()' },
})
export class HomeComponent implements AfterViewInit {
  private animationService = inject(AnimationService);

  isInitialLoad = this.animationService.isInitialLoad;

  ngAfterViewInit() {
    setTimeout(() => {
      this.animationService.isInitialLoad.set(false);
    }, 2500);
  }
}
