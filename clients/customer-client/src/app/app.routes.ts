import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: 'buy',
    pathMatch: 'full',
    loadChildren: () => import('./features/buy/buy.routes').then((m) => m.BUY_ROUTES),
  },
  {
    path: 'lease',
    pathMatch: 'full',
    loadChildren: () => import('./features/lease/lease.routes').then((m) => m.LEASE_ROUTES),
  },
  {
    path: 'appointment',
    pathMatch: 'full',
    loadChildren: () =>
      import('./features/appointment/appointment.routes').then((m) => m.APPOINTMENT_ROUTES),
  },
  {
    path: 'contact',
    pathMatch: 'full',
    loadChildren: () => import('./features/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
  },
  {
    path: 'auth',
    pathMatch: 'full',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
];
