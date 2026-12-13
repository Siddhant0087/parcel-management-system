import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatTabsModule,
    MatIconModule,
    RouterModule
  ],
  template: `
    <div class="login-container">
      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Logistics Service Login</mat-card-title>
          <mat-card-subtitle>Welcome back! Please login to continue</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <mat-tab-group>
            <mat-tab label="Customer Login">
              <form [formGroup]="customerLoginForm" (ngSubmit)="customerLogin()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Customer ID or Email</mat-label>
                  <input matInput formControlName="email" type="text" placeholder="Enter your Customer ID or Email">
                  <mat-error *ngIf="customerLoginForm.get('email')?.hasError('required')">
                    Customer ID or Email is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="showCustomerPassword ? 'text' : 'password'" 
                         formControlName="password" placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="toggleCustomerPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showCustomerPassword">
                    <mat-icon>{{ showCustomerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="customerLoginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-raised-button color="primary" 
                          type="submit" 
                          [disabled]="customerLoginForm.invalid || isLoading">
                    <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                    <span *ngIf="!isLoading">Customer Login</span>
                  </button>
                </div>
              </form>
            </mat-tab>

            <mat-tab label="Officer Login">
              <form [formGroup]="officerLoginForm" (ngSubmit)="officerLogin()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Officer ID or Email</mat-label>
                  <input matInput formControlName="email" type="text" placeholder="Enter your Officer ID or Email">
                  <mat-error *ngIf="officerLoginForm.get('email')?.hasError('required')">
                    Officer ID or Email is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="showOfficerPassword ? 'text' : 'password'" 
                         formControlName="password" placeholder="Enter your password">
                  <button mat-icon-button matSuffix (click)="toggleOfficerPasswordVisibility()" 
                          [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showOfficerPassword">
                    <mat-icon>{{ showOfficerPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                  </button>
                  <mat-error *ngIf="officerLoginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <div class="form-actions">
                  <button mat-raised-button color="accent" 
                          type="submit" 
                          [disabled]="officerLoginForm.invalid || isLoading">
                    <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                    <span *ngIf="!isLoading">Officer Login</span>
                  </button>
                </div>
              </form>
            </mat-tab>
          </mat-tab-group>

          <div class="register-link">
            <p>Don't have an account? <a routerLink="/register">Register here</a></p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    padding: 20px;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: loginBgShift 12s ease infinite;
    width: 100vw;
  }

  @keyframes loginBgShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .login-card {
    max-width: 450px;
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    backdrop-filter: blur(20px);
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 40px;
    color: var(--text-primary);
    animation: fadeInLogin 0.8s ease forwards;
  }

  @keyframes fadeInLogin {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .login-card mat-card-header {
    text-align: center;
    margin-bottom: 30px;
  }

  .login-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--primary-color);
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .login-card mat-card-subtitle {
    font-size: 1rem;
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  .login-form {
    padding: 20px 0;
  }

  .full-width {
    width: 100%;
    margin-bottom: 24px;
  }

  .full-width input {
    width: 100%;
    padding: 14px 18px;
    border-radius: 12px;
    border: 2px solid var(--border-color);
    outline: none;
    background: var(--surface-color);
    color: var(--text-primary);
    font-size: 1em;
    font-family: 'Inter', sans-serif;
    transition: all 0.3s ease;
  }

  .full-width input::placeholder {
    color: var(--text-secondary);
    opacity: 0.7;
  }

  .full-width input:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(230, 126, 34, 0.2);
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }

  .form-actions button {
    padding: 12px 30px;
    border-radius: 50px;
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    border: none;
    font-size: 1.1em;
    font-weight: 600;
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
    font-family: 'Inter', sans-serif;
    min-width: 150px;
  }

  .form-actions button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(230, 126, 34, 0.4);
  }

  .form-actions button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }

  .register-link {
    text-align: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid var(--border-color);
  }

  .register-link p {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
    margin: 0;
  }

  .register-link a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 600;
    transition: color 0.3s ease;
    font-family: 'Inter', sans-serif;
  }

  .register-link a:hover {
    text-decoration: underline;
    color: var(--primary-dark);
  }

  /* Tab styling */
  ::ng-deep .mat-mdc-tab-group {
    font-family: 'Inter', sans-serif;
  }

  ::ng-deep .mat-mdc-tab-label {
    font-weight: 600;
    color: var(--text-secondary);
  }

  ::ng-deep .mat-mdc-tab-label.mat-mdc-tab-label-active {
    color: var(--primary-color);
  }

  ::ng-deep .mat-mdc-tab-header {
    border-bottom: 2px solid var(--border-color);
  }

  ::ng-deep .mat-mdc-ink-bar {
    background-color: var(--primary-color);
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
    .login-container {
      padding: 16px;
    }

    .login-card {
      padding: 30px 24px;
      max-width: 400px;
    }

    .login-card mat-card-title {
      font-size: 1.6rem;
    }

    .form-actions button {
      padding: 10px 24px;
      font-size: 1em;
      min-width: 120px;
    }
  }

  @media (max-width: 480px) {
    .login-card {
      padding: 24px 20px;
    }

    .login-card mat-card-title {
      font-size: 1.4rem;
    }

    .full-width input {
      padding: 12px 16px;
    }
  }
`]


})
export class LoginComponent {
  customerLoginForm: FormGroup;
  officerLoginForm: FormGroup;
  isLoading = false;
  showCustomerPassword = false;
  showOfficerPassword = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.customerLoginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', Validators.required]
    });

    this.officerLoginForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', Validators.required]
    });
  }

  toggleCustomerPasswordVisibility() {
    this.showCustomerPassword = !this.showCustomerPassword;
  }

  toggleOfficerPasswordVisibility() {
    this.showOfficerPassword = !this.showOfficerPassword;
  }

  customerLogin() {
    if (this.customerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.customerLoginForm.value;

      console.log('Login attempt for:', loginData.email);

      this.authService.login(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Login response:', response);

          if (response.success) {
            // Store token and user info for customer
            localStorage.setItem('customer_token', response.token ?? '');
            localStorage.setItem('customer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });

            // Redirect to customer dashboard
            this.router.navigate(['/customer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Login error:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  officerLogin() {
    if (this.officerLoginForm.valid) {
      this.isLoading = true;
      const loginData = this.officerLoginForm.value;

      console.log('Officer login attempt for:', loginData.email);

      this.authService.officerLogin(loginData).subscribe({
        next: (response) => {
          this.isLoading = false;
          console.log('Officer login response:', response);

          if (response.success) {
            // Store token and user info for officer
            localStorage.setItem('officer_token', response.token ?? '');
            localStorage.setItem('officer_user', JSON.stringify({
              id: response.id,
              customerName: response.customerName,
              email: response.email,
              countryCode: response.countryCode,
              mobileNumber: response.mobileNumber,
              address: response.address,
              role: response.role,
              uniqueId: response.uniqueId
            }));

            this.snackBar.open('Login successful!', 'Close', { duration: 3000 });
            this.router.navigate(['/officer/dashboard']);
          } else {
            this.snackBar.open(response.message || 'Login failed', 'Close', { duration: 3000 });
          }
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Officer login error:', error);
          
          let errorMessage = 'Login failed. Please try again.';
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 3000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
} 