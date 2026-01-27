import { computed, Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/auth.models';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private readonly API_URL = 'http://localhost:8080/api/auth';

  private _token = signal<string | null>(localStorage.getItem('token'));

  public isAuthenticated = computed(() => !!this._token());

  login(loginCredentials: LoginRequest) {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/login`, loginCredentials)
      .pipe(tap((res) => this.setToken(res.token)));
  }

  register(registerCredentials: RegisterRequest) {
    return this.http
      .post<AuthResponse>(`${this.API_URL}/register`, registerCredentials)
      .pipe(tap((res) => this.setToken(res.token)));
  }

  whoami() {
    return this.http.get<User>(`${this.API_URL}/whoami`);
  }

  logout() {
    localStorage.removeItem('token');
    this._token.set(null);
  }

  getToken() {
    return this._token();
  }

  private setToken(token: string) {
    localStorage.setItem('token', token);
    this._token.set(token);
  }
}
