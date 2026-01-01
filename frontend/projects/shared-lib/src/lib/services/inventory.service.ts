import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CarView } from '../models/inventory.models';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/api/inventory';

  browseCars() {
    return this.http.get<CarView[]>(`${this.API_URL}/cars`).pipe(tap((res) => res));
  }
}
