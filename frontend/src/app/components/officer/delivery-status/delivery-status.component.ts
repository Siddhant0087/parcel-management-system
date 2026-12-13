import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { DeliveryStatusService } from '../../../services/delivery-status.service';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-delivery-status',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule
  ],
  template: `
    <div class="delivery-status-container">
      <mat-card class="status-card">
        <mat-card-header>
          <mat-card-title>Update Delivery Status</mat-card-title>
          <mat-card-subtitle>Update parcel status based on Booking ID</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="statusForm" (ngSubmit)="updateStatus()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter booking ID"
                     (blur)="loadBookingInfo()">
              <mat-error *ngIf="statusForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>New Status</mat-label>
              <mat-select formControlName="status">
                <mat-option value="NEW">New</mat-option>
                <mat-option value="SCHEDULED">Scheduled</mat-option>
                <mat-option value="PICKED_UP">Picked Up</mat-option>
                <mat-option value="ASSIGNED">Assigned</mat-option>
                <mat-option value="BOOKED">Booked</mat-option>
                <mat-option value="IN_TRANSIT">In Transit</mat-option>
                <mat-option value="DELIVERED">Delivered</mat-option>
                <mat-option value="CANCELLED">Cancelled</mat-option>
              </mat-select>
              <mat-error *ngIf="statusForm.get('status')?.hasError('required')">
                Status is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="statusForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Update Status</span>
              </button>
            </div>
          </form>

          <div *ngIf="bookingData" class="booking-info">
            <h3>Current Booking Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Booking ID:</strong> {{ bookingData.bookingId }}
              </div>
              <div class="info-item">
                <strong>Customer Name:</strong> {{ bookingData.customer?.customerName || 'N/A' }}
              </div>
              <div class="info-item">
                <strong>Receiver Name:</strong> {{ bookingData.receiverName }}
              </div>
              <div class="info-item">
                <strong>Current Status:</strong> 
                <span class="status-badge" [class]="'status-' + bookingData.parcelStatus.toLowerCase()">
                  {{ bookingData.parcelStatus }}
                </span>
              </div>
              <div class="info-item">
                <strong>Delivery Address:</strong> {{ bookingData.receiverAddress }}
              </div>
              <div class="info-item">
                <strong>Amount:</strong> ₹{{ bookingData.parcelServiceCost | number:'1.2-2' }}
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
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #1976d2, #1e3a8a);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
    min-height: 100vh;
    padding: 40px 20px;
  }

  @keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .delivery-status-container {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(12px);
    padding: 30px;
    max-width: 600px;
    margin: 0 auto;
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.6s ease;
  }

  .status-card {
    margin-bottom: 20px;
    background: white;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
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

  .booking-info {
    margin-top: 30px;
    padding: 20px;
    background-color: #f5f5f5;
    border-radius: 8px;
    animation: fadeIn 1s ease;
  }

  .booking-info h3 {
    color: #1976d2;
    margin-bottom: 20px;
  }

  .info-grid {
    display: grid;
    gap: 15px;
  }

  .info-item {
    padding: 10px;
    background-color: white;
    border-radius: 5px;
    border-left: 4px solid #1976d2;
  }

  .status-badge {
    padding: 4px 8px;
    border-radius: 4px;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 12px;
    display: inline-block;
  }

  .status-new         { background-color: #e3f2fd; color: #1976d2; }
  .status-scheduled   { background-color: #fff3e0; color: #f57c00; }
  .status-picked_up   { background-color: #e8f5e8; color: #2e7d32; }
  .status-assigned    { background-color: #e3f2fd; color: #1976d2; }
  .status-booked      { background-color: #e8f5e8; color: #2e7d32; }
  .status-in_transit  { background-color: #fff3e0; color: #f57c00; }
  .status-delivered   { background-color: #e8f5e8; color: #2e7d32; }
  .status-cancelled   { background-color: #ffebee; color: #c62828; }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .delivery-status-container {
      padding: 20px;
    }

    .info-grid {
      grid-template-columns: 1fr;
    }
  }
`]

})
export class DeliveryStatusComponent {
  statusForm: FormGroup;
  isLoading = false;
  bookingData: Booking | null = null;

  constructor(
    private fb: FormBuilder,
    private deliveryStatusService: DeliveryStatusService,
    private snackBar: MatSnackBar
  ) {
    this.statusForm = this.fb.group({
      bookingId: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  loadBookingInfo() {
    const bookingId = this.statusForm.get('bookingId')?.value;
    if (bookingId) {
      this.deliveryStatusService.getBookingById(bookingId).subscribe({
        next: (booking: Booking) => {
          this.bookingData = booking;
          // Auto-fill current status
          this.statusForm.patchValue({ status: booking.parcelStatus });
        },
        error: (error: any) => {
          console.error('Error loading booking:', error);
          this.bookingData = null;
          this.snackBar.open('Booking not found', 'Close', { duration: 3000 });
        }
      });
    }
  }

  updateStatus() {
    if (this.statusForm.valid) {
      this.isLoading = true;
      const { bookingId, status } = this.statusForm.value;

      console.log('Updating status for booking:', bookingId, 'to:', status);

      this.deliveryStatusService.updateDeliveryStatus(bookingId, status).subscribe({
        next: (updatedBooking: Booking) => {
          this.isLoading = false;
          this.bookingData = updatedBooking;
          this.snackBar.open('Status updated successfully', 'Close', { duration: 3000 });
          console.log('Status updated successfully:', updatedBooking);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error updating status:', error);
          this.snackBar.open('Failed to update status. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
}