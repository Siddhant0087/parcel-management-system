import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TrackingService } from '../../../services/tracking.service';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="tracking-container">
      <mat-card class="tracking-card">
        <mat-card-header>
          <mat-card-title>Track Your Shipment</mat-card-title>
          <mat-card-subtitle>Enter your Booking ID to track your shipment status</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="trackingForm" (ngSubmit)="trackParcel()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter your booking ID">
              <mat-error *ngIf="trackingForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="trackingForm.invalid || isLoading"
                      class="track-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Track Shipment</span>
              </button>
            </div>
          </form>

          <div *ngIf="trackingData" class="tracking-result">
            <h3>Tracking Information</h3>
            <div class="tracking-grid">
              <div class="tracking-item">
                <strong>Booking ID:</strong> {{ trackingData.bookingId }}
              </div>
              <div class="tracking-item">
                <strong>Receiver Name:</strong> {{ trackingData.receiverName }}
              </div>
              <div class="tracking-item">
                <strong>Receiver Address:</strong> {{ trackingData.receiverAddress }}
              </div>
              <div class="tracking-item">
                <strong>Booking Date:</strong> {{ trackingData.createdAt | date:'medium' }}
              </div>
              <div class="tracking-item">
                <strong>Status:</strong> 
                <span class="status-badge" [class]="'status-' + trackingData.parcelStatus.toLowerCase()">
                  {{ trackingData.parcelStatus }}
                </span>
              </div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: gradientFlow 15s ease infinite;
    width: 100vw;
  }

  @keyframes gradientFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .tracking-container {
    padding: 30px;
    max-width: 700px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: fadeIn 0.6s ease-out;
    backdrop-filter: blur(20px);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .tracking-card {
    margin-bottom: 20px;
  }

  .tracking-card mat-card-header {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    border-radius: 20px 20px 0 0;
    padding: 24px;
    margin: -16px -16px 24px -16px;
  }

  .tracking-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .tracking-card mat-card-subtitle {
    font-size: 1rem;
    opacity: 0.9;
    font-family: 'Inter', sans-serif;
  }

  .full-width {
    width: 100%;
    margin-bottom: 24px;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 24px;
  }

  .track-button {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    font-weight: 600;
    padding: 12px 30px;
    border-radius: 50px;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
    font-family: 'Inter', sans-serif;
    min-width: 150px;
  }

  .track-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(230, 126, 34, 0.4);
  }

  .track-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }

  .tracking-result {
    margin-top: 32px;
    padding: 24px;
    background-color: var(--background-color);
    border-radius: 16px;
    box-shadow: 0 8px 24px var(--shadow-color);
    border: 1px solid var(--border-color);
  }

  .tracking-result h3 {
    color: var(--primary-color);
    margin-bottom: 24px;
    font-weight: 600;
    border-bottom: 2px solid var(--primary-color);
    padding-bottom: 8px;
    font-family: 'Poppins', sans-serif;
    font-size: 1.4rem;
  }

  .tracking-grid {
    display: grid;
    gap: 16px;
  }

  .tracking-item {
    padding: 16px;
    background-color: var(--surface-color);
    border-radius: 12px;
    border-left: 4px solid var(--primary-color);
    box-shadow: 0 4px 16px var(--shadow-color);
    font-size: 0.95rem;
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
    transition: all 0.3s ease;
  }

  .tracking-item:hover {
    transform: translateX(4px);
    box-shadow: 0 6px 20px rgba(142, 90, 48, 0.2);
  }

  .tracking-item strong {
    color: var(--text-primary);
    font-weight: 600;
  }

  .status-badge {
    padding: 6px 12px;
    border-radius: 20px;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 12px;
    display: inline-block;
    letter-spacing: 0.5px;
    font-family: 'Inter', sans-serif;
  }

  .status-new { 
    background-color: rgba(52, 152, 219, 0.1); 
    color: var(--info-color); 
    border: 1px solid var(--info-color);
  }
  .status-booked { 
    background-color: rgba(39, 174, 96, 0.1); 
    color: var(--success-color); 
    border: 1px solid var(--success-color);
  }
  .status-in_transit { 
    background-color: rgba(241, 196, 15, 0.1); 
    color: var(--accent-color); 
    border: 1px solid var(--accent-color);
  }
  .status-delivered { 
    background-color: rgba(39, 174, 96, 0.1); 
    color: var(--success-color); 
    border: 1px solid var(--success-color);
  }
  .status-cancelled { 
    background-color: rgba(231, 76, 60, 0.1); 
    color: var(--warn-color); 
    border: 1px solid var(--warn-color);
  }

  /* Form field styling */
  ::ng-deep .mat-mdc-form-field {
    font-family: 'Inter', sans-serif;
  }

  ::ng-deep .mat-mdc-form-field-label {
    color: var(--text-secondary) !important;
  }

  ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-label {
    color: var(--primary-color) !important;
  }

  ::ng-deep .mat-mdc-form-field-outline {
    color: var(--border-color);
  }

  ::ng-deep .mat-mdc-form-field.mat-focused .mat-mdc-form-field-outline {
    color: var(--primary-color);
  }

  /* Responsive design */
  @media (max-width: 768px) {
    .tracking-container {
      padding: 20px;
      margin: 40px 15px;
    }

    .tracking-card mat-card-header {
      padding: 20px;
      margin: -16px -16px 20px -16px;
    }

    .tracking-card mat-card-title {
      font-size: 1.6rem;
    }

    .track-button {
      padding: 10px 24px;
      font-size: 1rem;
      min-width: 120px;
    }
  }

  @media (max-width: 480px) {
    .tracking-container {
      padding: 16px;
      margin: 20px 10px;
    }

    .tracking-card mat-card-header {
      padding: 16px;
    }

    .tracking-card mat-card-title {
      font-size: 1.4rem;
    }

    .tracking-result {
      padding: 20px;
    }
  }
`]

})
export class TrackingComponent {
  trackingForm: FormGroup;
  isLoading = false;
  trackingData: any = null;

  constructor(
    private fb: FormBuilder,
    private trackingService: TrackingService,
    private snackBar: MatSnackBar
  ) {
    this.trackingForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  trackParcel() {
    if (this.trackingForm.valid) {
      this.isLoading = true;
      const bookingId = this.trackingForm.get('bookingId')?.value;

      this.trackingService.trackCustomerBooking(bookingId).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.trackingData = response.booking;
          } else {
            this.snackBar.open(response.message || 'Tracking failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Tracking failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 