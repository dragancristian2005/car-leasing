import { Component, HostBinding, Input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-listing',
  imports: [MatIcon, NgOptimizedImage],
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.scss',
})
export class ListingComponent {
  @Input() size: 'large' | 'small' = 'large';

  // @HostBinding('class.size-large')
  // get isLarge() {
  //   return this.size === 'large';
  // }
  //
  // @HostBinding('class.size-small')
  // get isSmall() {
  //   return this.size === 'small';
  // }

  featuredListing1ImgLink =
    'https://images.unsplash.com/photo-1717082842911-9e55aeaf80cb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987';
}
