import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';
import { PaymentService } from '../../../services/payment.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-officer-payment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatRadioModule,
    MatIconModule
  ],
  template: `
    <div class="payment-container">
      <mat-card class="payment-card">
        <mat-card-header>
          <mat-card-title>Payment Details (Officer)</mat-card-title>
          <mat-card-subtitle>Complete payment for booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="booking-info" *ngIf="bookingInfo">
            <h3>Booking Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Booking ID:</strong> {{ bookingInfo.bookingId }}
              </div>
              <div class="info-item">
                <strong>Amount:</strong> ₹{{ calculatedCost | number:'1.2-2' }}
              </div>
              <div class="info-item">
                <strong>Customer:</strong> {{ bookingInfo.customerName }}
              </div>
              <div class="info-item">
                <strong>Receiver:</strong> {{ bookingInfo.receiverName }}
              </div>
            </div>
          </div>

          <form [formGroup]="paymentForm" (ngSubmit)="processPayment()" class="payment-form">
            <div class="form-section">
              <h3>Payment Method</h3>
              <div class="payment-type-selection">
                <mat-radio-group formControlName="paymentType" (change)="onPaymentTypeChange()">
                  <mat-radio-button value="CREDIT_CARD" class="payment-option">
                    <div class="payment-option-content">
                      <span class="payment-icon">💳</span>
                      <span>Credit Card</span>
                    </div>
                  </mat-radio-button>
                  <mat-radio-button value="DEBIT_CARD" class="payment-option">
                    <div class="payment-option-content">
                      <span class="payment-icon">🏦</span>
                      <span>Debit Card</span>
                    </div>
                  </mat-radio-button>
                </mat-radio-group>
              </div>
            </div>

            <div class="form-section">
              <h3>Card Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Card Number</mat-label>
                  <input matInput formControlName="cardNumber" 
                         placeholder="Enter 16-digit card number"
                         maxlength="16">
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('required')">
                    Card number is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('pattern')">
                    Card number must be 16 digits
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardNumber')?.hasError('invalidCard')">
                    Invalid card number
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Cardholder Name</mat-label>
                  <input matInput formControlName="cardholderName" 
                         placeholder="Enter cardholder name">
                  <mat-error *ngIf="paymentForm.get('cardholderName')?.hasError('required')">
                    Cardholder name is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cardholderName')?.hasError('pattern')">
                    Invalid cardholder name
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="quarter-width">
                  <mat-label>Expiry Date</mat-label>
                  <input matInput formControlName="expiryDate" 
                         placeholder="MM/YY"
                         maxlength="5">
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('required')">
                    Expiry date is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('pattern')">
                    Use MM/YY format
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('expiryDate')?.hasError('invalidExpiry')">
                    Invalid expiry date
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="quarter-width">
                  <mat-label>CVV</mat-label>
                  <input matInput formControlName="cvv" 
                         placeholder="CVV"
                         maxlength="4"
                         [type]="showCVV ? 'text' : 'password'">
                  <button mat-icon-button matSuffix (click)="toggleCVVVisibility()" 
                          [attr.aria-label]="'Hide CVV'" [attr.aria-pressed]="showCVV">
                    <mat-icon>{{ showCVV ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="paymentForm.get('cvv')?.hasError('required')">
                    CVV is required
                  </mat-error>
                  <mat-error *ngIf="paymentForm.get('cvv')?.hasError('pattern')">
                    CVV must be 3-4 digits
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <!-- Demo Card Details -->
            <div class="demo-section" *ngIf="showDemoDetails">
              <h3>Demo Card Details</h3>
              <div class="demo-cards">
                <div class="demo-card" (click)="fillDemoCard('credit')">
                  <h4>Credit Card (Success)</h4>
                  <p><strong>Card:</strong> 4532015112830366</p>
                  <p><strong>Name:</strong> John Doe</p>
                  <p><strong>Expiry:</strong> 12/25</p>
                  <p><strong>CVV:</strong> 123</p>
                </div>
                <div class="demo-card" (click)="fillDemoCard('debit')">
                  <h4>Debit Card (Success)</h4>
                  <p><strong>Card:</strong> 4532015112830367</p>
                  <p><strong>Name:</strong> Jane Smith</p>
                  <p><strong>Expiry:</strong> 12/25</p>
                  <p><strong>CVV:</strong> 456</p>
                </div>
                <div class="demo-card error" (click)="fillDemoCard('error')">
                  <h4>Error Card (Failure)</h4>
                  <p><strong>Card:</strong> 4000000000000002</p>
                  <p><strong>Name:</strong> Error User</p>
                  <p><strong>Expiry:</strong> 12/25</p>
                  <p><strong>CVV:</strong> 789</p>
                </div>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="paymentForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Pay ₹{{ calculatedCost | number:'1.2-2' }}</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(135deg, #4facfe, #1976d2, #1e3a8a);
    background-size: 400% 400%;
    animation: gradientFlow 15s ease infinite;
    padding: 40px 20px;
  }

  @keyframes gradientFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .payment-container {
    max-width: 900px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    padding: 30px;
    animation: fadeIn 0.5s ease;
  }

  .payment-card {
    margin-bottom: 20px;
  }

  .booking-info {
    background-color: #f3f7ff;
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 30px;
    border-left: 4px solid #1976d2;
  }

  .booking-info h3 {
    margin-bottom: 15px;
    color: #1976d2;
  }

  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
  }

  .info-item {
    background: white;
    padding: 12px;
    border-radius: 6px;
    border-left: 4px solid #1976d2;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  }

  .payment-form {
    margin-top: 30px;
  }

  .form-section {
    padding: 20px;
    margin-bottom: 40px;
    background: #f0f6ff;
    border-radius: 8px;
    border-left: 4px solid #1976d2;
  }

  .form-section h3 {
    margin-bottom: 20px;
    color: #1976d2;
    font-size: 1.4rem;
  }

  .payment-type-selection {
    margin-bottom: 20px;
  }

  .payment-option {
    display: block;
    margin-bottom: 15px;
    padding: 15px;
    border: 2px solid #ddd;
    border-radius: 8px;
    transition: all 0.3s ease;
  }

  .payment-option:hover {
    border-color: #1976d2;
    background-color: #f5faff;
  }

  .payment-option.mat-radio-checked {
    border-color: #1976d2;
    background-color: #e3f2fd;
  }

  .payment-option-content {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .payment-icon {
    font-size: 1.5em;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .full-width {
    width: 100%;
  }

  .half-width {
    flex: 1 1 45%;
  }

  .quarter-width {
    flex: 1 1 20%;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid #ddd;
  }

  /* Demo Section */
  .demo-section {
    margin-bottom: 40px;
    padding: 20px;
    background-color: #fff3e0;
    border-left: 4px solid #ff9800;
    border-radius: 8px;
  }

  .demo-section h3 {
    color: #e65100;
    margin-bottom: 20px;
    font-size: 1.2rem;
  }

  .demo-cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 15px;
  }

  .demo-card {
    background: white;
    padding: 15px;
    border-radius: 8px;
    border: 2px solid #e0e0e0;
    transition: all 0.3s ease;
    cursor: pointer;
  }

  .demo-card:hover {
    border-color: #1976d2;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }

  .demo-card h4 {
    margin-bottom: 10px;
    color: #1976d2;
  }

  .demo-card p {
    font-size: 0.9em;
  }

  .demo-card.error {
    border-color: #f44336;
  }

  .demo-card.error h4 {
    color: #f44336;
  }

  mat-form-field {
    width: 100%;
  }

  .mat-form-field-appearance-outline .mat-form-field-outline {
    color: #1976d2;
  }

  .mat-form-field-appearance-outline.mat-focused .mat-form-field-outline-thick {
    color: #1976d2;
  }

  .mat-form-field-label {
    color: #666;
  }

  .mat-form-field.mat-focused .mat-form-field-label {
    color: #1976d2;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    .form-row {
      flex-direction: column;
    }

    .half-width, .quarter-width {
      width: 100%;
    }

    .demo-cards {
      grid-template-columns: 1fr;
    }
  }
`]

})
export class OfficerPaymentComponent implements OnInit {
  paymentForm: FormGroup;
  isLoading = false;
  bookingInfo: any = null;
  calculatedCost = 0;
  showDemoDetails = true;
  showCVV = false; // New property to control CVV visibility

  // Demo card details
  private demoCards = {
    credit: {
      cardNumber: '4532015112830366',
      cardholderName: 'John Doe',
      expiryDate: '12/25',
      cvv: '123'
    },
    debit: {
      cardNumber: '4532015112830367',
      cardholderName: 'Jane Smith',
      expiryDate: '12/25',
      cvv: '456'
    },
    error: {
      cardNumber: '4000000000000002',
      cardholderName: 'Error User',
      expiryDate: '12/25',
      cvv: '789'
    }
  };

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.paymentForm = this.fb.group({
      paymentType: ['CREDIT_CARD', Validators.required],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$'), this.cardNumberValidator()]],
      cardholderName: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      expiryDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])/([0-9]{2})$'), this.expiryDateValidator()]],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3,4}$')]]
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const bookingId = params['bookingId'];
      const amount = params['amount'];
      const customerName = params['customerName'];
      const receiverName = params['receiverName'];
      
      if (bookingId && amount) {
        this.bookingInfo = {
          bookingId: bookingId,
          amount: amount,
          customerName: customerName || 'Demo Customer',
          receiverName: receiverName || 'Demo Receiver'
        };
        this.calculatedCost = parseFloat(amount);
      } else {
        this.snackBar.open('Invalid booking information', 'Close', { duration: 3000 });
        this.router.navigate(['/officer/dashboard']);
      }
    });
  }

  onPaymentTypeChange() {
    // Reset form when payment type changes
    this.paymentForm.patchValue({
      cardNumber: '',
      cardholderName: '',
      expiryDate: '',
      cvv: ''
    });
  }

  fillDemoCard(type: 'credit' | 'debit' | 'error') {
    const demoCard = this.demoCards[type];
    this.paymentForm.patchValue({
      cardNumber: demoCard.cardNumber,
      cardholderName: demoCard.cardholderName,
      expiryDate: demoCard.expiryDate,
      cvv: demoCard.cvv
    });
  }

  toggleCVVVisibility() {
    this.showCVV = !this.showCVV;
  }

  // Custom validator for card number
  cardNumberValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const cardNumber = control.value.replace(/\s/g, '');
      
      // Check if it's an error demo card
      if (cardNumber === '4000000000000002') {
        return { invalidCard: true }; // Error demo card
      }
      
      // Luhn algorithm for real card validation
      let sum = 0;
      let isEven = false;
      
      for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber.charAt(i));
        
        if (isEven) {
          digit *= 2;
          if (digit > 9) {
            digit -= 9;
          }
        }
        
        sum += digit;
        isEven = !isEven;
      }
      
      return sum % 10 === 0 ? null : { invalidCard: true };
    };
  }

  // Custom validator for expiry date
  expiryDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const [month, year] = control.value.split('/');
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;
      
      const expMonth = parseInt(month);
      const expYear = parseInt(year);
      
      if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
        return { invalidExpiry: true };
      }
      
      return null;
    };
  }

  processPayment() {
    if (this.paymentForm.valid && this.bookingInfo) {
      this.isLoading = true;
      
      const paymentRequest = {
        bookingId: this.bookingInfo.bookingId,
        amount: this.calculatedCost,
        paymentType: this.paymentForm.get('paymentType')?.value,
        cardNumber: this.paymentForm.get('cardNumber')?.value,
        cardholderName: this.paymentForm.get('cardholderName')?.value,
        expiryDate: this.paymentForm.get('expiryDate')?.value,
        cvv: this.paymentForm.get('cvv')?.value
      };

      // Check if it's an error demo card
      if (paymentRequest.cardNumber === '4000000000000002') {
        setTimeout(() => {
          this.isLoading = false;
          this.snackBar.open('Payment failed: Insufficient funds', 'Close', { duration: 3000 });
        }, 2000);
        return;
      }

      // Always use the real backend API for all payments
      this.paymentService.processPayment(paymentRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Payment processed successfully!', 'Close', { duration: 3000 });
            
            // Add a small delay to ensure payment is saved before navigating
            setTimeout(() => {
              this.router.navigate(['/officer/payment-success'], {
                queryParams: { 
                  bookingId: this.bookingInfo.bookingId,
                  amount: this.calculatedCost,
                  paymentId: response.payment?.paymentId,
                  transactionId: response.payment?.transactionId
                }
              });
            }, 1000); // 1 second delay
          } else {
            this.snackBar.open(response.message || 'Payment failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Payment error:', error);
          this.snackBar.open('Payment failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 