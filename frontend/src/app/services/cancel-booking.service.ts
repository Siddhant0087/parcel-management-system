import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { CancelResponse } from '../models/cancel-booking.model';

@Injectable({
  providedIn: 'root'
})
export class CancelBookingService {
  private baseUrl = 'http://localhost:8080/api/cancel-booking';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    // Get both tokens
    const officerToken = localStorage.getItem('officer_token');
    const customerToken = localStorage.getItem('customer_token');
    
    console.log('CancelBookingService - getHeaders:');
    console.log('Customer token available:', !!customerToken);
    console.log('Officer token available:', !!officerToken);
    
    // For customer cancellations, prioritize customer token
    // For officer cancellations, prioritize officer token
    const token = customerToken || officerToken;
    
    console.log('Token being used:', token ? token.substring(0, 50) + '...' : 'null');
    
    if (!token) {
      console.error('No authentication token found');
      throw new Error('No authentication token available');
    }
    
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  cancelCustomerBooking(bookingId: string): Observable<CancelResponse> {
    console.log('CancelBookingService - cancelCustomerBooking called');
    console.log('Booking ID:', bookingId);
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    try {
      const headers = this.getHeaders();
      return this.http.post<CancelResponse>(`${this.baseUrl}/customer?bookingId=${bookingId}`, {}, { headers });
    } catch (error) {
      console.error('Error in cancelCustomerBooking:', error);
      return throwError(() => error);
    }
  }

  cancelOfficerBooking(bookingId: string): Observable<CancelResponse> {
    console.log('CancelBookingService - cancelOfficerBooking called');
    console.log('Booking ID:', bookingId);
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    try {
      const headers = this.getHeaders();
      return this.http.post<CancelResponse>(`${this.baseUrl}/officer?bookingId=${bookingId}`, {}, { headers });
    } catch (error) {
      console.error('Error in cancelOfficerBooking:', error);
      return throwError(() => error);
    }
  }

  testAuthentication(): Observable<any> {
    console.log('CancelBookingService - testAuthentication called');
    return this.http.get(`${this.baseUrl}/test`, { headers: this.getHeaders() });
  }
} 