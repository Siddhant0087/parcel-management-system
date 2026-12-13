import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BookingPage } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class AllBookingsService {
  private baseUrl = 'http://localhost:8080/api/bookings/officer';

  constructor(private http: HttpClient) { }

  private getOfficerHeaders(): HttpHeaders {
    // For officer-specific requests, prioritize officer token
    const officerToken = localStorage.getItem('officer_token');
    
    if (!officerToken) {
      throw new Error('Officer token not found. Please login as an officer.');
    }
    
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${officerToken}`
    });
  }

  getAllBookings(page: number, size: number): Observable<BookingPage> {
    const url = `${this.baseUrl}?page=${page}&size=${size}`;
    return this.http.get<BookingPage>(url, { headers: this.getOfficerHeaders() });
  }
}