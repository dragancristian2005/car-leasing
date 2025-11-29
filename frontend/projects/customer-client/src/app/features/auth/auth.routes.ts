import { Routes } from '@angular/router';
import { LoginSignupComponent } from './components/login-signup/login-signup.component';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: LoginSignupComponent,
  },
];
