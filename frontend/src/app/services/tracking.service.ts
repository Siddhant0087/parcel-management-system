import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TrackingResponse } from '../models/tracking.model';

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  private baseUrl = 'http://localhost:8080/api/tracking';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    // Try to get customer token first, then officer token
    const customerToken = localStorage.getItem('customer_token');
    const officerToken = localStorage.getItem('officer_token');
    const token = customerToken || officerToken;
    
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  trackCustomerBooking(bookingId: string): Observable<TrackingResponse> {
    return this.http.get<TrackingResponse>(`${this.baseUrl}/customer/${bookingId}`, { headers: this.getHeaders() });
  }

  trackOfficerBooking(bookingId: string): Observable<TrackingResponse> {
    return this.http.get<TrackingResponse>(`${this.baseUrl}/officer/${bookingId}`, { headers: this.getHeaders() });
  }
} 