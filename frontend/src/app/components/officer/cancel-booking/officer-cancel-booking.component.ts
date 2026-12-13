import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CancelBookingService } from '../../../services/cancel-booking.service';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-officer-cancel-booking',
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
          <mat-card-title>Cancel Booking (Officer)</mat-card-title>
          <mat-card-subtitle>Cancel customer bookings with refund information</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="cancelForm" (ngSubmit)="cancelBooking()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter booking ID">
              <mat-error *ngIf="cancelForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="warn" 
                      type="submit" 
                      [disabled]="cancelForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Cancel Booking</span>
              </button>
            </div>
          </form>

          <div class="warning-message">
            <p><strong>Note:</strong> Only bookings with 'Booked' status can be cancelled.</p>
            <p>Officers cannot cancel 'Delivered' or 'In Transit' bookings.</p>
            <p>Cancelled bookings will be refunded within 5 working days.</p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
  }

  @keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .cancel-booking-container {
    padding: 30px;
    max-width: 500px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.97);
    border-radius: 16px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
    animation: fadeIn 0.5s ease-out;
  }

  .cancel-card {
    margin-bottom: 20px;
    padding: 20px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 20px;
  }

  .warning-message {
    margin-top: 30px;
    padding: 15px;
    background-color: #fff3cd;
    border: 1px solid #ffeaa7;
    border-radius: 8px;
    color: #856404;
    box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  }

  .warning-message p {
    margin: 5px 0;
    font-size: 0.95rem;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 600px) {
    .cancel-booking-container {
      margin: 30px 15px;
      padding: 20px;
    }
  }
`]

})
export class OfficerCancelBookingComponent implements OnInit {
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
    // Check if officer is properly authenticated
    const currentUser = this.authService.getCurrentUserByRole('OFFICER');
    const isOfficerAuthenticated = this.authService.isOfficerAuthenticated();
    
    console.log('Officer authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is officer authenticated:', isOfficerAuthenticated);
    console.log('Officer token:', localStorage.getItem('officer_token'));
    console.log('Customer token:', localStorage.getItem('customer_token'));
    
    if (!currentUser || !isOfficerAuthenticated) {
      console.log('Officer not authenticated, redirecting to login');
      this.snackBar.open('Please login as an officer', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }
    
    console.log('Officer is authenticated:', currentUser.customerName);
  }

  cancelBooking() {
    if (this.cancelForm.valid) {
      const bookingId = this.cancelForm.get('bookingId')?.value;
      
      // Show confirmation dialog
      const dialogRef = this.dialog.open(OfficerConfirmCancelDialog, {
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
    const currentUser = this.authService.getCurrentUserByRole('OFFICER');
    const isOfficerAuthenticated = this.authService.isOfficerAuthenticated();
    const officerToken = localStorage.getItem('officer_token');
    
    console.log('Before cancellation - Authentication check:');
    console.log('Current user:', currentUser);
    console.log('Is officer authenticated:', isOfficerAuthenticated);
    console.log('Officer token available:', !!officerToken);
    console.log('Officer token:', officerToken ? officerToken.substring(0, 50) + '...' : 'null');
    console.log('Customer token:', localStorage.getItem('customer_token'));
    console.log('Booking ID to cancel:', bookingId);

    if (!officerToken) {
      this.isLoading = false;
      console.error('No officer token found');
      this.snackBar.open('Authentication error. Please login again.', 'Close', { duration: 3000 });
      this.router.navigate(['/login']);
      return;
    }

    this.cancelBookingService.cancelOfficerBooking(bookingId).subscribe({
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
        }
        
        this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
      }
    });
  }
}

// Officer Confirmation Dialog Component
@Component({
  selector: 'officer-confirm-cancel-dialog',
  template: `
    <h2 mat-dialog-title>Confirm Cancellation (Officer)</h2>
    <mat-dialog-content>
      <p>Are you sure you want to cancel booking <strong>{{ data.bookingId }}</strong>?</p>
      <p>This will:</p>
      <ul>
        <li>Change the status to 'Cancelled'</li>
        <li>Initiate a refund process</li>
        <li>Notify the customer</li>
      </ul>
      <p><strong>Note:</strong> Refund will be processed within 5 working days.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>No, Keep Booking</button>
      <button mat-raised-button color="warn" [mat-dialog-close]="true">Yes, Cancel Booking</button>
    </mat-dialog-actions>
  `,
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatCardModule]
})
export class OfficerConfirmCancelDialog {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { bookingId: string }) {}
} 