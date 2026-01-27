export interface AppointmentPostRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type: AppointmentType;
  appointmentDate: string;
  notes: string;
  userId?: string;
  carId?: string;
}

export interface Appointment {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type: AppointmentType;
  appointmentDate: string; // ISO string
  notes: string;
  userId?: string;
  carId?: string;
}

export enum AppointmentType {
  TEST_DRIVE = 'test-drive',
  SERVICE = 'service',
  CONSULTATION = 'consultation',
  FINANCE = 'finance',
}
