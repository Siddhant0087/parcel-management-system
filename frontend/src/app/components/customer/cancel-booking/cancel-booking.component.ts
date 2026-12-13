import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-cancel-booking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  template: `
    <div class="cancel-booking-container">
      <mat-card class="cancel-card">
        <mat-card-header>
          <mat-card-title>Cancel Logistics Booking</mat-card-title>
          <mat-card-subtitle>Enter your Booking ID to cancel your logistics booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="cancelForm" (ngSubmit)="cancelBooking()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter your booking ID">
              <mat-error *ngIf="cancelForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="warn" 
                      type="submit" 
                      [disabled]="cancelForm.invalid || isLoading"
                      class="cancel-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Cancel Logistics Booking</span>
              </button>
            </div>
          </form>

          <div class="warning-message">
            <p><strong>Note:</strong> Only bookings with 'Booked' status can be cancelled.</p>
            <p>Cancelled bookings will be marked as 'Cancelled' and cannot be undone.</p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  /* Page Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: cancelPageShift 12s ease infinite;
    width: 100vw;
  }

  @keyframes cancelPageShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .cancel-booking-container {
    padding: 24px;
    max-width: 600px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: fadeInCancel 0.8s ease forwards;
    backdrop-filter: blur(20px);
  }

  @keyframes fadeInCancel {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .cancel-card {
    margin-bottom: 20px;
  }

  .cancel-card mat-card-header {
    background: linear-gradient(135deg, var(--warn-color), #E74C3C);
    color: white;
    border-radius: 20px 20px 0 0;
    padding: 24px;
    margin: -16px -16px 24px -16px;
  }

  .cancel-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .cancel-card mat-card-subtitle {
    font-size: 1rem;
    opacity: 0.9;
    font-family: 'Inter', sans-serif;
  }

  .full-width {
    width: 100%;
    margin-bottom: 24px;
  }

  .full-width input,
  .full-width select,
  .full-width textarea {
    width: 100%;
    padding: 14px 18px;
    border-radius: 12px;
    border: 2px solid var(--border-color);
    background: var(--surface-color);
    color: var(--text-primary);
    font-size: 1em;
    font-family: 'Inter', sans-serif;
    transition: all 0.3s ease;
  }

  .full-width input:focus,
  .full-width select:focus,
  .full-width textarea:focus {
    border-color: var(--warn-color);
    box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.2);
    outline: none;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 32px;
  }

  .cancel-button {
    padding: 14px 32px;
    font-size: 1.1rem;
    font-weight: 600;
    border-radius: 50px;
    border: none;
    background: linear-gradient(135deg, var(--warn-color), #E74C3C);
    color: white;
    box-shadow: 0 6px 20px rgba(231, 76, 60, 0.3);
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
    min-width: 200px;
  }

  .cancel-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(231, 76, 60, 0.4);
  }

  .cancel-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }

  .warning-message {
    margin-top: 32px;
    padding: 20px 24px;
    background-color: rgba(241, 196, 15, 0.1);
    border: 2px solid var(--accent-color);
    border-radius: 12px;
    color: var(--text-primary);
    font-size: 0.95em;
    font-family: 'Inter', sans-serif;
    box-shadow: 0 4px 16px rgba(241, 196, 15, 0.2);
  }

  .warning-message p {
    margin: 8px 0;
    line-height: 1.5;
  }

  .warning-message strong {
    color: var(--accent-color);
  }

  /* Form field styling */
  ::ng-deep .mat-mdc-form-field {
    font-family: 'Inter', sans-serif;
  }

  ::ng-deep .mat-mdc-form-field-label {
    color: var(--text-secondary) !important;
  }

  ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
    color: var(--warn-color) !important;
  }

  ::ng-deep .mat-mdc-form-field-outline {
    color: var(--border-color);
  }

  ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline {
    color: var(--warn-color);
  }

  /* Responsive design */
  @media (max-width: 768px) {
    .cancel-booking-container {
      padding: 20px;
      margin: 40px 15px;
    }

    .cancel-card mat-card-header {
      padding: 20px;
      margin: -16px -16px 20px -16px;
    }

    .cancel-card mat-card-title {
      font-size: 1.6rem;
    }

    .cancel-button {
      padding: 12px 28px;
      font-size: 1rem;
      min-width: 180px;
    }
  }

  @media (max-width: 600px) {
    .cancel-booking-container {
      margin: 30px 10px;
      padding: 16px;
    }

    .cancel-card mat-card-header {
      padding: 16px;
    }

    .cancel-card mat-card-title {
      font-size: 1.4rem;
    }

    .full-width input,
    .full-width select,
    .full-width textarea {
      padding: 12px 16px;
    }

    .warning-message {
      padding: 16px 20px;
    }
  }
`]

})
export class CancelBookingComponent implements OnInit {
  cancelForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private cancelBookingService: CancelBookingService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private authService: AuthService,
    private router: Router
  ) {
    this.cancelForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Check if customer is properly authenticated
    const currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    const isCustomerAuthenticated = this.authService.isCustomerAuthenticated();
    
    console.log('Customer authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is customer authenticated:', isCustomerAuthenticated);
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Officer token:', localStorage.getItem('officer_token'));
    
    if (!currentUser || !isCustomerAuthenticated) {
      console.log('Customer not authenticated, redirecting to login');
      this.snackBar.open('Please login as a customer', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }
    
    console.log('Customer is authenticated:', currentUser.customerName);
  }

  cancelBooking() {
    if (this.cancelForm.valid) {
      const bookingId = this.cancelForm.get('bookingId')?.value;
      
      // Show confirmation dialog
      const dialogRef = this.dialog.open(ConfirmCancelDialog, {
        width: '400px',
        data: { bookingId }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result) {
          this.performCancellation(bookingId);
        }
      });
    }
  }

  private performCancellation(bookingId: string) {
    this.isLoading = true;

    // Debug: Check authentication before making request
    const currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    const isCustomerAuthenticated = this.authService.isCustomerAuthenticated();
    const customerToken = localStorage.getItem('customer_token');
    
    console.log('Before cancellation - Authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is customer authenticated:', isCustomerAuthenticated);
    console.log('Customer token available:', !!customerToken);
    console.log('Customer token:', customerToken ? customerToken.substring(0, 50) + '...' : 'null');
    console.log('Officer token:', localStorage.getItem('officer_token'));
    console.log('Booking ID to cancel:', bookingId);

    if (!customerToken) {
      this.isLoading = false;
      console.error('No customer token found');
      this.snackBar.open('Authentication error. Please login again.', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }

    this.cancelBookingService.cancelCustomerBooking(bookingId).subscribe({
      next: (response) => {
        this.isLoading = false;
        console.log('Cancellation response:', response);
        if (response.success) {
          this.snackBar.open(response.message, 'Close', { duration: 5000 });
          this.cancelForm.reset();
        } else {
          this.snackBar.open(response.message || 'Cancellation failed', 'Close', { duration: 3000 });
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Cancellation error:', error);
        console.error('Error details:', error.error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        
        let errorMessage = 'Cancellation failed. Please try again.';
        if (error.error && error.error.message) {
          errorMessage = error.error.message;
        } else if (error.status === 401) {
          errorMessage = 'Authentication failed. Please login again.';
          this.router.navigate(['/login']);
        } else if (error.status === 404) {
          errorMessage = 'Booking not found. Please check the booking ID.';
        } else if (error.status === 403) {
          errorMessage = 'You can only cancel your own bookings.';
        }
        
        this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
      }
    });
  }
}

// Confirmation Dialog Component
@Component({
  selector: 'confirm-cancel-dialog',
  template: `
    <h2 mat-dialog-title>Confirm Cancellation</h2>
    <mat-dialog-content>
      <p>Are you sure you want to cancel logistics booking <strong>{{ data.bookingId }}</strong>?</p>
      <p>This action cannot be undone.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>No, Keep Booking</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="true">Yes, Cancel Booking</button>
    </mat-dialog-actions>
  `,
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule]
})
export class ConfirmCancelDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { bookingId: string }) {}
}