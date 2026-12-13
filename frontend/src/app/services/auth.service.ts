import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.model';
import { catchError, tap } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  register(registerRequest: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/register`, registerRequest, { headers: this.getHeaders() });
  }

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, loginRequest, { headers: this.getHeaders() });
  }

  officerLogin(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.baseUrl}/officer-login`, loginRequest, { headers: this.getHeaders() });
  }

  getCurrentUser(): any {
    // Try to get customer user first, then officer
    const customerUser = localStorage.getItem('customer_user');
    const officerUser = localStorage.getItem('officer_user');
    
    if (customerUser) {
      return JSON.parse(customerUser);
    } else if (officerUser) {
      return JSON.parse(officerUser);
    }
    return null;
  }

  getCurrentUserByRole(role: string): any {
    if (role === 'CUSTOMER') {
      const user = localStorage.getItem('customer_user');
      return user ? JSON.parse(user) : null;
    } else if (role === 'OFFICER') {
      const user = localStorage.getItem('officer_user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  }

  isAuthenticated(): boolean {
    return !!(localStorage.getItem('customer_token') || localStorage.getItem('officer_token'));
  }

  isCustomerAuthenticated(): boolean {
    return !!localStorage.getItem('customer_token');
  }

  isOfficerAuthenticated(): boolean {
    return !!localStorage.getItem('officer_token');
  }

  logout(): void {
    // Clear both customer and officer sessions
    localStorage.removeItem('customer_token');
    localStorage.removeItem('customer_user');
    localStorage.removeItem('officer_token');
    localStorage.removeItem('officer_user');
  }

  logoutByRole(role: string): void {
    if (role === 'CUSTOMER') {
      localStorage.removeItem('customer_token');
      localStorage.removeItem('customer_user');
    } else if (role === 'OFFICER') {
      localStorage.removeItem('officer_token');
      localStorage.removeItem('officer_user');
    }
  }

  changePassword(passwordData: any): Observable<any> {
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    const token = customerToken || officerToken;
    
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });

    console.log('=== Password Change Frontend Debug ===');
    console.log('Token available:', !!token);
    console.log('Current password provided:', !!passwordData.currentPassword);
    console.log('New password provided:', !!passwordData.newPassword);
    console.log('Confirm password provided:', !!passwordData.confirmPassword);
    console.log('Passwords match:', passwordData.newPassword === passwordData.confirmPassword);

    return this.http.post<any>(`${this.baseUrl}/change-password`, passwordData, { headers })
      .pipe(
        tap(response => {
          console.log('Password change response:', response);
          console.log('Success:', response.success);
          console.log('Message:', response.message);
        }),
        catchError(error => {
          console.error('Password change error:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.message);
          console.error('Error response:', error.error);
          return throwError(() => error);
        })
      );
  }
} 