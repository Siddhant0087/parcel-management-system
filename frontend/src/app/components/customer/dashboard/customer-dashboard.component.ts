import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  template: `
    <div class="dashboard-container">
      <mat-toolbar color="primary">
        <span>Customer Dashboard</span>
        <span class="spacer"></span>
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/customer/profile">
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </button>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>
      </mat-toolbar>

      <div class="welcome-section">
        <h2>Welcome, {{ currentUser?.customerName }}!</h2>
        <p>Customer ID: {{ currentUser?.uniqueId || currentUser?.id }}</p>
      </div>

      <div class="menu-grid">
        <mat-card class="menu-card" routerLink="/customer/booking">
          <mat-card-content>
            <mat-icon>local_shipping</mat-icon>
            <h3>Booking Service</h3>
            <p>Create a new logistics booking</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/tracking">
          <mat-card-content>
            <mat-icon>gps_fixed</mat-icon>
            <h3>Tracking</h3>
            <p>Track your shipments</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/previous-bookings">
          <mat-card-content>
            <mat-icon>inventory_2</mat-icon>
            <h3>Previous Bookings</h3>
            <p>View logistics history</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/feedback">
          <mat-card-content>
            <mat-icon>rate_review</mat-icon>
            <h3>Add Feedback</h3>
            <p>Provide feedback for delivered shipments</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/cancel-booking">
          <mat-card-content>
            <mat-icon>block</mat-icon>
            <h3>Cancel Booking</h3>
            <p>Cancel your logistics bookings</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="menu-card" routerLink="/customer/contact-support">
          <mat-card-content>
            <mat-icon>headset_mic</mat-icon>
            <h3>Contact Support</h3>
            <p>Get help and support</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
  /* Full Dashboard Background */
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: dashboardBgShift 12s ease infinite;
    width: 100vw;
  }

  @keyframes dashboardBgShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .dashboard-container {
    padding-bottom: 60px;
    width: 100%;
  }

  .spacer {
    flex: 1 1 auto;
  }

  .welcome-section {
    text-align: center;
    padding: 60px 20px 40px;
    color: white;
  }

  .welcome-section h2 {
    margin: 0 0 10px 0;
    font-size: 2.8rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    font-family: 'Poppins', sans-serif;
  }

  .welcome-section p {
    margin: 0;
    font-size: 1.2rem;
    opacity: 0.95;
    font-weight: 400;
    font-family: 'Inter', sans-serif;
  }

  .menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    padding: 20px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .menu-card {
    cursor: pointer;
    transition: all 0.3s ease;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(16px);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(142, 90, 48, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .menu-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px rgba(142, 90, 48, 0.3);
  }

  .menu-card mat-card-content {
    text-align: center;
    padding: 35px 30px;
  }

  .menu-card mat-icon {
    font-size: 3.5rem;
    width: 3.5rem;
    height: 3.5rem;
    color: var(--primary-color);
    margin-bottom: 20px;
    transition: transform 0.3s ease;
  }

  .menu-card:hover mat-icon {
    transform: scale(1.1);
    color: var(--primary-dark);
  }

  .menu-card h3 {
    margin: 0 0 12px 0;
    color: var(--text-primary);
    font-size: 1.6rem;
    font-weight: 600;
    font-family: 'Poppins', sans-serif;
  }

  .menu-card p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 1rem;
    font-weight: 400;
    font-family: 'Inter', sans-serif;
    line-height: 1.5;
  }

  /* Responsive design */
  @media (max-width: 1200px) {
    .menu-grid {
      max-width: 1200px;
    }
  }

  @media (max-width: 768px) {
    .menu-grid {
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      padding: 16px;
    }

    .welcome-section h2 {
      font-size: 2.2rem;
    }

    .menu-card mat-card-content {
      padding: 28px 20px;
    }
  }

  @media (max-width: 600px) {
    .welcome-section h2 {
      font-size: 2rem;
    }

    .menu-card mat-card-content {
      padding: 24px 16px;
    }

    .menu-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }
`]

})
export class CustomerDashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUserByRole('CUSTOMER');
    if (!this.currentUser || !this.authService.isCustomerAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  logout() {
    this.authService.logoutByRole('CUSTOMER');
    this.router.navigate(['/login']);
  }
}