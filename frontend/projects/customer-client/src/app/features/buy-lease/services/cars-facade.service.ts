import { inject, Injectable, signal } from '@angular/core';
import { InventoryService, CarFilter } from 'shared-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { tap, finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarsFacadeService {
  private inventoryService = inject(InventoryService);
  private snackBar = inject(MatSnackBar);

  isLoading = signal(false);

  browseCars(filter?: CarFilter) {
    this.isLoading.set(true);
    return this.inventoryService.browseCars(filter).pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }

  getCarById(id: string) {
    this.isLoading.set(true);
    return this.inventoryService.getCarById(id).pipe(
      tap({
        error: (err) => this.showSnackBar(err.message),
      }),
      finalize(() => this.isLoading.set(false)),
    );
  }

  getAllBrands() {
    this.isLoading.set(true);
    return this.inventoryService.getAllBrands().pipe(
      tap({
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
