import { Component, OnInit, OnDestroy, Output, inject, EventEmitter } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatInput } from '@angular/material/input';
import { MatSlider, MatSliderThumb } from '@angular/material/slider';
import { MatButton } from '@angular/material/button';
import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';
import { CarFilter, AcquisitionType } from 'shared-lib';
import { toSignal } from '@angular/core/rxjs-interop';
import { CarsFacadeService } from '../../services/cars-facade.service';

@Component({
  selector: 'app-buy-lease-filter',
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatSelect,
    MatInput,
    MatSlider,
    MatSliderThumb,
    MatButton,
    MatOption,
    MatError,
    MatRadioButton,
    MatRadioGroup,
    FormsModule,
  ],
  templateUrl: './buy-lease-filter.component.html',
  styleUrl: './buy-lease-filter.component.scss',
})
export class BuyLeaseFilterComponent implements OnInit, OnDestroy {
  @Output() filterChange = new EventEmitter<CarFilter>();

  private carsFacadeService = inject(CarsFacadeService);
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();

  allBrands = toSignal(this.carsFacadeService.getAllBrands());

  filterForm = this.fb.group({
    make: [null],
    minPrice: [null],
    maxPrice: [null],
    minHp: [200],
    acquisitionType: [null],
  });

  get make() {
    return this.filterForm.get('make');
  }
  get minPrice() {
    return this.filterForm.get('minPrice');
  }
  get maxPrice() {
    return this.filterForm.get('maxPrice');
  }
  get minHP() {
    return this.filterForm.get('minHp');
  }
  get acquisitionType() {
    return this.filterForm.get('acquisitionType');
  }

  ngOnInit() {
    this.filterForm.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe((values) => {
        this.filterChange.emit(values as CarFilter);
      });
  }

  resetFilters() {
    this.filterForm.reset({ minHp: 200, acquisitionType: null });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected readonly AcquisitionType = AcquisitionType;
}
