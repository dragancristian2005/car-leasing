import { inject, Injectable, signal } from '@angular/core';
import { InventoryService, CarView } from 'shared-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { tap, finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarsFacadeService {
  private inventoryService = inject(InventoryService);
  private snackBar = inject(MatSnackBar);

  isLoading = signal(false);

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

  private showSnackBar(message: string, action: string = 'Close') {
    this.snackBar.open(message, action, {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['error-snack-bar'],
    });
  }
}
