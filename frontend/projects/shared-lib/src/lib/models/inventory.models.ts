export interface CarView {
  id: string;
  vin: string;
  brand: string;
  model: string;
  type: string;
  transmission: Transmission;
  weight: number;
  fuel: Fuel;
  color: string;
  price: number;
  mileage: number;
  year: number;
  hp: number;
  maxSpeed: number;
  maxCapacity: number;
  acquisition_type: AcquisitionType;
  imageUrls?: string[];
}

export enum Transmission {
  MANUAL = 'Manual',
  AUTOMATIC = 'Automatic',
  SEMI_AUTOMATIC = 'Semi-automatic',
}

export enum Fuel {
  DIESEL = 'Diesel',
  PETROL = 'Petrol',
  HYBRID = 'Hybrid',
  ELECTRIC = 'Electric',
}

export enum AcquisitionType {
  PURCHASE = 'PURCHASE',
  LEASE = 'LEASE',
}

export interface CarFilter {
  make?: string;
  minPrice?: number;
  maxPrice?: number;
  acquisitionType?: AcquisitionType;
  minHp?: number;
}
