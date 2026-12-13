import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TrackingService } from '../../../services/tracking.service';

@Component({
  selector: 'app-officer-tracking',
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
          <mat-card-title>Track Parcel (Officer)</mat-card-title>
          <mat-card-subtitle>Enter Booking ID to track any parcel</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="trackingForm" (ngSubmit)="trackParcel()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter booking ID">
              <mat-error *ngIf="trackingForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="trackingForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Track Parcel</span>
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
                <strong>Customer Name:</strong> {{ trackingData.customer?.customerName }}
              </div>
              <div class="tracking-item">
                <strong>Customer Address:</strong> {{ trackingData.customer?.address }}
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
    background: linear-gradient(135deg, #43cea2, #185a9d);
    background-size: 400% 400%;
    animation: gradientShift 12s ease infinite;
    padding: 40px 20px;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .tracking-container {
    max-width: 700px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    padding: 30px;
    backdrop-filter: blur(12px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.5s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .tracking-card {
    margin-bottom: 20px;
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

  .tracking-result {
    margin-top: 30px;
    padding: 20px;
    background-color: #f5f5f5;
    border-radius: 12px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  }

  .tracking-result h3 {
    color: #1976d2;
    margin-bottom: 20px;
    font-size: 1.3rem;
  }

  .tracking-grid {
    display: grid;
    gap: 15px;
    grid-template-columns: 1fr;
  }

  .tracking-item {
    padding: 10px;
    background-color: white;
    border-radius: 6px;
    border-left: 4px solid #1976d2;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  }

  .status-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 4px;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 11px;
    margin-top: 5px;
  }

  .status-new { background-color: #e3f2fd; color: #1976d2; }
  .status-booked { background-color: #e8f5e8; color: #2e7d32; }
  .status-in_transit { background-color: #fff3e0; color: #f57c00; }
  .status-delivered { background-color: #e8f5e8; color: #2e7d32; }
  .status-cancelled { background-color: #ffebee; color: #c62828; }

  @media (max-width: 768px) {
    .tracking-container {
      padding: 20px;
    }
    .tracking-result {
      padding: 15px;
    }
  }
`]

})
export class OfficerTrackingComponent implements OnInit {
  trackingForm: FormGroup;
  isLoading = false;
  trackingData: any = null;

  constructor(
    private fb: FormBuilder,
    private trackingService: TrackingService,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute
  ) {
    this.trackingForm = this.fb.group({
      bookingId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Check for booking ID in query parameters
    this.route.queryParams.subscribe(params => {
      const bookingId = params['bookingId'];
      if (bookingId) {
        this.trackingForm.patchValue({ bookingId: bookingId });
        this.trackParcel();
      }
    });
  }

  trackParcel() {
    if (this.trackingForm.valid) {
      this.isLoading = true;
      const bookingId = this.trackingForm.get('bookingId')?.value;

      this.trackingService.trackOfficerBooking(bookingId).subscribe({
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