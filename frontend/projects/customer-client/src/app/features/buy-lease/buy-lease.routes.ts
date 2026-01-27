import { Routes } from '@angular/router';
import { BuyLeaseComponent } from './buy-lease.component';
import { CarDetailsComponent } from './components/car-details/car-details.component';

export const BUY_LEASE_ROUTES: Routes = [
  {
    path: '',
    component: BuyLeaseComponent,
  },
  {
    path: ':id',
    component: CarDetailsComponent,
  },
];
