import { inject, Injectable, signal } from '@angular/core';
import { InventoryService } from 'shared-lib';
import { MatSnackBar } from '@angular/material/snack-bar';
import { tap, finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CarsFacadeService {
  private inventoryService = inject(InventoryService);
  private snackBar = inject(MatSnackBar);

  isLoading = signal(false);

  browseCars() {
    this.isLoading.set(true);
    return this.inventoryService.browseCars().pipe(
      tap({
        error: (err) => this.showSnackBar(err.error.message),
      }),
      finalize(() => this.isLoading.set(false))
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
