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
import { FeedbackService } from '../../../services/feedback.service';
import { FeedbackResponse } from '../../../models/feedback.model';

@Component({
  selector: 'app-feedback',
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
    <div class="feedback-container">
      <mat-card class="feedback-card">
        <mat-card-header>
          <mat-card-title>Add Logistics Feedback</mat-card-title>
          <mat-card-subtitle>Share your experience with our logistics service</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="feedbackForm" (ngSubmit)="submitFeedback()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Booking ID</mat-label>
              <input matInput formControlName="bookingId" 
                     placeholder="Enter booking ID">
              <mat-error *ngIf="feedbackForm.get('bookingId')?.hasError('required')">
                Booking ID is required
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Feedback Description</mat-label>
              <textarea matInput formControlName="description" 
                        rows="4" 
                        placeholder="Share your experience with our logistics service (minimum 10 characters)..."></textarea>
              <mat-error *ngIf="feedbackForm.get('description')?.hasError('required')">
                Feedback description is required
              </mat-error>
              <mat-error *ngIf="feedbackForm.get('description')?.hasError('minlength')">
                Feedback description must be at least 10 characters
              </mat-error>
              <mat-error *ngIf="feedbackForm.get('description')?.hasError('maxlength')">
                Feedback description cannot exceed 500 characters
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Rating</mat-label>
              <mat-select formControlName="rating">
                <mat-option value="1">1 Star</mat-option>
                <mat-option value="2">2 Stars</mat-option>
                <mat-option value="3">3 Stars</mat-option>
                <mat-option value="4">4 Stars</mat-option>
                <mat-option value="5">5 Stars</mat-option>
              </mat-select>
              <mat-error *ngIf="feedbackForm.get('rating')?.hasError('required')">
                Rating is required
              </mat-error>
            </mat-form-field>

            <div class="form-actions">
              <button mat-raised-button color="primary" 
                      type="submit" 
                      [disabled]="feedbackForm.invalid || isLoading"
                      class="submit-button">
                <mat-spinner diameter="20" *ngIf="isLoading"></mat-spinner>
                <span *ngIf="!isLoading">Submit Feedback</span>
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  /* Page Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: feedbackPageShift 12s ease infinite;
    width: 100vw;
  }

  @keyframes feedbackPageShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .feedback-container {
    padding: 24px;
    max-width: 700px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: fadeInFeedback 0.8s ease forwards;
    backdrop-filter: blur(20px);
  }

  @keyframes fadeInFeedback {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .feedback-card {
    margin-bottom: 20px;
  }

  .feedback-card mat-card-header {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    border-radius: 20px 20px 0 0;
    padding: 24px;
    margin: -16px -16px 24px -16px;
  }

  .feedback-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .feedback-card mat-card-subtitle {
    font-size: 1rem;
    opacity: 0.9;
    font-family: 'Inter', sans-serif;
  }

  .full-width {
    width: 100%;
    margin-bottom: 24px;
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
    margin-top: 32px;
  }

  .submit-button {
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
    min-width: 180px;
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
    .feedback-container {
      padding: 20px;
      margin: 40px 15px;
    }

    .feedback-card mat-card-header {
      padding: 20px;
      margin: -16px -16px 20px -16px;
    }

    .feedback-card mat-card-title {
      font-size: 1.6rem;
    }

    .submit-button {
      padding: 12px 28px;
      font-size: 1rem;
      min-width: 160px;
    }
  }

  @media (max-width: 600px) {
    .feedback-container {
      margin: 30px 10px;
      padding: 16px;
    }

    .feedback-card mat-card-header {
      padding: 16px;
    }

    .feedback-card mat-card-title {
      font-size: 1.4rem;
    }

    .full-width input,
    .full-width select,
    .full-width textarea {
      padding: 12px 16px;
    }
  }
`]

})
export class FeedbackComponent {
  feedbackForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private snackBar: MatSnackBar
  ) {
    this.feedbackForm = this.fb.group({
      bookingId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      rating: ['', Validators.required]
    });
  }

  submitFeedback() {
    if (this.feedbackForm.valid) {
      this.isLoading = true;
      const feedbackData = this.feedbackForm.value;

      console.log('Submitting feedback:', feedbackData);

      this.feedbackService.addFeedback(feedbackData).subscribe({
        next: (response: FeedbackResponse) => {
          this.isLoading = false;
          if (response.success) {
            this.snackBar.open(response.message || 'Feedback submitted successfully', 'Close', { duration: 3000 });
            this.feedbackForm.reset();
          } else {
            this.snackBar.open(response.message || 'Feedback submission failed', 'Close', { duration: 3000 });
          }
          console.log('Feedback response:', response);
        },
        error: (error: any) => {
          this.isLoading = false;
          console.error('Error submitting feedback:', error);
          
          let errorMessage = 'Failed to submit feedback. Please try again.';
          
          // Handle validation errors from backend
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.status === 400) {
            errorMessage = 'Please check your input and try again.';
          }
          
          this.snackBar.open(errorMessage, 'Close', { duration: 5000 });
        }
      });
    } else {
      this.snackBar.open('Please fill all fields correctly', 'Close', { duration: 3000 });
    }
  }
}