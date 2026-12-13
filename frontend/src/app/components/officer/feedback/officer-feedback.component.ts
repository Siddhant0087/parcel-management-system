import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FeedbackService } from '../../../services/feedback.service';
import { Feedback } from '../../../models/feedback.model';

@Component({
  selector: 'app-officer-feedback',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule
  ],
  template: `
    <div class="feedback-container">
      <mat-card class="feedback-card">
        <mat-card-header>
          <mat-card-title>Customer Feedback</mat-card-title>
          <mat-card-subtitle>View all customer feedback for delivered parcels</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="table-container">
            <table mat-table [dataSource]="feedbacks" class="feedback-table">
              <ng-container matColumnDef="orderId">
                <th mat-header-cell *matHeaderCellDef>Order ID</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.booking?.bookingId }}</td>
              </ng-container>

              <ng-container matColumnDef="customerName">
                <th mat-header-cell *matHeaderCellDef>Customer Name</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.customer?.customerName }}</td>
              </ng-container>

              <ng-container matColumnDef="description">
                <th mat-header-cell *matHeaderCellDef>Feedback Description</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.feedbackDescription }}</td>
              </ng-container>

              <ng-container matColumnDef="rating">
                <th mat-header-cell *matHeaderCellDef>Rating</th>
                <td mat-cell *matCellDef="let feedback">
                  <div class="rating">
                    <span *ngFor="let star of [1,2,3,4,5]" 
                          [class]="star <= feedback.rating ? 'star filled' : 'star'">
                      ★
                    </span>
                    <span class="rating-text">({{ feedback.rating }}/5)</span>
                  </div>
                </td>
              </ng-container>

              <ng-container matColumnDef="dateTime">
                <th mat-header-cell *matHeaderCellDef>Date & Time</th>
                <td mat-cell *matCellDef="let feedback">{{ feedback.createdAt | date:'medium' }}</td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
            </table>

            <mat-paginator 
              [length]="totalElements"
              [pageSize]="pageSize"
              [pageIndex]="currentPage"
              [pageSizeOptions]="[5, 10, 25, 50]"
              (page)="onPageChange($event)">
            </mat-paginator>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #1976d2, #1e3a8a);
    background-size: 400% 400%;
    animation: gradientFlow 15s ease infinite;
    padding: 40px 20px;
  }

  @keyframes gradientFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .feedback-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    animation: fadeIn 0.6s ease-in-out;
  }

  .feedback-card {
    margin-bottom: 20px;
  }

  .table-container {
    margin-top: 20px;
    overflow-x: auto;
  }

  .feedback-table {
    width: 100%;
    border-collapse: collapse;
  }

  .feedback-table th, .feedback-table td {
    padding: 12px 16px;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }

  .feedback-table th {
    background-color: #e3f2fd;
    color: #1976d2;
    font-weight: 600;
  }

  .rating {
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .star {
    color: #ccc;
    font-size: 20px;
    transition: color 0.3s;
  }

  .star.filled {
    color: #ffd700;
  }

  .rating-text {
    margin-left: 8px;
    font-size: 12px;
    color: #555;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    .feedback-container {
      padding: 20px;
    }

    .feedback-table th, .feedback-table td {
      padding: 10px;
    }
  }
`]

})
export class OfficerFeedbackComponent implements OnInit {
  feedbacks: Feedback[] = [];
  displayedColumns: string[] = ['orderId', 'customerName', 'description', 'rating', 'dateTime'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;

  constructor(
    private feedbackService: FeedbackService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    this.feedbackService.getAllFeedbacks(this.currentPage, this.pageSize).subscribe({
      next: (response: any) => {
        this.feedbacks = response.content || response;
        this.totalElements = response.totalElements || response.length;
        console.log('Loaded feedbacks:', this.feedbacks);
      },
      error: (error: any) => {
        console.error('Error loading feedbacks:', error);
        this.snackBar.open('Failed to load feedbacks', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadFeedbacks();
  }
} 