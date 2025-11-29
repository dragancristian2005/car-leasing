import { Component, OnInit, OnDestroy, Output, inject, EventEmitter } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { MatError, MatFormField } from '@angular/material/form-field';
import { MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatInput } from '@angular/material/input';
import { MatSlider, MatSliderThumb } from '@angular/material/slider';
import { MatButton } from '@angular/material/button';

export interface CarFilter {
  make: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  minHP: number | null;
}

@Component({
  selector: 'app-buy-filter',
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
  ],
  templateUrl: './buy-filter.component.html',
  styleUrl: './buy-filter.component.scss',
})
export class BuyFilterComponent implements OnInit, OnDestroy {
  @Output() filterChange = new EventEmitter<CarFilter>();

  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();

  mock_makes = ['Audi', 'BMW', 'Mercedes-Benz', 'Toyota', 'Honda'];
  filterForm = this.fb.group({
    make: [null],
    minPrice: [null],
    maxPrice: [null],
    minHP: [200],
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
    return this.filterForm.get('minHP');
  }

  ngOnInit() {
    this.filterForm.valueChanges
      .pipe(debounceTime(300), takeUntil(this.destroy$))
      .subscribe((values) => {
        this.filterChange.emit(values as CarFilter);
      });
  }

  resetFilters() {
    this.filterForm.reset({ minHP: 200 });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
