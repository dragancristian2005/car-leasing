import { Component, Inject, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { CarView, Transmission, Fuel, AcquisitionType } from 'shared-lib';

@Component({
  selector: 'app-car-dialog',
  standalone: true,
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './car-dialog.component.html',
  styleUrl: './car-dialog.component.scss',
})
export class CarDialogComponent {
  private fb = inject(FormBuilder);

  carForm = this.fb.group({
    brand: ['', Validators.required],
    model: ['', Validators.required],
    year: [new Date().getFullYear(), [Validators.required, Validators.min(1900)]],
    price: [0, [Validators.required, Validators.min(0)]],
    vin: ['', Validators.required],
    type: ['', Validators.required],
    transmission: [Transmission.MANUAL, Validators.required],
    weight: [0, Validators.required],
    fuel: [Fuel.PETROL, Validators.required],
    color: ['', Validators.required],
    mileage: [0, Validators.required],
    hp: [0, Validators.required],
    maxSpeed: [0, Validators.required],
    maxCapacity: [0, Validators.required],
    acquisition_type: [AcquisitionType.PURCHASE, Validators.required],
  });

  transmissions = Object.values(Transmission);
  fuels = Object.values(Fuel);
  acquisitionTypes = Object.values(AcquisitionType);

  constructor(
    public dialogRef: MatDialogRef<CarDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { car?: CarView }
  ) {
    if (data?.car) {
      this.carForm.patchValue(data.car as any);
    }
  }

  onSubmit() {
    if (this.carForm.valid) {
      this.dialogRef.close(this.carForm.value);
    }
  }
}
