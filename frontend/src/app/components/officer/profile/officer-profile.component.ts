import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { AuthService } from '../../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-officer-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatExpansionModule
  ],
  template: `
    <div class="profile-container">
      <mat-card class="profile-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="profile-icon">person</mat-icon>
            Officer Profile
          </mat-card-title>
          <mat-card-subtitle>View and update your profile information</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Profile Information -->
          <div class="profile-info" *ngIf="userInfo">
            <h3>Personal Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <strong>Officer ID:</strong> {{ userInfo.uniqueId || userInfo.id }}
              </div>
              <div class="info-item">
                <strong>Name:</strong> {{ userInfo.customerName }}
              </div>
              <div class="info-item">
                <strong>Email:</strong> {{ userInfo.email }}
              </div>
              <div class="info-item">
                <strong>Mobile:</strong> {{ userInfo.countryCode }} {{ userInfo.mobileNumber }}
              </div>
              <div class="info-item">
                <strong>Address:</strong> {{ userInfo.address }}
              </div>
              <div class="info-item">
                <strong>Role:</strong> {{ userInfo.role }}
              </div>
            </div>
          </div>

          <!-- Change Password Section -->
          <mat-expansion-panel class="password-panel">
            <mat-expansion-panel-header>
              <mat-panel-title>
                <mat-icon>lock</mat-icon>
                Change Password
              </mat-panel-title>
            </mat-expansion-panel-header>

            <form [formGroup]="passwordForm" (ngSubmit)="changePassword()">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Current Password</mat-label>
                <input matInput type="password" formControlName="currentPassword" 
                       placeholder="Enter your current password">
                <mat-error *ngIf="passwordForm.get('currentPassword')?.hasError('required')">
                  Current password is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>New Password</mat-label>
                <input matInput type="password" formControlName="newPassword" 
                       placeholder="Enter new password">
                <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('required')">
                  New password is required
                </mat-error>
                <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('minlength')">
                  Password must be at least 6 characters
                </mat-error>
                <mat-error *ngIf="passwordForm.get('newPassword')?.hasError('pattern')">
                  Password must contain uppercase, lowercase, number, and special character
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Confirm New Password</mat-label>
                <input matInput type="password" formControlName="confirmPassword" 
                       placeholder="Confirm new password">
                <mat-error *ngIf="passwordForm.get('confirmPassword')?.hasError('required')">
                  Confirm password is required
                </mat-error>
                <mat-error *ngIf="passwordForm.get('confirmPassword')?.hasError('passwordMismatch')">
                  Passwords do not match
                </mat-error>
              </mat-form-field>

              <div class="form-actions">
                <button mat-raised-button color="primary" 
                        type="submit" 
                        [disabled]="passwordForm.invalid || isLoading">
                  <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                  <span *ngIf="!isLoading">Update Password</span>
                </button>
              </div>
            </form>
          </mat-expansion-panel>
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
    animation: gradientShift 15s ease infinite;
    padding: 40px 20px;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .profile-container {
    max-width: 800px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    padding: 40px;
    backdrop-filter: blur(10px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    animation: fadeIn 0.5s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .profile-card {
    margin-bottom: 20px;
  }

  .profile-icon {
    margin-right: 10px;
    vertical-align: middle;
    font-size: 1.5rem;
    color: #1976d2;
  }

  .profile-info {
    margin-bottom: 30px;
  }

  .profile-info h3 {
    color: #1976d2;
    margin-bottom: 20px;
    font-size: 1.4rem;
  }

  .info-grid {
    display: grid;
    gap: 15px;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }

  .info-item {
    padding: 15px;
    background-color: white;
    border-radius: 8px;
    border-left: 4px solid #1976d2;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  }

  .password-panel {
    margin-top: 20px;
  }

  .full-width {
    width: 100%;
    margin-bottom: 20px;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }

  @media (max-width: 768px) {
    .info-grid {
      grid-template-columns: 1fr;
    }
  }
`]

})
export class OfficerProfileComponent implements OnInit {
  userInfo: any = null;
  passwordForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit() {
    this.loadUserInfo();
  }

  loadUserInfo() {
    this.userInfo = this.authService.getCurrentUserByRole('OFFICER');
    if (!this.userInfo) {
      this.router.navigate(['/login']);
    }
  }

  passwordMatchValidator(form: FormGroup) {
    const newPassword = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');
    
    if (newPassword && confirmPassword && newPassword.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  changePassword() {
    if (this.passwordForm.valid) {
      this.isLoading = true;
      const passwordData = this.passwordForm.value;

      console.log('Changing password...');

      this.authService.changePassword(passwordData).subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open('Password updated successfully', 'Close', { duration: 3000 });
            this.passwordForm.reset();
          } else {
            this.snackBar.open(response.message || 'Failed to update password', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Error changing password:', error);
          this.snackBar.open('Failed to update password. Please try again.', 'Close', { duration: 3000 });
        }
      });
    }
  }
} 