import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CarsFacadeService } from './services/cars-facade.service';
import { CarView } from 'shared-lib';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDeleteDialogComponent } from './dialogs/confirm-delete-dialog/confirm-delete-dialog.component';
import { CarDialogComponent } from './dialogs/car-dialog/car-dialog.component';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cars',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, MatIconModule, CurrencyPipe],
  templateUrl: './cars.component.html',
  styleUrl: './cars.component.scss'
})
export class CarsComponent implements OnInit {
  private carsFacade = inject(CarsFacadeService);
  private dialog = inject(MatDialog);

  cars = signal<CarView[]>([]);
  displayedColumns: string[] = ['brand', 'model', 'year', 'price', 'actions'];

  ngOnInit() {
    this.loadCars();
  }

  loadCars() {
    this.carsFacade.getAllCars().subscribe(cars => {
      this.cars.set(cars);
    });
  }

  openAddCarDialog() {
    const dialogRef = this.dialog.open(CarDialogComponent, {
      data: { car: null },
      width: '800px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.carsFacade.createCar(result).subscribe(() => {
          this.loadCars();
        });
      }
    });
  }

  openEditCarDialog(car: CarView) {
    const dialogRef = this.dialog.open(CarDialogComponent, {
      data: { car },
      width: '800px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const updatedCar = { ...car, ...result };
        this.carsFacade.updateCar(updatedCar).subscribe(() => {
          this.loadCars();
        });
      }
    });
  }

  openDeleteDialog(car: CarView) {
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: car
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.carsFacade.deleteCar(car.id).subscribe(() => {
          this.loadCars();
        });
      }
    });
  }
}
