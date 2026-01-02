import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CarFilter, CarView } from '../models/inventory.models';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/inventory';

  browseCars(filter?: CarFilter) {
    return this.http.post<CarView[]>(`${this.API_URL}/cars`, filter);
  }

  getAllBrands() {
    return this.http.get<string[]>(`${this.API_URL}/brands`);
  }
}
