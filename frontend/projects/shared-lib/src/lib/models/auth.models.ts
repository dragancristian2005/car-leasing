export enum Role {
  CUSTOMER = "CUSTOMER",
  ADMIN = "ADMIN"
}

export interface RegisterRequest {
  email: string;
  password: string;
  username: string;
  firstName: string;
  lastName: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

export interface User {
  id: number;
  email: string;
  role: Role;
  username: string;
  firstName: string;
  lastName: string;
}
