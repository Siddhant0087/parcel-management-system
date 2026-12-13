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
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { PickupSchedulingService } from '../../../services/pickup-scheduling.service';
import { Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-pickup-scheduling',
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
    MatDatepickerModule,
    MatNativeDateModule
  ],
  template: `
    <div class="pickup-scheduling-container">
      <mat-card class="scheduling-card">
        <mat-card-header>
          <mat-card-title>Update Pickup & Drop Schedule</mat-card-title>
          <mat-card-subtitle>Update pickup and drop times based on Booking ID</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="schedulingForm" (ngSubmit)="updateSchedule()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter booking ID"
                     (blur)="loadBookingInfo()">
              <mat-error *ngIf="schedulingForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <div class="form-row">
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Pickup Date</mat-label>
                <input matInput [matDatepicker]="pickupDatePicker" 
                       formControlName="pickupDate">
                <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                <mat-datepicker #pickupDatePicker></mat-datepicker>
                <mat-error *ngIf="schedulingForm.get('pickupDate')?.hasError('required')">
                  Pickup date is required
                </mat-error>
                <mat-error *ngIf="schedulingForm.get('pickupDate')?.hasError('pastDate')">
                  Pickup date cannot be in the past.
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Pickup Time</mat-label>
                <input matInput type="time" formControlName="pickupTime">
                <mat-error *ngIf="schedulingForm.get('pickupTime')?.hasError('required')">
                  Pickup time is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Drop Date</mat-label>
                <input matInput [matDatepicker]="dropDatePicker" 
                       formControlName="dropDate">
                <mat-datepicker-toggle matSuffix [for]="dropDatePicker"></mat-datepicker-toggle>
                <mat-datepicker #dropDatePicker></mat-datepicker>
                <mat-error *ngIf="schedulingForm.get('dropDate')?.hasError('required')">
                  Drop date is required
                </mat-error>
                <mat-error *ngIf="schedulingForm.get('dropDate')?.hasError('invalidRange')">
                  Drop date must be after pickup date.
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="half-width">
                <mat-label>Drop Time</mat-label>
                <input matInput type="time" formControlName="dropTime">
                <mat-error *ngIf="schedulingForm.get('dropTime')?.hasError('required')">
                  Drop time is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="schedulingForm.invalid || isLoading">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Update Schedule</span>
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
                <strong>Current Pickup:</strong> {{ bookingData.parcelPickupTime | date:'medium' }}
              </div>
              <div class="info-item">
                <strong>Current Drop:</strong> {{ bookingData.parcelDropoffTime | date:'medium' }}
              </div>
              <div class="info-item">
                <strong>Status:</strong> 
                <span class="status-badge" [class]="'status-' + bookingData.parcelStatus.toLowerCase()">
                  {{ bookingData.parcelStatus }}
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
    padding: 40px 20px;
    background-size: 400% 400%;
    animation: gradientMove 15s ease infinite;
  }

  @keyframes gradientMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .pickup-scheduling-container {
    max-width: 700px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    animation: fadeIn 0.5s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .scheduling-card {
    margin-bottom: 20px;
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
  }

  .half-width {
    flex: 1;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }

  .booking-info {
    margin-top: 30px;
    padding: 20px;
    background-color: #eef4fb;
    border-radius: 10px;
    border-left: 4px solid #1976d2;
  }

  .booking-info h3 {
    color: #1976d2;
    margin-bottom: 20px;
    font-size: 1.3rem;
  }

  .info-grid {
    display: grid;
    gap: 15px;
  }

  .info-item {
    padding: 12px;
    background-color: white;
    border-radius: 6px;
    border-left: 4px solid #1976d2;
    box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  }

  .status-badge {
    padding: 4px 10px;
    border-radius: 4px;
    font-weight: bold;
    text-transform: uppercase;
    font-size: 12px;
  }

  .status-new { background-color: #e3f2fd; color: #1976d2; }
  .status-booked { background-color: #e8f5e8; color: #2e7d32; }
  .status-in_transit { background-color: #fff3e0; color: #f57c00; }
  .status-delivered { background-color: #e8f5e8; color: #2e7d32; }

  @media (max-width: 768px) {
    .form-row {
      flex-direction: column;
    }

    .half-width {
      width: 100%;
    }
  }
`]

})
export class PickupSchedulingComponent {
  schedulingForm: FormGroup;
  isLoading = false;
  bookingData: Booking | null = null;

  constructor(
    private fb: FormBuilder,
    private pickupSchedulingService: PickupSchedulingService,
    private snackBar: MatSnackBar
  ) {
    this.schedulingForm = this.fb.group({
      bookingId: ['', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      pickupTime: ['', Validators.required],
      dropDate: ['', [Validators.required, this.pastDateValidator()]],
      dropTime: ['', Validators.required]
    }, { validators: this.dateRangeValidator });
  }

  pastDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        return { pastDate: true };
      }
      return null;
    };
  }

  dateRangeValidator(form: FormGroup) {
    const pickupDate = form.get('pickupDate');
    const dropDate = form.get('dropDate');
    
    if (pickupDate && dropDate && pickupDate.value && dropDate.value) {
      const pickup = new Date(pickupDate.value);
      const drop = new Date(dropDate.value);
      
      if (drop < pickup) {
        dropDate.setErrors({ invalidRange: true });
        return { invalidRange: true };
      }
    }
    
    return null;
  }

  loadBookingInfo() {
    const bookingId = this.schedulingForm.get('bookingId')?.value;
    if (bookingId) {
      this.pickupSchedulingService.getBookingById(bookingId).subscribe({
        next: (booking: Booking) => {
          this.bookingData = booking;
          // Auto-fill current dates and times
          if (booking.parcelPickupTime) {
            const pickupDate = new Date(booking.parcelPickupTime);
            this.schedulingForm.patchValue({
              pickupDate: pickupDate,
              pickupTime: pickupDate.toTimeString().slice(0, 5)
            });
          }
          if (booking.parcelDropoffTime) {
            const dropDate = new Date(booking.parcelDropoffTime);
            this.schedulingForm.patchValue({
              dropDate: dropDate,
              dropTime: dropDate.toTimeString().slice(0, 5)
            });
          }
        },
        error: (error: any) => {
          console.error('Error loading booking:', error);
          this.bookingData = null;
          this.snackBar.open('Booking not found', 'Close', { duration: 3000 });
        }
      });
    }
  }

  updateSchedule() {
    if (this.schedulingForm.valid) {
      this.isLoading = true;
      const { bookingId, pickupDate, pickupTime, dropDate, dropTime } = this.schedulingForm.value;

      // Combine date and time
      const pickupDateTime = this.combineDateTime(pickupDate, pickupTime);
      const dropDateTime = this.combineDateTime(dropDate, dropTime);

      console.log('Updating schedule for booking:', bookingId);

      this.pickupSchedulingService.updateSchedule(bookingId, pickupDateTime, dropDateTime).subscribe({
        next: (updatedBooking: Booking) => {
          this.isLoading = false;
          this.bookingData = updatedBooking;
          this.snackBar.open('Schedule updated successfully', 'Close', { duration: 3000 });
          console.log('Schedule updated successfully:', updatedBooking);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error updating schedule:', error);
          this.snackBar.open('Failed to update schedule. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }

  private combineDateTime(date: Date, time: string): string {
    const dateStr = date.toISOString().split('T')[0];
    return `${dateStr}T${time}:00`;
  }
}