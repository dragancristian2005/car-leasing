import { Routes } from '@angular/router';
import { authGuard } from 'shared-lib';

export const routes: Routes = [
  {
    path: 'home',
    canActivate: [authGuard],
    loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: 'buy-lease',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/buy-lease/buy-lease.routes').then((m) => m.BUY_LEASE_ROUTES),
  },
  {
    path: 'appointment',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/appointment/appointment.routes').then((m) => m.APPOINTMENT_ROUTES),
  },
  {
    path: 'contact',
    canActivate: [authGuard],
    loadChildren: () => import('./features/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
  },
  {
    path: 'profile',
    canActivate: [authGuard],
    loadChildren: () => import('./features/profile/profile.routes').then((m) => m.PROFILE_ROUTES),
  },
  {
    path: 'auth',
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
  },
];
