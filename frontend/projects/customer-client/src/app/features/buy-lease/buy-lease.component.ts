import { Component, inject } from '@angular/core';
import { BuyLeaseFilterComponent } from './components/buy-filter/buy-lease-filter.component';
import { ListingComponent } from '../home/components/listing/listing.component';
import { CarsFacadeService } from './services/cars-facade.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-buy-lease',
  imports: [BuyLeaseFilterComponent, ListingComponent, MatProgressSpinnerModule],
  templateUrl: './buy-lease.component.html',
  styleUrl: './buy-lease.component.scss',
})
export class BuyLeaseComponent {
  private carsFacadeService = inject(CarsFacadeService);
  cars = toSignal(this.carsFacadeService.browseCars(), { initialValue: [] });
  isLoading = this.carsFacadeService.isLoading;
}
