export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  customerName: string;
  email: string;
  countryCode: string;
  mobileNumber: string;
  address: string;
  password: string;
  confirmPassword: string;
  preferences?: string;
  role: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  id?: number;
  customerName?: string;
  email?: string;
  countryCode?: string;
  mobileNumber?: string;
  address?: string;
  role?: string;
  uniqueId?: string; // Add this field
} 