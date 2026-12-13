import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatDialogModule,
    MatIconModule
  ],
  template: `
    <div class="register-container">
      <mat-card class="register-card">
        <mat-card-header>
          <mat-card-title>{{ getRoleTitle() }} Registration</mat-card-title>
          <mat-card-subtitle>Create your account to start using our logistics services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="registerForm" (ngSubmit)="register()" class="register-form">
            <!-- Role Selection at the top -->
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Select Role</mat-label>
                <mat-select formControlName="role">
                  <mat-option value="CUSTOMER">Customer</mat-option>
                  <mat-option value="OFFICER">Officer</mat-option>
                </mat-select>
                <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
                  Please select a role
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>{{ getRoleTitle() }} Name</mat-label>
                <input matInput formControlName="customerName" placeholder="Enter your full name">
                <mat-error *ngIf="registerForm.get('customerName')?.hasError('required')">
                  Name is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('customerName')?.hasError('minlength')">
                  Name must be at least 2 characters
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email</mat-label>
                <input matInput formControlName="email" type="email" placeholder="Enter your email">
                <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                  Email is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('email') || registerForm.get('email')?.hasError('invalidEmailFormat')">
                  Please enter a valid email format (e.g., user&#64;example.com)
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('invalidEmailDomain')">
                  Please enter a valid email domain
                </mat-error>
                <mat-error *ngIf="registerForm.get('email')?.hasError('emailExists')">
                  This email is already registered. Please use a different email.
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="country-code">
                <mat-label>Country Code</mat-label>
                <input matInput formControlName="countryCode" placeholder="+91">
                <mat-error *ngIf="registerForm.get('countryCode')?.hasError('required')">
                  Country code is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="mobile-number">
                <mat-label>Mobile Number</mat-label>
                <input matInput formControlName="mobileNumber" placeholder="Enter 10-digit mobile number">
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('required')">
                  Mobile number is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('pattern')">
                  Mobile number must be 10 digits starting with 6-9
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('minlength')">
                  Mobile number must be 10 digits
                </mat-error>
                <mat-error *ngIf="registerForm.get('mobileNumber')?.hasError('maxlength')">
                  Mobile number must be 10 digits
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Address</mat-label>
                <textarea matInput formControlName="address" rows="3" placeholder="Enter your complete address"></textarea>
                <mat-error *ngIf="registerForm.get('address')?.hasError('required')">
                  Address is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('address')?.hasError('minlength')">
                  Address must be at least 10 characters
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Get Updates Dropdown -->
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Get Updates Via</mat-label>
                <mat-select formControlName="getUpdatesVia">
                  <mat-option value="EMAIL">Email</mat-option>
                  <mat-option value="SMS">SMS</mat-option>
                  <mat-option value="BOTH">Both</mat-option>
                </mat-select>
                <mat-error *ngIf="registerForm.get('getUpdatesVia')?.hasError('required')">
                  Please select how you want to receive updates
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Password</mat-label>
                <input matInput [type]="showPassword ? 'text' : 'password'" 
                       formControlName="password" placeholder="Enter password"
                       (input)="checkPasswordMatch()">
                <button mat-icon-button matSuffix (click)="togglePasswordVisibility()" 
                        [attr.aria-label]="'Hide password'" [attr.aria-pressed]="showPassword">
                  <mat-icon>{{ showPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                  Password is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                  Password must be at least 6 characters
                </mat-error>
                <mat-error *ngIf="registerForm.get('password')?.hasError('pattern')">
                  Password must contain uppercase, lowercase, number, and special character
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Confirm Password</mat-label>
                <input matInput [type]="showConfirmPassword ? 'text' : 'password'" 
                       formControlName="confirmPassword" placeholder="Confirm password"
                       (input)="checkPasswordMatch()">
                <button mat-icon-button matSuffix (click)="toggleConfirmPasswordVisibility()" 
                        [attr.aria-label]="'Hide confirm password'" [attr.aria-pressed]="showConfirmPassword">
                  <mat-icon>{{ showConfirmPassword ? 'visibility_off' : 'visibility' }}</mat-icon>
                </button>
                <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('required')">
                  Confirm password is required
                </mat-error>
                <mat-error *ngIf="registerForm.get('confirmPassword')?.hasError('passwordMismatch')">
                  Passwords do not match
                </mat-error>
              </mat-form-field>
            </div>

            <!-- Password Match Indicator -->
            <div class="password-match-indicator" *ngIf="registerForm.get('confirmPassword')?.value">
              <div class="match-status" [class.matched]="passwordsMatch" [class.mismatched]="!passwordsMatch">
                <mat-icon>{{ passwordsMatch ? 'check_circle' : 'error' }}</mat-icon>
                <span>{{ passwordsMatch ? 'Passwords match' : 'Passwords do not match' }}</span>
              </div>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="registerForm.invalid || isLoading"
                      class="register-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Register</span>
              </button>
            </div>
          </form>

          <div class="login-link">
            <p>Already have an account? <a routerLink="/login" class="login-link-text">Login here</a></p>
          </div>
        </mat-card-content>
      </mat-card>
    </div>

    <!-- Success Popup Dialog -->
    <div *ngIf="showSuccessPopup" class="success-popup-overlay">
      <div class="success-popup">
        <div class="success-header">
          <h2>🎉 Registration Successful!</h2>
        </div>
        <div class="success-content">
          <div class="user-info">
            <p><strong>Name:</strong> {{ registrationData?.customerName }}</p>
            <p><strong>Email:</strong> {{ registrationData?.email }}</p>
            <p><strong>{{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID:</strong> {{ registrationData?.uniqueId }}</p>
          </div>
          <div class="success-message">
            <p>Your account has been created successfully!</p>
            <p>Please use your {{ registrationData?.role === 'CUSTOMER' ? 'Customer' : 'Officer' }} ID to login.</p>
          </div>
        </div>
        <div class="success-actions">
          <button mat-raised-button color="primary" (click)="goToLogin()">
            Go to Login
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
  /* Page Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: regBgShift 12s ease infinite;
    width: 100vw;
  }

  @keyframes regBgShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  /* Main Register Container */
  .register-container {
    padding: 20px;
    max-width: 700px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: fadeInReg 0.8s ease forwards;
    backdrop-filter: blur(20px);
  }

  @keyframes fadeInReg {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .register-card {
    margin-bottom: 20px;
  }

  .register-card mat-card-header {
    text-align: center;
    margin-bottom: 30px;
  }

  .register-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--primary-color);
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .register-card mat-card-subtitle {
    font-size: 1rem;
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  .register-form {
    margin-top: 20px;
  }

  .form-row {
    display: flex;
    gap: 20px;
    margin-bottom: 24px;
  }

  .country-code {
    flex: 0 0 120px;
  }

  .mobile-number {
    flex: 1;
  }

  .full-width {
    width: 100%;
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
    border-color: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(230, 126, 34, 0.2);
    outline: none;
  }

  .form-actions {
    display: flex;
    justify-content: center;
    margin-top: 30px;
  }

  .register-button {
    padding: 14px 32px;
    font-size: 1.1rem;
    font-weight: 600;
    border-radius: 50px;
    border: none;
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
    min-width: 150px;
  }

  .register-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(230, 126, 34, 0.4);
  }

  .register-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }

  .login-link {
    text-align: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid var(--border-color);
  }

  .login-link p {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
    margin: 0;
  }

  .login-link-text {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 600;
    padding: 8px 16px;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
  }

  .login-link-text:hover {
    background-color: rgba(230, 126, 34, 0.1);
    text-decoration: underline;
  }

  /* Success Popup Styles */
  .success-popup-overlay {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex; justify-content: center; align-items: center;
    z-index: 1000;
  }

  .success-popup {
    background: var(--surface-color);
    border-radius: 20px;
    padding: 40px;
    max-width: 500px;
    width: 90%;
    text-align: center;
    box-shadow: 0 16px 48px rgba(142, 90, 48, 0.3);
    border: 1px solid var(--border-color);
  }

  .success-header h2 {
    color: var(--success-color);
    margin: 0 0 20px 0;
    font-size: 1.8rem;
    font-family: 'Poppins', sans-serif;
  }

  .success-content {
    margin-bottom: 30px;
  }

  .user-info {
    background-color: var(--background-color);
    padding: 20px;
    border-radius: 12px;
    margin-bottom: 20px;
    text-align: left;
    border: 1px solid var(--border-color);
  }

  .user-info p {
    margin: 8px 0;
    font-size: 1rem;
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  .success-message {
    color: var(--text-secondary);
    font-size: 1rem;
    font-family: 'Inter', sans-serif;
  }

  .success-message p {
    margin: 5px 0;
  }

  .success-actions {
    display: flex;
    justify-content: center;
  }

  .success-actions button {
    padding: 12px 30px;
    font-size: 1.05rem;
    border-radius: 50px;
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    border: none;
    color: white;
    font-weight: 600;
    box-shadow: 0 6px 20px rgba(230, 126, 34, 0.3);
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
  }

  .success-actions button:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(230, 126, 34, 0.4);
  }

  /* Password Match Indicator Styles */
  .password-match-indicator {
    margin: 10px 0;
    padding: 10px;
    border-radius: 8px;
    font-size: 0.9rem;
  }

  .match-status {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'Inter', sans-serif;
  }

  .match-status.matched {
    color: var(--success-color);
    background-color: rgba(39, 174, 96, 0.1);
    padding: 10px 16px;
    border-radius: 8px;
    border-left: 4px solid var(--success-color);
  }

  .match-status.mismatched {
    color: var(--warn-color);
    background-color: rgba(231, 76, 60, 0.1);
    padding: 10px 16px;
    border-radius: 8px;
    border-left: 4px solid var(--warn-color);
  }

  .match-status mat-icon {
    font-size: 18px;
    width: 18px;
    height: 18px;
  }

  /* Password field button styles */
  .mat-form-field-suffix button {
    color: var(--text-secondary);
    transition: color 0.3s ease;
  }

  .mat-form-field-suffix button:hover {
    color: var(--primary-color);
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
    .register-container {
      padding: 16px;
      margin: 40px auto;
      max-width: 600px;
    }

    .form-row {
      flex-direction: column;
      gap: 16px;
    }

    .country-code,
    .mobile-number {
      flex: none;
    }

    .register-card mat-card-title {
      font-size: 1.6rem;
    }

    .register-button {
      padding: 12px 28px;
      font-size: 1rem;
      min-width: 120px;
    }
  }

  @media (max-width: 480px) {
    .register-container {
      padding: 12px;
      margin: 20px auto;
    }

    .register-card {
      padding: 20px;
    }

    .register-card mat-card-title {
      font-size: 1.4rem;
    }

    .full-width input, 
    .full-width select,
    .full-width textarea {
      padding: 12px 16px;
    }

    .success-popup {
      padding: 30px 24px;
    }
  }
`]


})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  showSuccessPopup = false;
  registrationData: any;
  showPassword = false;
  showConfirmPassword = false;
  passwordsMatch = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.registerForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email, this.emailFormatValidator()]],
      mobileNumber: ['', [
        Validators.required, 
        Validators.pattern(/^[6-9]\d{9}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
      ]],
      confirmPassword: ['', Validators.required],
      countryCode: ['+91', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      role: ['CUSTOMER', Validators.required],
      getUpdatesVia: ['EMAIL', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  // Custom email format validator
  emailFormatValidator() {
    return (control: any) => {
      const email = control.value;
      if (!email) return null;
      
      // Basic email format validation
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) {
        return { invalidEmailFormat: true };
      }
      
      // Check for common email providers and valid domains
      const domain = email.split('@')[1];
      if (domain && domain.length < 3) {
        return { invalidEmailDomain: true };
      }
      
      return null;
    };
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    
    return null;
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  checkPasswordMatch() {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('confirmPassword')?.value;
    
    if (confirmPassword) {
      this.passwordsMatch = password === confirmPassword;
      
      // Update form validation
      if (password !== confirmPassword) {
        this.registerForm.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      } else {
        this.registerForm.get('confirmPassword')?.setErrors(null);
      }
    } else {
      this.passwordsMatch = false;
    }
  }

  register() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const registerData = this.registerForm.value;

      console.log('Registering user:', registerData);

      this.authService.register(registerData).subscribe({
        next: (response: any) => {
          this.isLoading = false;
          console.log('Registration response:', response);
          
          if (response.success) {
            this.registrationData = response; // Store the entire response
            this.showSuccessPopup = true;
          } else {
            // Handle specific error messages
            let errorMessage = response.message || 'Registration failed';
            if (errorMessage.includes('Email already registered')) {
              errorMessage = 'This email is already registered. Please use a different email or try logging in.';
              // Clear the email field to help user
              this.registerForm.get('email')?.setValue('');
            }
            this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
          }
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Registration error:', error);
          
          let errorMessage = 'Registration failed. Please try again.';
          
          // Handle specific HTTP errors
          if (error.status === 400) {
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
              if (errorMessage.includes('Email already registered')) {
                errorMessage = 'This email is already registered. Please use a different email or try logging in.';
                // Clear the email field to help user
                this.registerForm.get('email')?.setValue('');
              }
            }
          } else if (error.status === 409) {
            errorMessage = 'This email is already registered. Please use a different email or try logging in.';
            // Clear the email field to help user
            this.registerForm.get('email')?.setValue('');
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  getRoleTitle(): string {
    const role = this.registerForm.get('role')?.value;
    return role === 'CUSTOMER' ? 'Customer' : 'Officer';
  }
} 