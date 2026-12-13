import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { BookingService } from '../../../services/booking.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-booking',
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
    <div class="booking-container">
      <mat-card class="booking-card">
        <mat-card-header>
          <mat-card-title>Create New Logistics Booking</mat-card-title>
          <mat-card-subtitle>Fill in the details to create your logistics booking</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="user-info" *ngIf="currentUser">
            <h3>Customer Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Name:</strong> {{ currentUser.customerName }}
              </div>
              <div class="info-item">
                <strong>Email:</strong> {{ currentUser.email }}
              </div>
            </div>
          </div>

          <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">
            <div class="form-section">
              <h3>Receiver Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Receiver Name</mat-label>
                  <input matInput formControlName="receiverName" placeholder="Enter receiver's full name">
                  <mat-error *ngIf="bookingForm.get('receiverName')?.hasError('required')">
                    Receiver name is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Receiver Address</mat-label>
                  <textarea matInput formControlName="receiverAddress" rows="3" 
                           placeholder="Enter complete delivery address"></textarea>
                  <mat-error *ngIf="bookingForm.get('receiverAddress')?.hasError('required')">
                    Receiver address is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>PIN Code</mat-label>
                  <input matInput formControlName="receiverPin" placeholder="Enter 6-digit PIN code">
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('required')">
                    PIN code is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('pattern')">
                    PIN code must be 6 digits starting with 1-9
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('minlength')">
                    PIN code must be 6 digits
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverPin')?.hasError('maxlength')">
                    PIN code must be 6 digits
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Mobile Number</mat-label>
                  <input matInput formControlName="receiverMobile" placeholder="Enter 10-digit mobile number">
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('required')">
                    Mobile number is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('pattern')">
                    Mobile number must be 10 digits starting with 6-9
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('minlength')">
                    Mobile number must be 10 digits
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverMobile')?.hasError('maxlength')">
                    Mobile number must be 10 digits
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Pickup Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Pickup Name</mat-label>
                  <input matInput formControlName="pickupName" placeholder="Enter pickup person's full name">
                  <mat-error *ngIf="bookingForm.get('pickupName')?.hasError('required')">
                    Pickup name is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Pickup Address</mat-label>
                  <textarea matInput formControlName="pickupAddress" rows="3" 
                           placeholder="Enter complete pickup address"></textarea>
                  <mat-error *ngIf="bookingForm.get('pickupAddress')?.hasError('required')">
                    Pickup address is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Shipment Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Weight (in grams)</mat-label>
                  <input matInput type="number" formControlName="parcelWeightInGram" 
                         placeholder="Enter weight" (input)="calculateCost()">
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('required')">
                    Weight is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('min')">
                    Weight must be at least 1 gram
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Contents Description</mat-label>
                  <input matInput formControlName="parcelContentsDescription" placeholder="Describe shipment contents">
                  <mat-error *ngIf="bookingForm.get('parcelContentsDescription')?.hasError('required')">
                    Contents description is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Delivery Type</mat-label>
                  <mat-select formControlName="parcelDeliveryType" (selectionChange)="calculateCost()">
                    <mat-option value="STANDARD">Standard (3-5 days)</mat-option>
                    <mat-option value="EXPRESS">Express (1-2 days)</mat-option>
                    <mat-option value="SAME_DAY">Same Day</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('parcelDeliveryType')?.hasError('required')">
                    Delivery type is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Packing Preference</mat-label>
                  <mat-select formControlName="parcelPackingPreference" (selectionChange)="calculateCost()">
                    <mat-option value="BASIC">Basic Packing</mat-option>
                    <mat-option value="PREMIUM">Premium Packing</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('parcelPackingPreference')?.hasError('required')">
                    Packing preference is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Pickup & Delivery Schedule</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Pickup Date</mat-label>
                  <input matInput [matDatepicker]="pickupDatePicker" 
                         formControlName="pickupDate" (dateChange)="onPickupDateChange()">
                  <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                  <mat-datepicker #pickupDatePicker></mat-datepicker>
                  <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('required')">
                    Pickup date is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('invalidDate')">
                    Pickup date cannot be in the past
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Pickup Time</mat-label>
                  <mat-select formControlName="pickupTime">
                    <mat-option value="MORNING">Morning (9 AM - 12 PM)</mat-option>
                    <mat-option value="AFTERNOON">Afternoon (12 PM - 3 PM)</mat-option>
                    <mat-option value="EVENING">Evening (3 PM - 6 PM)</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('pickupTime')?.hasError('required')">
                    Pickup time is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Drop-off Date</mat-label>
                  <input matInput [matDatepicker]="dropoffDatePicker" 
                         formControlName="dropoffDate" (dateChange)="onDropoffDateChange()">
                  <mat-datepicker-toggle matSuffix [for]="dropoffDatePicker"></mat-datepicker-toggle>
                  <mat-datepicker #dropoffDatePicker></mat-datepicker>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('required')">
                    Drop-off date is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('invalidDropoffDate')">
                    Drop-off date must be after pickup date
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Drop-off Time</mat-label>
                  <mat-select formControlName="dropoffTime">
                    <mat-option value="MORNING">Morning (9 AM - 12 PM)</mat-option>
                    <mat-option value="AFTERNOON">Afternoon (12 PM - 3 PM)</mat-option>
                    <mat-option value="EVENING">Evening (3 PM - 6 PM)</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('dropoffTime')?.hasError('required')">
                    Drop-off time is required
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Additional Services</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Special Instructions</mat-label>
                  <textarea matInput formControlName="specialInstructions" rows="2" 
                           placeholder="Any special handling instructions (optional)"></textarea>
                </mat-form-field>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="bookingForm.invalid || isLoading"
                      class="submit-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Create Logistics Booking</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <!-- Cost Calculation Section -->
      <mat-card class="cost-section" *ngIf="calculatedCost > 0">
        <mat-card-header>
          <mat-card-title>Cost Breakdown</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div class="cost-breakdown">
            <div class="cost-item">
              <span>Weight Charge ({{ bookingForm.get('parcelWeightInGram')?.value || 0 }}g)</span>
              <span>₹{{ weightCharge }}</span>
            </div>
            <div class="cost-item">
              <span>Delivery Charge ({{ getDeliveryTypeText() }})</span>
              <span>₹{{ deliveryCharge }}</span>
            </div>
            <div class="cost-item">
              <span>Packing Charge ({{ getPackingText() }})</span>
              <span>₹{{ packingCharge }}</span>
            </div>
            <div class="cost-item total">
              <span>Subtotal</span>
              <span>₹{{ subtotal }}</span>
            </div>
            <div class="cost-item">
              <span>Tax (18% GST)</span>
              <span>₹{{ taxAmount }}</span>
            </div>
            <div class="cost-item final-total">
              <span>Total Amount</span>
              <span>₹{{ calculatedCost }}</span>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  .booking-container {
    padding: 24px;
    max-width: 800px;
    margin: 0 auto;
    background: var(--background-color);
    min-height: 100vh;
    width: 100%;
  }

  .booking-card {
    margin-bottom: 24px;
    border-radius: 16px;
    box-shadow: 0 8px 32px var(--shadow-color);
    border: 1px solid var(--border-color);
    background: var(--surface-color);
  }

  .booking-card mat-card-header {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    border-radius: 16px 16px 0 0;
    padding: 24px;
    margin: -16px -16px 24px -16px;
  }

  .booking-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .booking-card mat-card-subtitle {
    font-size: 1rem;
    opacity: 0.9;
    font-family: 'Inter', sans-serif;
  }

  .user-info {
    background: var(--background-color);
    padding: 20px;
    border-radius: 12px;
    margin-bottom: 24px;
    border: 1px solid var(--border-color);
  }

  .user-info h3 {
    color: var(--primary-color);
    margin: 0 0 16px 0;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
  }

  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }

  .info-item {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  .info-item strong {
    color: var(--text-primary);
  }

  .form-section {
    margin-bottom: 32px;
  }

  .form-section h3 {
    color: var(--primary-color);
    margin-bottom: 20px;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    font-size: 1.3rem;
    border-bottom: 2px solid var(--border-color);
    padding-bottom: 8px;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 20px;
  }

  .full-width {
    flex: 1;
  }

  .half-width {
    flex: 1;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 32px;
  }

  .submit-button {
    padding: 14px 32px;
    font-size: 1.1rem;
    font-weight: 600;
    border-radius: 50px;
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    border: none;
    box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
    min-width: 200px;
  }

  .submit-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(230, 126, 34, 0.4);
  }

  .submit-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }

  .cost-section {
    border-radius: 16px;
    box-shadow: 0 8px 32px var(--shadow-color);
    border: 1px solid var(--border-color);
    background: var(--surface-color);
  }

  .cost-section mat-card-header {
    background: linear-gradient(135deg, var(--accent-color), #F39C12);
    color: var(--text-primary);
    border-radius: 16px 16px 0 0;
    padding: 20px;
    margin: -16px -16px 20px -16px;
  }

  .cost-section h3 {
    margin: 0 0 20px 0;
    color: var(--primary-color);
    font-size: 1.3em;
    font-family: 'Poppins', sans-serif;
  }

  .cost-breakdown {
    background-color: var(--background-color);
    padding: 24px;
    border-radius: 12px;
    box-shadow: 0 4px 16px var(--shadow-color);
    border: 1px solid var(--border-color);
  }

  .cost-item {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid var(--border-color);
    font-family: 'Inter', sans-serif;
  }

  .cost-item:last-child {
    border-bottom: none;
  }

  .cost-item.total {
    font-weight: 600;
    color: var(--primary-color);
    border-top: 2px solid var(--primary-color);
    border-bottom: 2px solid var(--primary-color);
    padding: 14px 0;
    margin: 12px 0;
  }

  .cost-item.final-total {
    font-weight: 700;
    font-size: 1.2em;
    color: var(--success-color);
    border-top: 2px solid var(--success-color);
    border-bottom: 2px solid var(--success-color);
    padding: 16px 12px;
    margin: 16px 0;
    background-color: rgba(39, 174, 96, 0.1);
    border-radius: 8px;
  }

  /* Material Field Customizations */
  mat-form-field {
    width: 100%;
  }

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
    .booking-container {
      padding: 16px;
    }

    .form-row {
      flex-direction: column;
      gap: 16px;
    }

    .half-width {
      width: 100%;
    }

    .booking-card mat-card-header {
      padding: 20px;
      margin: -16px -16px 20px -16px;
    }

    .booking-card mat-card-title {
      font-size: 1.6rem;
    }

    .submit-button {
      padding: 12px 28px;
      font-size: 1rem;
      min-width: 180px;
    }
  }

  @media (max-width: 480px) {
    .booking-container {
      padding: 12px;
    }

    .booking-card mat-card-header {
      padding: 16px;
    }

    .booking-card mat-card-title {
      font-size: 1.4rem;
    }

    .info-grid {
      grid-template-columns: 1fr;
    }
  }
`]

})
export class BookingComponent implements OnInit {
  bookingForm: FormGroup;
  isLoading = false;
  currentUser: any = null;
  calculatedCost = 0;
  weightCharge = 0;
  deliveryCharge = 0;
  packingCharge = 0;
  subtotal = 0;
  taxAmount = 0;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.bookingForm = this.fb.group({
      receiverName: ['', [Validators.required, Validators.minLength(2)]],
      receiverAddress: ['', [Validators.required, Validators.minLength(10)]],
      receiverPin: ['', [Validators.required, Validators.pattern(/^[1-9]\d{5}$/), Validators.minLength(6), Validators.maxLength(6)]],
      receiverMobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/), Validators.minLength(10), Validators.maxLength(10)]],
      pickupName: ['', [Validators.required, Validators.minLength(2)]],
      pickupAddress: ['', [Validators.required, Validators.minLength(10)]],
      parcelWeightInGram: ['', [Validators.required, Validators.min(1)]],
      parcelContentsDescription: ['', [Validators.required, Validators.minLength(5)]],
      parcelDeliveryType: ['STANDARD', Validators.required],
      parcelPackingPreference: ['BASIC', Validators.required],
      pickupDate: ['', [Validators.required, this.dateValidator()]],
      pickupTime: ['MORNING', Validators.required],
      dropoffDate: ['', [Validators.required, this.dropoffDateValidator()]],
      dropoffTime: ['MORNING', Validators.required],
      specialInstructions: ['']
    });
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser || !this.authService.isCustomerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  dateValidator() {
    return (control: any) => {
      const selectedDate = new Date(control.value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        return { invalidDate: true };
      }
      return null;
    };
  }

  dropoffDateValidator() {
    return (control: any) => {
      if (!control.value) return null;
      
      const dropoffDate = new Date(control.value);
      const pickupDate = this.bookingForm?.get('pickupDate')?.value;
      
      if (!pickupDate) return null;
      
      const pickup = new Date(pickupDate);
      
      if (dropoffDate <= pickup) {
        return { invalidDropoffDate: true };
      }
      return null;
    };
  }

  onPickupDateChange() {
    this.calculateCost();
    // Update dropoff date validation when pickup date changes
    const dropoffDateControl = this.bookingForm.get('dropoffDate');
    if (dropoffDateControl) {
      dropoffDateControl.setValidators([Validators.required, this.dropoffDateValidator()]);
      dropoffDateControl.updateValueAndValidity();
    }
  }

  onDropoffDateChange() {
    this.calculateCost();
  }

  calculateCost() {
    const weight = this.bookingForm.get('parcelWeightInGram')?.value || 0;
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value || 'STANDARD';
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value || 'BASIC';

    // Weight charge: ₹2 per 100g
    this.weightCharge = Math.ceil(weight / 100) * 2;

    // Delivery charge based on type
    switch (deliveryType) {
      case 'STANDARD':
        this.deliveryCharge = 50;
        break;
      case 'EXPRESS':
        this.deliveryCharge = 100;
        break;
      case 'SAME_DAY':
        this.deliveryCharge = 200;
        break;
      default:
        this.deliveryCharge = 50;
    }

    // Packing charge
    this.packingCharge = packingType === 'PREMIUM' ? 30 : 10;

    // Calculate subtotal and tax
    this.subtotal = this.weightCharge + this.deliveryCharge + this.packingCharge;
    this.taxAmount = Math.round(this.subtotal * 0.18);
    this.calculatedCost = this.subtotal + this.taxAmount;
  }

  createBooking() {
    if (this.bookingForm.valid) {
      this.isLoading = true;
      const bookingData = {
        ...this.bookingForm.value,
        customerId: this.currentUser.id,
        totalAmount: this.calculatedCost
      };

      console.log('Creating booking:', bookingData);

      this.bookingService.createBooking(bookingData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Booking created:', response);
          
          if (response.success) {
            this.snackBar.open('Logistics booking created successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/customer/payment'], { 
              queryParams: { 
                bookingId: response.booking?.bookingId,
                amount: this.calculatedCost 
              } 
            });
          } else {
            this.snackBar.open(response.message || 'Failed to create booking', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Booking creation error:', error);
          
          let errorMessage = 'Failed to create booking. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all required fields correctly', 'Close', { duration: 3000 });
    }
  }

  getDeliveryTypeText(): string {
    const type = this.bookingForm.get('parcelDeliveryType')?.value;
    switch (type) {
      case 'STANDARD': return 'Standard';
      case 'EXPRESS': return 'Express';
      case 'SAME_DAY': return 'Same Day';
      default: return 'Standard';
    }
  }

  getPackingText(): string {
    const packing = this.bookingForm.get('parcelPackingPreference')?.value;
    return packing === 'PREMIUM' ? 'Premium' : 'Basic';
  }
} 