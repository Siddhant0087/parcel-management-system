import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentService } from '../../../services/payment.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="success-container">
      <mat-card class="success-card">
        <div class="success-icon">
          <mat-icon>check_circle</mat-icon>
        </div>
        
        <mat-card-header>
          <mat-card-title>Payment Successful!</mat-card-title>
          <mat-card-subtitle>Your booking has been confirmed</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Basic Payment Info (always shown) -->
          <div class="payment-details">
            <h3>Payment Information</h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Payment ID:</strong> {{ paymentId }}
              </div>
              <div class="detail-item">
                <strong>Transaction ID:</strong> {{ transactionId }}
              </div>
              <div class="detail-item">
                <strong>Amount Paid:</strong> ₹{{ amount | number:'1.2-2' }}
              </div>
              <div class="detail-item">
                <strong>Booking ID:</strong> {{ bookingId }}
              </div>
            </div>
          </div>

          <!-- Loading State -->
          <div *ngIf="isLoading" class="loading-container">
            <mat-spinner diameter="50"></mat-spinner>
            <p>Loading invoice details...</p>
          </div>

          <!-- Error State -->
          <div *ngIf="errorMessage" class="error-container">
            <p class="error-message">{{ errorMessage }}</p>
            <button mat-stroked-button (click)="retryLoadInvoice()" style="margin-top: 10px;">
              <mat-icon>refresh</mat-icon>
              Retry Loading Invoice
            </button>
          </div>

          <!-- Invoice Details (when loaded) -->
          <div class="payment-details" *ngIf="invoiceData && !isLoading">
            <h3>Invoice Details</h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Invoice Number:</strong> {{ invoiceData.invoiceNumber }}
              </div>
            </div>

            <h3>Receiver Information</h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Name:</strong> {{ invoiceData.receiverName }}
              </div>
              <div class="detail-item">
                <strong>Address:</strong> {{ invoiceData.receiverAddress }}
              </div>
              <div class="detail-item">
                <strong>PIN Code:</strong> {{ invoiceData.receiverPin }}
              </div>
              <div class="detail-item">
                <strong>Mobile:</strong> {{ invoiceData.receiverMobile }}
              </div>
            </div>

            <h3>Parcel Information</h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Weight:</strong> {{ invoiceData.parcelWeight }}g
              </div>
              <div class="detail-item">
                <strong>Contents:</strong> {{ invoiceData.parcelContents }}
              </div>
              <div class="detail-item">
                <strong>Delivery Type:</strong> {{ invoiceData.deliveryType }}
              </div>
              <div class="detail-item">
                <strong>Packing Preference:</strong> {{ invoiceData.packingPreference }}
              </div>
            </div>

            <h3>Timing Information</h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Pickup Time:</strong> {{ invoiceData.pickupTime ? (invoiceData.pickupTime | date:'medium') : 'Scheduled' }}
              </div>
              <div class="detail-item">
                <strong>Drop-off Time:</strong> {{ invoiceData.dropoffTime ? (invoiceData.dropoffTime | date:'medium') : 'Scheduled' }}
              </div>
              <div class="detail-item">
                <strong>Payment Time:</strong> {{ invoiceData.paymentTime ? (invoiceData.paymentTime | date:'medium') : (transactionDate | date:'medium') }}
              </div>
            </div>

            <h3>Payment Information</h3>
            <div class="detail-grid">
              <div class="detail-item">
                <strong>Service Cost:</strong> ₹{{ invoiceData.serviceCost | number:'1.2-2' }}
              </div>
              <div class="detail-item">
                <strong>Payment Type:</strong> Credit/Debit Card
              </div>
              <div class="detail-item">
                <strong>Status:</strong> PAID
              </div>
            </div>
          </div>

          <div class="next-steps">
            <h3>Next Steps</h3>
            <ul>
              <li>You will receive a confirmation email shortly</li>
              <li>Track your package using the booking ID</li>
              <li>Our team will contact you for pickup scheduling</li>
            </ul>
          </div>
        </mat-card-content>

        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="goToDashboard()">
            Go to Dashboard
          </button>
          <button mat-stroked-button (click)="downloadInvoice()" [disabled]="!bookingId || isLoading">
            <mat-icon>download</mat-icon>
            Download Invoice
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
  /* Animated Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: gradientSlide 12s ease infinite;
  }

  @keyframes gradientSlide {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .success-container {
    padding: 20px;
    max-width: 800px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.8s ease forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .success-card {
    text-align: center;
    padding: 40px 20px;
  }

  .success-icon {
    margin-bottom: 20px;
  }

  .success-icon mat-icon {
    font-size: 4em;
    color: #4caf50;
    width: 4em;
    height: 4em;
    animation: popIn 0.5s ease-out;
  }

  @keyframes popIn {
    0% { transform: scale(0.5); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }

  .payment-details {
    background-color: #f1f5ff;
    padding: 20px;
    border-radius: 8px;
    margin: 20px 0;
    text-align: left;
  }

  .payment-details h3 {
    color: #2563eb;
    border-bottom: 2px solid #2563eb;
    padding-bottom: 5px;
    margin-bottom: 15px;
    margin-top: 20px;
  }

  .payment-details h3:first-child {
    margin-top: 0;
  }

  .detail-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 15px;
    margin-bottom: 20px;
  }

  .detail-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 16px;
    background-color: white;
    border-radius: 8px;
    border-left: 4px solid #2563eb;
    color: #374151;
  }

  .next-steps {
    margin: 30px 0;
    text-align: left;
  }

  .next-steps h3 {
    color: #2563eb;
    margin-bottom: 15px;
  }

  .next-steps ul {
    padding-left: 20px;
  }

  .next-steps li {
    margin: 10px 0;
    color: #666;
    line-height: 1.6;
  }

  mat-card-actions {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-top: 30px;
  }

  .loading-container,
  .error-container {
    text-align: center;
    padding: 20px;
    background-color: #f5f5f5;
    border-radius: 8px;
    margin: 20px 0;
  }

  .error-message {
    color: #d32f2f;
    font-weight: bold;
  }

  @media (max-width: 768px) {
    .detail-grid {
      grid-template-columns: 1fr;
    }

    .detail-item {
      flex-direction: column;
      gap: 6px;
    }
  }
`]

})
export class PaymentSuccessComponent implements OnInit {
  paymentId: string = '';
  transactionId: string = '';
  amount: number = 0;
  transactionDate: Date = new Date();
  invoiceData: any = null;
  bookingId: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private paymentService: PaymentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    console.log('PaymentSuccessComponent initialized');
    this.route.queryParams.subscribe(params => {
      console.log('Query params:', params);
      this.paymentId = params['paymentId'] || '';
      this.transactionId = params['transactionId'] || '';
      this.amount = parseFloat(params['amount']) || 0;
      this.bookingId = params['bookingId'] || '';
      
      console.log('Booking ID from params:', this.bookingId);
      
      if (this.bookingId) {
        this.loadInvoiceData();
      } else {
        console.error('No booking ID found in query params');
        this.errorMessage = 'No booking ID found';
      }
    });
  }

  loadInvoiceData() {
    console.log('Loading invoice data for booking ID:', this.bookingId);
    this.isLoading = true;
    this.errorMessage = ''; // Clear previous errors
    
    this.paymentService.generateInvoice(this.bookingId).subscribe({
      next: (response) => {
        console.log('Invoice response:', response);
        if (response.success) {
          this.invoiceData = response.invoiceData;
          console.log('Invoice data loaded:', this.invoiceData);
        } else {
          console.error('Invoice loading failed:', response.message);
          const errorMsg = response.message || 'Failed to load invoice';
          this.snackBar.open(errorMsg, 'Close', { duration: 5000 });
          this.errorMessage = errorMsg;
          
          // If it's a payment not found error, provide helpful guidance
          if (errorMsg.includes('Payment not found')) {
            this.errorMessage = 'Payment not found for this booking. This might happen if the payment was not completed successfully. Please contact support if you believe this is an error.';
          }
        }
      },
      error: (error) => {
        console.error('Invoice loading error:', error);
        const errorMsg = 'Failed to load invoice. Please try again later or contact support.';
        this.snackBar.open(errorMsg, 'Close', { duration: 5000 });
        this.errorMessage = errorMsg;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  goToDashboard() {
    this.router.navigate(['/customer/dashboard']);
  }

  retryLoadInvoice() {
    console.log('Retrying to load invoice for booking ID:', this.bookingId);
    this.errorMessage = '';
    this.loadInvoiceData();
  }

  downloadInvoice() {
    console.log('Downloading invoice for booking ID:', this.bookingId);
    
    if (!this.bookingId) {
      this.snackBar.open('Booking ID not found', 'Close', { duration: 3000 });
      return;
    }

    this.paymentService.downloadInvoicePdf(this.bookingId).subscribe({
      next: (response: any) => {
        console.log('PDF download response received');
        // Create blob and download
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `invoice_${this.bookingId}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
        this.snackBar.open('Invoice downloaded successfully', 'Close', { duration: 3000 });
      },
      error: (error) => {
        console.error('PDF download error:', error);
        this.snackBar.open('Failed to download invoice', 'Close', { duration: 3000 });
      }
    });
  }
} 