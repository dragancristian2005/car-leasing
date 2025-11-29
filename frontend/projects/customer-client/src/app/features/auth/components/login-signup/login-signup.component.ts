import { AuthService } from 'shared-lib';
import { Component, effect, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatError, MatFormField, MatSuffix, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthTypes } from '../../models/auth.types';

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
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private snackBar = inject(MatSnackBar);

  authType = signal<AuthTypes>(AuthTypes.LOGIN);
  hidePassword = signal<boolean>(true);
  hideConfirmPassword = signal<boolean>(true);

  authForm = this.fb.group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: [''],
      confirmPassword: [''],
      username: [''],
      firstName: [''],
      lastName: [''],
    },
    {
      validators: this.passwordMatchValidator(this.authType),
    },
  );

  constructor() {
    effect(() => {
      const type = this.authType();
      const { confirmPasswordCtrl, usernameCtrl, firstNameCtrl, lastNameCtrl } =
        this.getAllFormCtrls();

      if (type === AuthTypes.REGISTER) {
        confirmPasswordCtrl?.setValidators([Validators.required, Validators.minLength(6)]);
        usernameCtrl?.setValidators([Validators.required]);
        firstNameCtrl?.setValidators([Validators.required]);
        lastNameCtrl?.setValidators([Validators.required]);
      } else {
        confirmPasswordCtrl?.clearValidators();
        usernameCtrl?.clearValidators();
        firstNameCtrl?.clearValidators();
        lastNameCtrl?.clearValidators();
      }

      usernameCtrl?.updateValueAndValidity();
      firstNameCtrl?.updateValueAndValidity();
      lastNameCtrl?.updateValueAndValidity();
      confirmPasswordCtrl?.updateValueAndValidity();
      confirmPasswordCtrl?.setValue('');
    });
  }

  onSubmit() {
    if (this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      return;
    }

    const email = this.authForm.get('email')!.value as string;
    const password = this.authForm.get('password')!.value as string;

    if (this.authType() === AuthTypes.LOGIN) {
      return this.authService.login({ email, password }).subscribe({
        next: (_) => this.router.navigate(['/']),
        error: (err) => {
          console.error(err);
          this.showSnackBar(err.error.message);
        },
      });
    } else {
      const username = this.authForm.get('username')!.value as string;
      const firstName = this.authForm.get('firstName')!.value as string;
      const lastName = this.authForm.get('lastName')!.value as string;
      return this.authService
        .register({ email, password, username, firstName, lastName })
        .subscribe({
          next: (_) => this.router.navigate(['/']),
          error: (err) => {
            console.error(err);
            this.showSnackBar(err.error.message);
          },
        });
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
  private passwordMatchValidator(modeSignal: () => AuthTypes) {
    return (group: AbstractControl): ValidationErrors | null => {
      if (modeSignal() === AuthTypes.LOGIN) return null;

      const passwordCtrl = group.get('password');
      const confirmCtrl = group.get('confirmPassword');
      if (!passwordCtrl || !confirmCtrl) return null;

      const mismatch = passwordCtrl.value !== confirmCtrl.value;

      const existing = confirmCtrl.errors || {};
      if (mismatch) {
        confirmCtrl.setErrors({ ...existing, passwordMismatch: true });
      } else {
        const { passwordMismatch, ...rest } = existing;
        confirmCtrl.setErrors(Object.keys(rest).length ? rest : null);
      }

      return mismatch ? { passwordMismatch: true } : null;
    };
  }

  /**
   * Method used for getting all form controls
   * @private
   */
  private getAllFormCtrls() {
    return {
      emailCtrl: this.authForm.get('email'),
      passwordCtrl: this.authForm.get('password'),
      confirmPasswordCtrl: this.authForm.get('confirmPassword'),
      usernameCtrl: this.authForm.get('username'),
      firstNameCtrl: this.authForm.get('firstName'),
      lastNameCtrl: this.authForm.get('lastName'),
    };
  }

  private showSnackBar(message: string, action: string = 'Close') {
    this.snackBar.open(message, action, {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['error-snack-bar'],
    });
  }

  protected readonly AuthTypes = AuthTypes;
}
