import { inject, Injectable } from '@angular/core';
import { InventoryService, CarFilter, BaseFacadeService } from 'shared-lib';
import { tap, finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarsFacadeService extends BaseFacadeService {
  private inventoryService = inject(InventoryService);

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

}
