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
  selector: 'app-officer-booking',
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
          <mat-card-title>Create Booking (Officer)</mat-card-title>
          <mat-card-subtitle>Create booking on behalf of customer</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="user-info" *ngIf="currentUser">
            <h3>Officer Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Officer Name:</strong> {{ currentUser.customerName }}
              </div>
              <div class="info-item">
                <strong>Officer ID:</strong> {{ currentUser.uniqueId }}
              </div>
            </div>
          </div>

          <form [formGroup]="bookingForm" (ngSubmit)="createBooking()" class="booking-form">
            <div class="form-section">
              <h3>Customer Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Customer Name</mat-label>
                  <input matInput formControlName="customerName" placeholder="Enter customer name">
                  <mat-error *ngIf="bookingForm.get('customerName')?.hasError('required')">
                    Customer name is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('customerName')?.hasError('minlength')">
                    Customer name must be at least 2 characters
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Customer Email</mat-label>
                  <input matInput formControlName="customerEmail" type="email" placeholder="Enter customer email">
                  <mat-error *ngIf="bookingForm.get('customerEmail')?.hasError('required')">
                    Customer email is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('customerEmail')?.hasError('email')">
                    Please enter a valid email
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Customer Mobile</mat-label>
                  <input matInput formControlName="customerMobile" placeholder="Enter customer mobile number">
                  <mat-error *ngIf="bookingForm.get('customerMobile')?.hasError('required')">
                    Customer mobile is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('customerMobile')?.hasError('pattern')">
                    Mobile number must be 10 digits starting with 6-9
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Receiver Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Receiver Name</mat-label>
                  <input matInput formControlName="receiverName" placeholder="Enter receiver's full name">
                  <mat-error *ngIf="bookingForm.get('receiverName')?.hasError('required')">
                    Receiver name is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('receiverName')?.hasError('minlength')">
                    Receiver name must be at least 2 characters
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
                  <mat-error *ngIf="bookingForm.get('receiverAddress')?.hasError('minlength')">
                    Address must be at least 10 characters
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
              <h3>Parcel Details</h3>
              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Parcel Weight (grams)</mat-label>
                  <input matInput type="number" formControlName="parcelWeightInGram" 
                         placeholder="Enter weight in grams" (input)="calculateCost()">
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('required')">
                    Parcel weight is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('min')">
                    Weight must be at least 1 gram
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('parcelWeightInGram')?.hasError('max')">
                    Weight cannot exceed 50,000 grams
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Delivery Type</mat-label>
                  <mat-select formControlName="parcelDeliveryType" (selectionChange)="calculateCost()">
                    <mat-option value="STANDARD">Standard Delivery</mat-option>
                    <mat-option value="EXPRESS">Express Delivery</mat-option>
                    <mat-option value="SAME_DAY">Same Day Delivery</mat-option>
                  </mat-select>
                  <mat-error *ngIf="bookingForm.get('parcelDeliveryType')?.hasError('required')">
                    Delivery type is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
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

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Pickup Date</mat-label>
                  <input matInput [matDatepicker]="pickupDatePicker" 
                         formControlName="pickupDate" (dateChange)="onPickupDateChange()">
                  <mat-datepicker-toggle matSuffix [for]="pickupDatePicker"></mat-datepicker-toggle>
                  <mat-datepicker #pickupDatePicker></mat-datepicker>
                  <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('required')">
                    Pickup date is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('pickupDate')?.hasError('pastDate')">
                    Pickup date cannot be in the past
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Pickup Time</mat-label>
                  <input matInput type="time" formControlName="pickupTime" (input)="updatePickupDateTime()">
                  <mat-error *ngIf="bookingForm.get('pickupTime')?.hasError('required')">
                    Pickup time is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Drop-off Date</mat-label>
                  <input matInput [matDatepicker]="dropoffDatePicker" 
                         formControlName="dropoffDate" (dateChange)="onDropoffDateChange()">
                  <mat-datepicker-toggle matSuffix [for]="dropoffDatePicker"></mat-datepicker-toggle>
                  <mat-datepicker #dropoffDatePicker></mat-datepicker>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('required')">
                    Drop-off date is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('pastDate')">
                    Drop-off date cannot be in the past
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('dropoffDate')?.hasError('invalidRange')">
                    Drop-off date must be after pickup date
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="half-width">
                  <mat-label>Drop-off Time</mat-label>
                  <input matInput type="time" formControlName="dropoffTime" (input)="updateDropoffDateTime()">
                  <mat-error *ngIf="bookingForm.get('dropoffTime')?.hasError('required')">
                    Drop-off time is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-row">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Parcel Contents Description</mat-label>
                  <textarea matInput formControlName="parcelContentsDescription" rows="3" 
                           placeholder="Describe the contents of the parcel"></textarea>
                  <mat-error *ngIf="bookingForm.get('parcelContentsDescription')?.hasError('required')">
                    Parcel contents description is required
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('parcelContentsDescription')?.hasError('minlength')">
                    Description must be at least 10 characters
                  </mat-error>
                  <mat-error *ngIf="bookingForm.get('parcelContentsDescription')?.hasError('maxlength')">
                    Description cannot exceed 500 characters
                  </mat-error>
                </mat-form-field>
              </div>
            </div>

            <div class="form-section">
              <h3>Cost Breakdown</h3>
              <div class="cost-breakdown">
                <div class="cost-item">
                  <span>Base Rate:</span>
                  <span>₹{{ baseRate | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Weight Charge ({{ parcelWeightInGram }}g × ₹0.02):</span>
                  <span>₹{{ weightCharge | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Delivery Charge ({{ getDeliveryTypeName() }}):</span>
                  <span>₹{{ deliveryCharge | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Packing Charge ({{ getPackingTypeName() }}):</span>
                  <span>₹{{ packingCharge | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Admin Fee:</span>
                  <span>₹{{ adminFee | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item subtotal">
                  <span>Subtotal:</span>
                  <span>₹{{ subtotal | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item">
                  <span>Tax (5%):</span>
                  <span>₹{{ taxAmount | number:'1.2-2' }}</span>
                </div>
                <div class="cost-item total">
                  <span><strong>Total Service Cost:</strong></span>
                  <span><strong>₹{{ calculatedCost | number:'1.2-2' }}</strong></span>
                </div>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="bookingForm.invalid || isLoading"
                      class="create-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Create Booking</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .booking-container {
      padding: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .booking-card {
      margin-bottom: 20px;
    }

    .user-info {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 10px;
      margin-top: 10px;
    }

    .info-item {
      font-size: 0.9rem;
    }

    .form-section {
      margin-bottom: 30px;
    }

    .form-section h3 {
      color: #1976d2;
      margin-bottom: 15px;
      border-bottom: 2px solid #1976d2;
      padding-bottom: 5px;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 15px;
    }

    .full-width {
      width: 100%;
    }

    .half-width {
      width: 50%;
    }

    .cost-breakdown {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 8px;
      border: 1px solid #dee2e6;
    }

    .cost-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px solid #e9ecef;
    }

    .cost-item:last-child {
      border-bottom: none;
    }

    .cost-item.subtotal {
      font-weight: 500;
      border-top: 2px solid #dee2e6;
      border-bottom: 2px solid #dee2e6;
      margin: 10px 0;
      padding: 10px 0;
    }

    .cost-item.total {
      font-size: 1.1rem;
      border-top: 2px solid #1976d2;
      margin-top: 10px;
      padding-top: 10px;
    }

    .form-actions {
      text-align: center;
      margin-top: 30px;
    }

    .create-button {
      padding: 12px 30px;
      font-size: 1.1rem;
    }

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
export class OfficerBookingComponent implements OnInit {
  bookingForm: FormGroup;
  isLoading = false;
  currentUser: any = null;
  calculatedCost = 0;
  baseRate = 50;
  weightCharge = 0;
  deliveryCharge = 0;
  packingCharge = 0;
  adminFee = 50;
  subtotal = 0;
  taxAmount = 0;
  parcelWeightInGram = 0;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.bookingForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerMobile: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      receiverName: ['', [Validators.required, Validators.minLength(2)]],
      receiverAddress: ['', [Validators.required, Validators.minLength(10)]],
      receiverPin: ['', [
        Validators.required, 
        Validators.pattern(/^[1-9]\d{5}$/),
        Validators.minLength(6),
        Validators.maxLength(6)
      ]],
      receiverMobile: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      pickupName: ['', Validators.required],
      pickupAddress: ['', Validators.required],
      parcelWeightInGram: ['', [
        Validators.required, 
        Validators.min(1), 
        Validators.max(50000)
      ]],
      parcelContentsDescription: ['', [
        Validators.required, 
        Validators.minLength(10), 
        Validators.maxLength(500)
      ]],
      parcelDeliveryType: ['STANDARD', Validators.required],
      parcelPackingPreference: ['BASIC', Validators.required],
      pickupDate: ['', [Validators.required, this.pastDateValidator()]],
      pickupTime: ['', Validators.required],
      dropoffDate: ['', [Validators.required, this.pastDateValidator()]],
      dropoffTime: ['', Validators.required]
    }, { validators: this.dateRangeValidator });
  }

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('OFFICER');
    if (!this.currentUser || !this.authService.isOfficerAuthenticated()) {
      this.router.navigate(['/login']);
      return;
    }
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
    const dropoffDate = form.get('dropoffDate');
    
    if (pickupDate && dropoffDate && pickupDate.value && dropoffDate.value) {
      const pickup = new Date(pickupDate.value);
      const dropoff = new Date(dropoffDate.value);
      
      if (dropoff < pickup) {
        dropoffDate.setErrors({ invalidRange: true });
        return { invalidRange: true };
      }
    }
    
    return null;
  }

  onPickupDateChange() {
    this.updatePickupDateTime();
  }

  onDropoffDateChange() {
    this.updateDropoffDateTime();
  }

  updatePickupDateTime() {
    const pickupDate = this.bookingForm.get('pickupDate')?.value;
    const pickupTime = this.bookingForm.get('pickupTime')?.value;
    
    if (pickupDate && pickupTime) {
      const date = new Date(pickupDate);
      const [hours, minutes] = pickupTime.split(':');
      date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      this.bookingForm.patchValue({
        parcelPickupTime: date.toISOString()
      });
    }
  }

  updateDropoffDateTime() {
    const dropoffDate = this.bookingForm.get('dropoffDate')?.value;
    const dropoffTime = this.bookingForm.get('dropoffTime')?.value;
    
    if (dropoffDate && dropoffTime) {
      const date = new Date(dropoffDate);
      const [hours, minutes] = dropoffTime.split(':');
      date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      this.bookingForm.patchValue({
        parcelDropoffTime: date.toISOString()
      });
    }
  }

  calculateCost() {
    const weight = this.bookingForm.get('parcelWeightInGram')?.value || 0;
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value || 'STANDARD';
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value || 'BASIC';

    this.parcelWeightInGram = weight;

    // Base rate
    this.baseRate = 50.0;

    // Weight charge (₹0.02 per gram)
    this.weightCharge = weight * 0.02;

    // Delivery charge
    switch (deliveryType) {
      case 'STANDARD':
        this.deliveryCharge = 30.0;
        break;
      case 'EXPRESS':
        this.deliveryCharge = 80.0;
        break;
      case 'SAME_DAY':
        this.deliveryCharge = 150.0;
        break;
      default:
        this.deliveryCharge = 30.0;
    }

    // Packing charge
    switch (packingType) {
      case 'BASIC':
        this.packingCharge = 10.0;
        break;
      case 'PREMIUM':
        this.packingCharge = 30.0;
        break;
      default:
        this.packingCharge = 10.0;
    }

    // Admin fee (fixed)
    this.adminFee = 50.0;

    // Calculate subtotal
    this.subtotal = this.baseRate + this.weightCharge + this.deliveryCharge + this.packingCharge + this.adminFee;

    // Calculate tax (5%)
    this.taxAmount = this.subtotal * 0.05;

    // Calculate total
    this.calculatedCost = this.subtotal + this.taxAmount;
  }

  getDeliveryTypeName(): string {
    const deliveryType = this.bookingForm.get('parcelDeliveryType')?.value;
    switch (deliveryType) {
      case 'STANDARD':
        return 'Standard';
      case 'EXPRESS':
        return 'Express';
      case 'SAME_DAY':
        return 'Same Day';
      default:
        return 'Standard';
    }
  }

  getPackingTypeName(): string {
    const packingType = this.bookingForm.get('parcelPackingPreference')?.value;
    switch (packingType) {
      case 'BASIC':
        return 'Basic';
      case 'PREMIUM':
        return 'Premium';
      default:
        return 'Basic';
    }
  }

  combineDateTime(date: Date, time: string): string {
    if (!date || !time) return '';
    
    const dateObj = new Date(date);
    const [hours, minutes] = time.split(':');
    dateObj.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    return dateObj.toISOString();
  }

  createBooking() {
    if (this.bookingForm.valid) {
      // Update datetime fields before submission
      this.updatePickupDateTime();
      this.updateDropoffDateTime();
      
      // Calculate cost before submission
      this.calculateCost();
      
      this.isLoading = true;
      
      // Create a request object that matches the backend BookingRequest DTO
      const bookingRequest = {
        customerName: this.bookingForm.get('customerName')?.value,
        customerEmail: this.bookingForm.get('customerEmail')?.value,
        customerMobile: this.bookingForm.get('customerMobile')?.value,
        receiverName: this.bookingForm.get('receiverName')?.value,
        receiverAddress: this.bookingForm.get('receiverAddress')?.value,
        receiverPin: this.bookingForm.get('receiverPin')?.value,
        receiverMobile: this.bookingForm.get('receiverMobile')?.value,
        pickupName: this.bookingForm.get('pickupName')?.value,
        pickupAddress: this.bookingForm.get('pickupAddress')?.value,
        parcelWeightInGram: this.bookingForm.get('parcelWeightInGram')?.value,
        parcelContentsDescription: this.bookingForm.get('parcelContentsDescription')?.value,
        parcelDeliveryType: this.bookingForm.get('parcelDeliveryType')?.value,
        parcelPackingPreference: this.bookingForm.get('parcelPackingPreference')?.value,
        parcelPickupTime: this.bookingForm.get('pickupDate')?.value && this.bookingForm.get('pickupTime')?.value ? 
          this.combineDateTime(this.bookingForm.get('pickupDate')?.value, this.bookingForm.get('pickupTime')?.value) : null,
        parcelDropoffTime: this.bookingForm.get('dropoffDate')?.value && this.bookingForm.get('dropoffTime')?.value ? 
          this.combineDateTime(this.bookingForm.get('dropoffDate')?.value, this.bookingForm.get('dropoffTime')?.value) : null
      };

      console.log('Officer booking request:', bookingRequest);
      console.log('Form valid:', this.bookingForm.valid);
      console.log('Form errors:', this.bookingForm.errors);
      console.log('Officer token:', localStorage.getItem('officer_token'));

      this.bookingService.createOfficerBooking(bookingRequest).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Booking response:', response);
          if (response.success) {
            this.snackBar.open(response.message || 'Booking created successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/officer/payment'], {
              queryParams: { 
                bookingId: response.booking?.bookingId,
                amount: this.calculatedCost,
                customerName: this.bookingForm.get('customerName')?.value,
                receiverName: this.bookingForm.get('receiverName')?.value
              }
            });
          } else {
            this.snackBar.open(response.message || 'Booking creation failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Booking creation error:', error);
          this.snackBar.open('Booking creation failed. Please try again.', 'Close', { duration: 3000 });
        }
      });
    } else {
      console.log('Form is invalid');
      console.log('Form errors:', this.bookingForm.errors);
      console.log('Form value:', this.bookingForm.value);
      this.snackBar.open('Please fill in all required fields correctly', 'Close', { duration: 3000 });
    }
  }
} 