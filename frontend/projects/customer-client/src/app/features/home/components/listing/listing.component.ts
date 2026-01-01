import { Component, input, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { NgOptimizedImage, TitleCasePipe } from '@angular/common';
import { CarView } from 'shared-lib';

@Component({
  selector: 'app-listing',
  imports: [MatIcon, NgOptimizedImage, TitleCasePipe],
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.scss',
})
export class ListingComponent implements OnInit {
  car = input.required<CarView>();
  featuredListing1ImgLink = '/assets/unavailable-car.jpg'; // !!! CHANGE AFTER IMPLEMENTING IMAGES

  ngOnInit() {
    console.log('new car new car', this.car());
  }
}
