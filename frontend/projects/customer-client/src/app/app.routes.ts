import { Routes } from '@angular/router';
import { authGuard } from 'shared-lib';

export const routes: Routes = [
  {
    path: 'home',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: 'buy',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadChildren: () => import('./features/buy/buy.routes').then((m) => m.BUY_ROUTES),
  },
  {
    path: 'lease',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadChildren: () => import('./features/lease/lease.routes').then((m) => m.LEASE_ROUTES),
  },
  {
    path: 'appointment',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/appointment/appointment.routes').then((m) => m.APPOINTMENT_ROUTES),
  },
  {
    path: 'contact',
    pathMatch: 'full',
    canActivate: [authGuard],
    loadChildren: () => import('./features/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
  },
  {
    path: 'auth',
    pathMatch: 'full',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
  }
];
