import { AfterViewInit, Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AnimationService } from '../../core/animation.service';
import { MatIconModule } from '@angular/material/icon';
import { ListingComponent } from './components/listing/listing.component';
import { TeamMemberComponent } from './components/team-member/team-member.component';
import { NgOptimizedImage } from '@angular/common';
import { OnScrollAnimation } from '../../shared/directives/on-scroll-animation';
import { ReviewComponent } from './components/review/review.component';

@Component({
  selector: 'app-home',
  imports: [
    MatButton,
    RouterLink,
    MatIconModule,
    ListingComponent,
    TeamMemberComponent,
    NgOptimizedImage,
    OnScrollAnimation,
    ReviewComponent,
  ],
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
