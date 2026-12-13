import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking, BookingResponse, BookingPage } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private baseUrl = 'http://localhost:8080/api/bookings';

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

  createBooking(bookingData: any): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(`${this.baseUrl}`, bookingData, {
      headers: this.getHeaders()
    });
  }

  createOfficerBooking(bookingData: any): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(`${this.baseUrl}/officer`, bookingData, {
      headers: this.getOfficerHeaders()
    });
  }

  getCustomerBookings(page: number, size: number): Observable<BookingPage> {
    const url = `${this.baseUrl}/customer?page=${page}&size=${size}`;
    return this.http.get<BookingPage>(url, { headers: this.getHeaders() });
  }

  getAllBookings(page: number, size: number): Observable<BookingPage> {
    const url = `${this.baseUrl}/officer?page=${page}&size=${size}`;
    return this.http.get<BookingPage>(url, { headers: this.getOfficerHeaders() });
  }

  getBookingById(bookingId: string): Observable<Booking> {
    return this.http.get<Booking>(`${this.baseUrl}/${bookingId}`, { headers: this.getHeaders() });
  }

  updateBooking(booking: Booking): Observable<Booking> {
    return this.http.put<Booking>(`${this.baseUrl}/${booking.bookingId}`, booking, { headers: this.getHeaders() });
  }
} 