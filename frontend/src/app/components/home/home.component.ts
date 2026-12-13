import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatGridListModule],
  template: `
    <div class="home-container">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <h1 class="hero-title">Professional Logistics Management System</h1>
          <p class="hero-subtitle">
            Advanced, reliable, and secure logistics solutions at your fingertips
          </p>
          <div class="hero-buttons">
            <button mat-raised-button color="primary" (click)="navigateToRegister()" class="hero-button">
              <mat-icon>person_add</mat-icon>
              Get Started
            </button>
            <button mat-stroked-button color="primary" (click)="navigateToLogin()" class="hero-button">
              <mat-icon>login</mat-icon>
              Login
            </button>
          </div>
        </div>
        <div class="hero-image">
          <div class="logistics-illustration">
            <div class="icon-container">
              <mat-icon class="logistics-icon">warehouse</mat-icon>
              <div class="icon-glow"></div>
            </div>
            <div class="floating-elements">
              <div class="floating-icon">🚚</div>
              <div class="floating-icon">📦</div>
              <div class="floating-icon">🌐</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="features-section">
        <h2 class="section-title">Our Logistics Services</h2>
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">local_shipping</mat-icon>
              <mat-card-title>Express Logistics</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Fast and reliable logistics within 24 hours to your destination.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">gps_fixed</mat-icon>
              <mat-card-title>Advanced Tracking</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Track your shipments in real-time with our advanced GPS tracking system.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">verified_user</mat-icon>
              <mat-card-title>Secure Handling</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Your shipments are handled with utmost care and professional security.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-header>
              <mat-icon mat-card-avatar color="primary">account_balance_wallet</mat-icon>
              <mat-card-title>Easy Payment</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>Multiple secure payment options for your convenience.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </section>

      <!-- How It Works Section -->
      <section class="how-it-works-section">
        <h2 class="section-title">How Our Logistics Work</h2>
        <div class="steps-container">
          <div class="step">
            <div class="step-number">1</div>
            <h3>Register & Login</h3>
            <p>Create your account and login to access our professional logistics services</p>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <h3>Book Your Shipment</h3>
            <p>Fill in the details and book your shipment for professional logistics</p>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <h3>Track & Monitor</h3>
            <p>Track your shipment's journey in real-time with advanced GPS</p>
          </div>
          <div class="step">
            <div class="step-number">4</div>
            <h3>Receive Delivery</h3>
            <p>Get your shipment delivered safely to your destination</p>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="cta-content">
          <h2>Ready to Experience Professional Logistics?</h2>
          <p>Join thousands of satisfied customers who trust us with their logistics needs</p>
          <button mat-raised-button color="accent" (click)="navigateToRegister()" class="cta-button">
            Start Your Logistics Journey Today
          </button>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      width: 100vw;
      min-height: 100vh;
      background: var(--background-color);
      overflow-x: hidden;
    }

    .hero-section {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 80px 24px;
      max-width: 1400px;
      margin: 0 auto;
      min-height: 60vh;
      background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
      border-radius: 0 0 50px 50px;
      margin-bottom: 40px;
    }

    .hero-content {
      flex: 1;
      max-width: 600px;
    }

    .hero-title {
      font-size: 3.5rem;
      font-weight: 700;
      color: white;
      margin-bottom: 20px;
      line-height: 1.2;
      font-family: 'Poppins', sans-serif;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 40px;
      line-height: 1.6;
      font-family: 'Inter', sans-serif;
    }

    .hero-buttons {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
    }

    .hero-button {
      padding: 12px 24px;
      font-size: 1.1rem;
      font-family: 'Inter', sans-serif;
    }

    .hero-image {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .logistics-illustration {
      width: 300px;
      height: 300px;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-container {
      position: relative;
      z-index: 2;
      width: 200px;
      height: 200px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(10px);
      border: 2px solid rgba(255, 255, 255, 0.2);
    }

    .icon-glow {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 200px;
      height: 200px;
      background: radial-gradient(circle, rgba(241, 196, 15, 0.3) 0%, transparent 70%);
      border-radius: 50%;
      animation: pulse 3s ease-in-out infinite;
    }

    .floating-elements {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .floating-icon {
      position: absolute;
      font-size: 24px;
      animation: floatElement 4s ease-in-out infinite;
    }

    .floating-icon:nth-child(1) {
      top: 20%;
      left: 10%;
      animation-delay: 0s;
    }

    .floating-icon:nth-child(2) {
      top: 70%;
      right: 15%;
      animation-delay: 1.5s;
    }

    .floating-icon:nth-child(3) {
      bottom: 20%;
      left: 20%;
      animation-delay: 3s;
    }

    .logistics-icon {
      font-size: 120px;
      width: 120px;
      height: 120px;
      color: var(--accent-color);
    }

    .features-section {
      padding: 80px 24px;
      background: var(--surface-color);
      width: 100%;
    }

    .section-title {
      text-align: center;
      font-size: 2.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 60px;
      font-family: 'Poppins', sans-serif;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 32px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .feature-card {
      text-align: center;
      padding: 32px;
      transition: all 0.3s ease;
      border-radius: 16px;
      box-shadow: 0 8px 24px var(--shadow-color);
      border: 1px solid var(--border-color);
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 16px 48px rgba(142, 90, 48, 0.2);
    }

    .feature-card mat-icon[mat-card-avatar] {
      font-size: 2.5em;
      width: 2.5em;
      height: 2.5em;
      color: var(--primary-color);
    }

    .feature-card mat-card-title {
      color: var(--text-primary);
      font-family: 'Poppins', sans-serif;
      font-weight: 600;
      margin-top: 16px;
    }

    .feature-card mat-card-content p {
      color: var(--text-secondary);
      font-family: 'Inter', sans-serif;
      line-height: 1.6;
    }

    .how-it-works-section {
      padding: 80px 24px;
      background: var(--background-color);
      width: 100%;
    }

    .steps-container {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 40px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .step {
      text-align: center;
      padding: 32px;
      background: var(--surface-color);
      border-radius: 16px;
      box-shadow: 0 8px 24px var(--shadow-color);
      border: 1px solid var(--border-color);
      transition: all 0.3s ease;
    }

    .step:hover {
      transform: translateY(-5px);
      box-shadow: 0 16px 48px rgba(142, 90, 48, 0.2);
    }

    .step-number {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0 auto 20px;
      font-family: 'Inter', sans-serif;
    }

    .step h3 {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 16px;
      font-family: 'Poppins', sans-serif;
    }

    .step p {
      color: var(--text-secondary);
      line-height: 1.6;
      font-family: 'Inter', sans-serif;
    }

    .cta-section {
      padding: 80px 24px;
      background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
      text-align: center;
      width: 100%;
    }

    .cta-content h2 {
      font-size: 2.5rem;
      font-weight: 600;
      color: white;
      margin-bottom: 20px;
      font-family: 'Poppins', sans-serif;
    }

    .cta-content p {
      font-size: 1.25rem;
      color: rgba(255, 255, 255, 0.9);
      margin-bottom: 40px;
      font-family: 'Inter', sans-serif;
    }

    .cta-button {
      padding: 16px 32px;
      font-size: 1.2rem;
      font-family: 'Inter', sans-serif;
    }

    @media (max-width: 1200px) {
      .hero-section {
        max-width: 1200px;
      }
      
      .features-grid,
      .steps-container {
        max-width: 1200px;
      }
    }

    @media (max-width: 768px) {
      .hero-section {
        flex-direction: column;
        text-align: center;
        padding: 40px 16px;
        border-radius: 0 0 30px 30px;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .hero-buttons {
        justify-content: center;
      }

      .logistics-illustration {
        width: 200px;
        height: 200px;
        margin-top: 40px;
      }

      .logistics-icon {
        font-size: 80px;
        width: 80px;
        height: 80px;
      }

      .section-title {
        font-size: 2rem;
      }

      .features-grid {
        grid-template-columns: 1fr;
      }

      .steps-container {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .hero-title {
        font-size: 2rem;
      }

      .hero-subtitle {
        font-size: 1.1rem;
      }

      .section-title {
        font-size: 1.75rem;
      }

      .cta-content h2 {
        font-size: 2rem;
      }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    @keyframes pulse {
      0%, 100% { 
        transform: translate(-50%, -50%) scale(1);
        opacity: 0.3;
      }
      50% { 
        transform: translate(-50%, -50%) scale(1.2);
        opacity: 0.6;
      }
    }

    @keyframes floatElement {
      0%, 100% { 
        transform: translateY(0px) rotate(0deg);
        opacity: 0.7;
      }
      50% { 
        transform: translateY(-15px) rotate(180deg);
        opacity: 1;
      }
    }
  `]
})
export class HomeComponent {
  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
} 