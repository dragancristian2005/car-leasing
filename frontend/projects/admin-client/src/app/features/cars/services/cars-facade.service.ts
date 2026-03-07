import { inject, Injectable } from '@angular/core';
import { InventoryService, CarView, BaseFacadeService } from 'shared-lib';
import { tap, finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarsFacadeService extends BaseFacadeService {
  private inventoryService = inject(InventoryService);

  getAllCars() {
    this.isLoading.set(true);
    return this.inventoryService.browseCars({}).pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }

  createCar(car: CarView) {
    this.isLoading.set(true);
    return this.inventoryService.createCar(car).pipe(
      tap({
        next: () => this.showSnackBar('Car created successfully', 'Close'),
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }

  updateCar(car: CarView) {
    this.isLoading.set(true);
    return this.inventoryService.updateCar(car).pipe(
      tap({
        next: () => this.showSnackBar('Car updated successfully', 'Close'),
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }

  deleteCar(id: string) {
    this.isLoading.set(true);
    return this.inventoryService.deleteCar(id).pipe(
      tap({
        next: () => this.showSnackBar('Car deleted successfully', 'Close'),
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }
}
