import { Component, input, inject, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { TitleCasePipe } from '@angular/common';
import { CarView } from 'shared-lib';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listing',
  imports: [MatIcon, TitleCasePipe],
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.scss',
})
export class ListingComponent {
  private router = inject(Router);
  car = input.required<CarView>();
  featuredListing1ImgLink = '/assets/unavailable-car.jpg'; // !!! CHANGE AFTER IMPLEMENTING IMAGES

  viewDetails() {
    console.log('car', this.car());
    console.log('car id', this.car().id);
    this.router.navigate(['/buy-lease/', this.car().id]);
  }
}
