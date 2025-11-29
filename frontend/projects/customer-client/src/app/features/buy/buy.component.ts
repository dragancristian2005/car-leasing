import { Component } from '@angular/core';
import { BuyFilterComponent } from './components/buy-filter/buy-filter.component';
import { NgOptimizedImage } from '@angular/common';
import { ListingComponent } from '../home/components/listing/listing.component';

@Component({
  selector: 'app-buy',
  imports: [BuyFilterComponent, ListingComponent],
  templateUrl: './buy.component.html',
  styleUrl: './buy.component.scss',
})
export class BuyComponent {}
