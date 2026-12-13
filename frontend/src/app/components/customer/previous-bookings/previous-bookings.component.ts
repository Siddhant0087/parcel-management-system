import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PreviousBookingsService } from '../../../services/previous-bookings.service';
import { BookingPage, Booking } from '../../../models/booking.model';

@Component({
  selector: 'app-previous-bookings',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule
  ],
  template: `
    <div class="bookings-container">
      <mat-card class="bookings-card">
        <mat-card-header>
          <mat-card-title>Previous Logistics Bookings</mat-card-title>
          <mat-card-subtitle>View your logistics booking history</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <!-- Bookings Table -->
          <div class="table-container">
            <table mat-table [dataSource]="bookings" class="bookings-table">
              <ng-container matColumnDef="bookingId">
                <th mat-header-cell *matHeaderCellDef>Booking ID</th>
                <td mat-cell *matCellDef="let booking">{{ booking.bookingId }}</td>
              </ng-container>

              <ng-container matColumnDef="bookingDate">
                <th mat-header-cell *matHeaderCellDef>Booking Date</th>
                <td mat-cell *matCellDef="let booking">{{ booking.createdAt | date:'medium' }}</td>
              </ng-container>

              <ng-container matColumnDef="receiverName">
                <th mat-header-cell *matHeaderCellDef>Receiver Name</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverName }}</td>
              </ng-container>

              <ng-container matColumnDef="deliveryAddress">
                <th mat-header-cell *matHeaderCellDef>Delivery Address</th>
                <td mat-cell *matCellDef="let booking">{{ booking.receiverAddress }}</td>
              </ng-container>

              <ng-container matColumnDef="amount">
                <th mat-header-cell *matHeaderCellDef>Amount</th>
                <td mat-cell *matCellDef="let booking">₹{{ booking.parcelServiceCost | number:'1.2-2' }}</td>
              </ng-container>

              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let booking">
                  <span class="status-badge" [class]="'status-' + booking.parcelStatus.toLowerCase()">
                    {{ booking.parcelStatus }}
                  </span>
                </td>
              </ng-container>

              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let booking">
                  <button mat-button color="primary" (click)="trackBooking(booking.bookingId)" class="action-button">
                    Track
                  </button>
                  <button mat-button color="warn" 
                          *ngIf="booking.parcelStatus === 'BOOKED'"
                          (click)="cancelBooking(booking.bookingId)"
                          class="action-button">
                    Cancel
                  </button>
                </td>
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

          <!-- Export Options -->
          <div class="export-section" *ngIf="totalElements > 10">
            <button mat-stroked-button (click)="exportBookings('xls')" class="export-button">
              Export to Excel
            </button>
            <button mat-stroked-button (click)="exportBookings('pdf')" class="export-button">
              Export to PDF
            </button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
  /* Animated Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: gradientSlide 12s ease infinite;
    width: 100vw;
  }

  @keyframes gradientSlide {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .bookings-container {
    padding: 24px;
    max-width: 1400px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: fadeIn 0.8s ease-in-out;
    backdrop-filter: blur(20px);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .bookings-card {
    margin-bottom: 20px;
  }

  .bookings-card mat-card-header {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    border-radius: 20px 20px 0 0;
    padding: 24px;
    margin: -16px -16px 24px -16px;
  }

  .bookings-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
  }

  .bookings-card mat-card-subtitle {
    font-size: 1rem;
    opacity: 0.9;
    font-family: 'Inter', sans-serif;
  }

  .table-container {
    margin-top: 24px;
    overflow-x: auto;
  }

  .bookings-table {
    width: 100%;
    border-collapse: collapse;
    background-color: var(--surface-color);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 8px 24px var(--shadow-color);
    border: 1px solid var(--border-color);
  }

  .bookings-table th, .bookings-table td {
    padding: 16px 20px;
    text-align: left;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-secondary);
    font-size: 0.95rem;
    font-family: 'Inter', sans-serif;
  }

  .bookings-table th {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    font-weight: 600;
    font-family: 'Inter', sans-serif;
  }

  .bookings-table tr:hover {
    background-color: rgba(230, 126, 34, 0.05);
  }

  .action-button {
    margin: 0 4px;
    border-radius: 8px;
    font-weight: 500;
    font-family: 'Inter', sans-serif;
    transition: all 0.3s ease;
  }

  .action-button:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .status-badge {
    display: inline-block;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: capitalize;
    font-family: 'Inter', sans-serif;
    letter-spacing: 0.5px;
  }

  .status-new {
    background-color: rgba(52, 152, 219, 0.1);
    color: var(--info-color);
    border: 1px solid var(--info-color);
  }

  .status-booked {
    background-color: rgba(39, 174, 96, 0.1);
    color: var(--success-color);
    border: 1px solid var(--success-color);
  }

  .status-in_transit {
    background-color: rgba(241, 196, 15, 0.1);
    color: var(--accent-color);
    border: 1px solid var(--accent-color);
  }

  .status-delivered {
    background-color: rgba(39, 174, 96, 0.1);
    color: var(--success-color);
    border: 1px solid var(--success-color);
  }

  .status-cancelled {
    background-color: rgba(231, 76, 60, 0.1);
    color: var(--warn-color);
    border: 1px solid var(--warn-color);
  }

  .export-section {
    margin-top: 24px;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: flex-end;
  }

  .export-button {
    background: linear-gradient(135deg, var(--accent-color), #F39C12);
    color: var(--text-primary);
    border: none;
    border-radius: 12px;
    padding: 12px 20px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
    box-shadow: 0 4px 16px rgba(241, 196, 15, 0.3);
  }

  .export-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(241, 196, 15, 0.4);
  }

  /* Paginator styling */
  ::ng-deep .mat-mdc-paginator {
    background: var(--surface-color);
    border-radius: 0 0 16px 16px;
    border-top: 1px solid var(--border-color);
  }

  ::ng-deep .mat-mdc-paginator-page-size-label {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  ::ng-deep .mat-mdc-paginator-range-label {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  /* Responsive design */
  @media (max-width: 1200px) {
    .bookings-container {
      max-width: 1200px;
    }
  }

  @media (max-width: 768px) {
    .bookings-container {
      padding: 16px;
      margin: 40px 15px;
    }

    .bookings-card mat-card-header {
      padding: 20px;
      margin: -16px -16px 20px -16px;
    }

    .bookings-card mat-card-title {
      font-size: 1.6rem;
    }

    .export-section {
      justify-content: center;
    }

    .bookings-table th, .bookings-table td {
      padding: 12px 16px;
      font-size: 0.85rem;
    }

    .action-button {
      padding: 6px 12px;
      font-size: 0.85rem;
    }
  }

  @media (max-width: 480px) {
    .bookings-container {
      padding: 12px;
      margin: 20px 10px;
    }

    .bookings-card mat-card-header {
      padding: 16px;
    }

    .bookings-card mat-card-title {
      font-size: 1.4rem;
    }

    .bookings-table th, .bookings-table td {
      padding: 10px 12px;
      font-size: 0.8rem;
    }

    .export-button {
      padding: 10px 16px;
      font-size: 0.9rem;
    }
  }
`]

})
export class PreviousBookingsComponent implements OnInit {
  bookings: Booking[] = [];
  displayedColumns: string[] = ['bookingId', 'bookingDate', 'receiverName', 'deliveryAddress', 'amount', 'status', 'actions'];
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;
  totalPages = 0;

  constructor(
    private previousBookingsService: PreviousBookingsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.previousBookingsService.getCustomerBookings(
      this.currentPage, 
      this.pageSize
    ).subscribe({
      next: (response: BookingPage) => {
        this.bookings = response.content;
        this.totalElements = response.totalElements;
        this.totalPages = response.totalPages;
        this.currentPage = response.currentPage;
        console.log('Loaded bookings:', this.bookings);
      },
      error: (error: any) => {
        console.error('Error loading bookings:', error);
        this.snackBar.open('Failed to load bookings', 'Close', { duration: 3000 });
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadBookings();
  }

  trackBooking(bookingId: string) {
    this.router.navigate(['/customer/tracking'], { queryParams: { bookingId } });
  }

  cancelBooking(bookingId: string) {
    // Implementation for cancel booking
    console.log('Cancelling booking:', bookingId);
  }

  exportBookings(format: string) {
    this.previousBookingsService.exportBookings(format).subscribe({
      next: (data: ArrayBuffer) => {
        const blob = new Blob([data], { type: 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `logistics-bookings.${format}`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error: any) => {
        console.error('Export error:', error);
        this.snackBar.open('Failed to export bookings', 'Close', { duration: 3000 });
      }
    });
  }
} 