import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentRequest, PaymentResponse, InvoiceResponse } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private baseUrl = 'http://localhost:8080/api/payments';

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

  processPayment(paymentRequest: PaymentRequest): Observable<PaymentResponse> {
    console.log('Sending payment request:', paymentRequest);
    return this.http.post<PaymentResponse>(this.baseUrl, paymentRequest, { headers: this.getHeaders() });
  }

  generateInvoice(bookingId: string): Observable<InvoiceResponse> {
    console.log('Calling generateInvoice API for booking ID:', bookingId);
    const url = `${this.baseUrl}/${bookingId}/invoice`;
    console.log('API URL:', url);
    return this.http.get<InvoiceResponse>(url, { headers: this.getHeaders() });
  }

  getInvoiceDetails(bookingId: string): Observable<InvoiceResponse> {
    console.log('Calling getInvoiceDetails API for booking ID:', bookingId);
    const url = `${this.baseUrl}/${bookingId}/invoice`;
    console.log('API URL:', url);
    return this.http.get<InvoiceResponse>(url, { headers: this.getHeaders() });
  }

  downloadInvoicePdf(bookingId: string): Observable<Blob> {
    console.log('Calling downloadInvoicePdf API for booking ID:', bookingId);
    const url = `${this.baseUrl}/invoice/${bookingId}/download`;
    console.log('API URL:', url);
    return this.http.get(url, { 
      headers: this.getHeaders(),
      responseType: 'blob'
    });
  }
} 