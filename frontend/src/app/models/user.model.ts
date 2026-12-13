export interface User {
  id: number;
  customerName: string;
  email: string;
  mobileNumber: string;
  countryCode: string;
  address: string;
  preferences?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  OFFICER = 'OFFICER'
}

export interface AuthResponse {
  token: string;
  message: string;
  userId: number;
  customerName: string;
  email: string;
  role: UserRole;
  success: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  customerName: string;
  email: string;
  mobileNumber: string;
  countryCode: string;
  address: string;
  password: string;
  confirmPassword: string;
  preferences?: string;
} 