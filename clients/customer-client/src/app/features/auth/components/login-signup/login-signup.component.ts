import { Component, effect, inject, signal } from '@angular/core';
import { AuthTypes } from '../../models/auth.types';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { NgOptimizedImage } from '@angular/common';
import { MatError, MatFormField, MatSuffix } from '@angular/material/form-field';
import { MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-login-signup',
  imports: [
    NgOptimizedImage,
    ReactiveFormsModule,
    MatFormField,
    MatLabel,
    MatInput,
    MatError,
    MatIconButton,
    MatSuffix,
    MatIcon,
    MatButton,
  ],
  templateUrl: './login-signup.component.html',
  styleUrl: './login-signup.component.scss',
})
export class LoginSignupComponent {
  authType = signal<AuthTypes>(AuthTypes.LOGIN);

  hidePassword = signal<boolean>(true);
  hideConfirmPassword = signal<boolean>(true);

  private fb = inject(FormBuilder);

  authForm = this.fb.group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required, Validators.minLength(6)],
      confirmPassword: [''],
    },
    {
      validators: this.passwordMatchValidator(this.authType),
    },
  );

  constructor() {
    effect(() => {
      const type = this.authType();
      const confirmPasswordCtrl = this.authForm.get('confirmPassword');

      if (type === AuthTypes.SIGNUP) {
        confirmPasswordCtrl?.setValidators([Validators.required, Validators.minLength(6)]);
      } else {
        confirmPasswordCtrl?.clearValidators();
      }

      confirmPasswordCtrl?.updateValueAndValidity();
      confirmPasswordCtrl?.setValue('');
    });
  }

  onSubmit() {
    if (this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      return;
    }

    if (this.authType() === AuthTypes.LOGIN) {
      console.log('Call login method from backend');
    } else {
      console.log('Call signup method from backend');
    }
  }

  togglePasswordVisibility() {
    this.hidePassword.set(!this.hidePassword());
  }

  toggleConfirmPasswordVisibility() {
    this.hideConfirmPassword.set(!this.hideConfirmPassword());
  }

  toggleType(mode: AuthTypes) {
    this.authType.set(mode);
  }

  /**
   * Validates weather the 'password' and 'confirmPassword' match
   * @param modeSignal - login or signup
   */
  private passwordMatchValidator(
    modeSignal: () => AuthTypes,
  ): (control: AbstractControl) => ValidationErrors | null {
    return (group: AbstractControl): ValidationErrors | null => {
      if (modeSignal() === AuthTypes.LOGIN) {
        return null;
      }

      const password = group.get('password')?.value;
      const confirmPassword = group.get('confirmPassword')?.value;

      return password === confirmPassword ? null : { passwordMismatch: true };
    };
  }

  protected readonly AuthTypes = AuthTypes;
}
