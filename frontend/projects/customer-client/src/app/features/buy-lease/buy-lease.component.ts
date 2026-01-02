import { Component, inject, signal } from '@angular/core';
import { BuyLeaseFilterComponent } from './components/buy-filter/buy-lease-filter.component';
import { ListingComponent } from '../home/components/listing/listing.component';
import { CarsFacadeService } from './services/cars-facade.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CarFilter, CarView } from 'shared-lib';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-buy-lease',
  imports: [BuyLeaseFilterComponent, ListingComponent, MatProgressSpinnerModule],
  templateUrl: './buy-lease.component.html',
  styleUrl: './buy-lease.component.scss',
})
export class BuyLeaseComponent {
  private carsFacadeService = inject(CarsFacadeService);

  private filter = signal<CarFilter>({});

  cars = toSignal(
    toObservable(this.filter).pipe(
      switchMap((filter) => this.carsFacadeService.browseCars(filter)),
    ),
    { initialValue: [] as CarView[] },
  );

  isLoading = this.carsFacadeService.isLoading;

  filterChange(filter: CarFilter) {
    this.filter.set(filter);
  }
}
