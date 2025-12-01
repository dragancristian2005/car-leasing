import { Component } from '@angular/core';
import { BuyLeaseFilterComponent } from './components/buy-filter/buy-lease-filter.component';
import { NgOptimizedImage } from '@angular/common';
import { ListingComponent } from '../home/components/listing/listing.component';

@Component({
  selector: 'app-buy-lease',
  imports: [BuyLeaseFilterComponent, ListingComponent],
  templateUrl: './buy-lease.component.html',
  styleUrl: './buy-lease.component.scss',
})
export class BuyLeaseComponent {}
