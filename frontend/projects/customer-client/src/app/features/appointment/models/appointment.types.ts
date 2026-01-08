export interface AppointmentPostRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  type: AppointmentType;
  appointmentDate: string;
  notes: string;
}

export enum AppointmentType {
  TEST_DRIVE = 'test-drive',
  SERVICE = 'service',
  CONSULTATION = 'consultation',
  FINANCE = 'finance',
}
