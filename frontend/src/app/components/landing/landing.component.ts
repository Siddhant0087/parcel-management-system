import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule
  ],
  template: `
    <!-- Navigation Toolbar -->
    <mat-toolbar class="navbar">
      <div class="navbar-brand">
        <mat-icon class="brand-icon">local_shipping</mat-icon>
        <span class="brand-text">Courier Service</span>
      </div>
      
      <span class="spacer"></span>
      
      <div class="navbar-links">
        <button mat-button (click)="scrollToFeatures()">Features</button>
        <button mat-button (click)="scrollToServices()">Services</button>
        <button mat-button (click)="scrollToContact()">Contact</button>
        <button mat-button (click)="navigateToLogin()" class="login-btn">Login</button>
        <button mat-raised-button color="accent" (click)="navigateToRegister()" class="register-btn">Register</button>
      </div>
    </mat-toolbar>

    <div class="landing-container">
      <!-- Hero Section -->
      <div class="hero-section">
        <div class="hero-content">
          <div class="hero-text">
            <h1>Professional<br>Logistics Solutions</h1>
            <p>Experience world-class parcel delivery with our advanced courier management system. 
               Track shipments in real-time and enjoy seamless logistics operations.</p>
            <div class="hero-buttons">
              <button mat-raised-button color="primary" size="large" (click)="navigateToRegister()">
                Get Started
              </button>
              <button mat-stroked-button color="primary" size="large" (click)="scrollToFeatures()">
                Learn More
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
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-section" id="features">
        <h2>Why Choose Our Logistics Service?</h2>
        <div class="features-grid">
          <mat-card class="feature-card">
            <mat-card-content>
              <div class="feature-icon-container">
                <mat-icon class="feature-icon">gps_fixed</mat-icon>
                <div class="icon-background"></div>
              </div>
              <h3>Advanced Tracking</h3>
              <p>Real-time GPS tracking and monitoring for all your shipments.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <div class="feature-icon-container">
                <mat-icon class="feature-icon">verified_user</mat-icon>
                <div class="icon-background"></div>
              </div>
              <h3>Secure Handling</h3>
              <p>Professional handling with insurance coverage for your valuable packages.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <div class="feature-icon-container">
                <mat-icon class="feature-icon">schedule</mat-icon>
                <div class="icon-background"></div>
              </div>
              <h3>Flexible Scheduling</h3>
              <p>Choose your preferred pickup and delivery windows.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <div class="feature-icon-container">
                <mat-icon class="feature-icon">headset_mic</mat-icon>
                <div class="icon-background"></div>
              </div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support for all your logistics needs.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <div class="feature-icon-container">
                <mat-icon class="feature-icon">account_balance_wallet</mat-icon>
                <div class="icon-background"></div>
              </div>
              <h3>Multiple Payments</h3>
              <p>Secure payment options including cards, digital wallets, and bank transfers.</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="feature-card">
            <mat-card-content>
              <div class="feature-icon-container">
                <mat-icon class="feature-icon">local_shipping</mat-icon>
                <div class="icon-background"></div>
              </div>
              <h3>Express Delivery</h3>
              <p>Premium express services for time-critical shipments.</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Services Section -->
      <div class="services-section" id="services">
        <h2>Our Logistics Services</h2>
        <div class="services-grid">
          <mat-card class="service-card">
            <mat-card-header>
              <mat-icon class="service-icon">local_shipping</mat-icon>
              <mat-card-title>Standard Logistics</mat-card-title>
              <mat-card-subtitle>3-5 Business Days</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Reliable standard logistics service for your regular shipping requirements.</p>
              <ul>
                <li>Advanced tracking system</li>
                <li>Delivery confirmation</li>
                <li>Professional handling</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-icon class="service-icon">rocket_launch</mat-icon>
              <mat-card-title>Express Logistics</mat-card-title>
              <mat-card-subtitle>1-2 Business Days</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Fast express logistics for urgent shipments and time-sensitive deliveries.</p>
              <ul>
                <li>Priority handling</li>
                <li>Real-time monitoring</li>
                <li>Guaranteed delivery</li>
              </ul>
            </mat-card-content>
          </mat-card>

          <mat-card class="service-card">
            <mat-card-header>
              <mat-icon class="service-icon">schedule</mat-icon>
              <mat-card-title>Same Day Logistics</mat-card-title>
              <mat-card-subtitle>Same Day</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>Premium same-day logistics for critical shipments and urgent deliveries.</p>
              <ul>
                <li>Premium service</li>
                <li>Dedicated logistics team</li>
                <li>Live tracking updates</li>
              </ul>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <!-- Contact Section -->
      <div class="contact-section" id="contact">
        <h2>Contact Our Logistics Team</h2>
        <div class="contact-info">
          <div class="contact-item">
            <mat-icon>phone_in_talk</mat-icon>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>mail</mat-icon>
            <div>
              <h4>Email</h4>
              <p>{{ supportEmail }}</p>
            </div>
          </div>
          <div class="contact-item">
            <mat-icon>warehouse</mat-icon>
            <div>
              <h4>Address</h4>
              <p>123 Logistics Park, Industrial City, IC 12345</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer">
        <div class="footer-content">
          <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a (click)="navigateToLogin()">Login</a></li>
              <li><a (click)="navigateToRegister()">Register</a></li>
              <li><a (click)="scrollToFeatures()">Services</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Logistics Services</h3>
            <ul>
              <li>Standard Logistics</li>
              <li>Express Logistics</li>
              <li>Same Day Logistics</li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>Contact</h3>
            <ul>
              <li>Phone: +91 98765 43210</li>
              <li>Email: {{ supportEmail }}</li>
              <li>Address: 123 Logistics Park</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 Courier Service Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
  /* Navigation Toolbar */
  .navbar {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255,255,255,0.2);
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    padding: 0 30px;
    height: 70px;
    display: flex;
    align-items: center;
    box-shadow: 0 10px 40px rgba(142, 90, 48, 0.3);
  }

  .navbar-brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .brand-icon {
    font-size: 2em;
    background: linear-gradient(135deg, var(--accent-color), #F39C12);
    -webkit-background-clip: text;
    color: transparent;
    animation: iconPulse 3s infinite ease-in-out;
  }

  @keyframes iconPulse {
    0%,100% { transform: scale(1); }
    50% { transform: scale(1.08); }
  }

  .brand-text {
    font-size: 1.5em;
    font-weight: 800;
    letter-spacing: 1px;
    color: #ffffff;
    font-family: 'Poppins', sans-serif;
  }

  .spacer { flex: 1; }

  .navbar-links {
    display: flex;
    gap: 12px;
  }

  .navbar-links button {
    border: none;
    padding: 8px 18px;
    font-size: 0.95em;
    border-radius: 50px;
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
  }

  .login-btn {
    background: transparent;
    color: #ffffff;
    border: 1px solid var(--accent-color);
  }
  .login-btn:hover {
    background: rgba(241, 196, 15, 0.15);
  }

  .register-btn {
    background: linear-gradient(135deg, var(--accent-color), #F39C12);
    color: var(--text-primary);
    box-shadow: 0 5px 20px rgba(241, 196, 15, 0.3);
  }
  .register-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(241, 196, 15, 0.4);
  }

  /* Main Container */
  .landing-container {
    margin-top: 70px;
    width: 100%;
  }

  /* Hero Section */
  .hero-section {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 80px 20px;
    background: linear-gradient(-45deg, var(--primary-color), var(--primary-dark), #D35400, #E67E22);
    background-size: 400% 400%;
    animation: gradientShift 12s ease infinite;
    color: #ffffff;
    min-height: 70vh;
    border-bottom-left-radius: 50px;
    border-bottom-right-radius: 50px;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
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

  @keyframes iconPulse {
    0%, 100% { 
      transform: translate(-50%, -50%) scale(1);
      opacity: 0.1;
    }
    50% { 
      transform: translate(-50%, -50%) scale(1.1);
      opacity: 0.3;
    }
  }

  .hero-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1400px;
    width: 100%;
    gap: 60px;
  }

  .hero-text h1 {
    font-size: 3.2em;
    font-weight: 900;
    line-height: 1.1;
    color: #ffffff;
    font-family: 'Poppins', sans-serif;
  }

  .hero-text p {
    font-size: 1.2em;
    opacity: 0.95;
    margin-top: 15px;
    color: #FDF2E9;
    font-family: 'Inter', sans-serif;
  }

  .hero-buttons {
    display: flex;
    gap: 20px;
    margin-top: 25px;
  }

  .hero-buttons button {
    padding: 12px 30px;
    border-radius: 50px;
    font-weight: 600;
    background: white;
    color: var(--primary-color);
    border: none;
    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
    font-family: 'Inter', sans-serif;
  }
  .hero-buttons button:hover {
    transform: translateY(-3px);
    background: #f0f9ff;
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

  /* Features Section */
  .features-section {
    padding: 70px 20px;
    background: var(--background-color);
    width: 100%;
  }

  .features-section h2 {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 50px;
    font-family: 'Poppins', sans-serif;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 30px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .feature-card {
    background: var(--surface-color);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 8px 32px var(--shadow-color);
    transition: all 0.3s ease;
    border: 1px solid var(--border-color);
    text-align: center;
  }
  .feature-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px rgba(142, 90, 48, 0.2);
  }
  
  .feature-icon-container {
    position: relative;
    display: inline-block;
    margin-bottom: 20px;
  }

  .feature-icon {
    color: var(--primary-color);
    font-size: 3em;
    position: relative;
    z-index: 2;
  }

  .icon-background {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 80px;
    height: 80px;
    background: radial-gradient(circle, rgba(230, 126, 34, 0.1) 0%, transparent 70%);
    border-radius: 50%;
    animation: iconPulse 3s ease-in-out infinite;
  }

  .feature-card h3 {
    color: var(--text-primary);
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    margin-bottom: 15px;
  }

  .feature-card p {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
    line-height: 1.6;
  }

  /* Services Section */
  .services-section {
    padding: 70px 20px;
    background: var(--surface-color);
    width: 100%;
  }

  .services-section h2 {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 50px;
    font-family: 'Poppins', sans-serif;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 30px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .service-card {
    background: var(--surface-color);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 8px 32px var(--shadow-color);
    transition: all 0.3s ease;
    border: 1px solid var(--border-color);
  }
  .service-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 48px rgba(142, 90, 48, 0.2);
  }
  
  .service-card h3 {
    color: var(--primary-color);
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
  }

  .service-card li:before {
    color: var(--accent-color);
  }

  .service-card ul {
    list-style: none;
    padding: 0;
  }

  .service-card li {
    padding: 5px 0;
    position: relative;
    padding-left: 20px;
    font-family: 'Inter', sans-serif;
    color: var(--text-secondary);
  }

  .service-card li:before {
    content: "✓";
    position: absolute;
    left: 0;
    color: var(--accent-color);
    font-weight: bold;
  }

  .service-icon {
    font-size: 2.5rem;
    color: var(--primary-color);
    margin-bottom: 16px;
    display: block;
    text-align: center;
  }

  /* Contact Section */
  .contact-section {
    padding: 70px 20px;
    background: var(--background-color);
    width: 100%;
  }

  .contact-section h2 {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--text-primary);
    margin-bottom: 50px;
    font-family: 'Poppins', sans-serif;
  }

  .contact-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    max-width: 1400px;
    margin: 0 auto;
  }

  .contact-item {
    background: var(--surface-color);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 8px 32px var(--shadow-color);
    transition: all 0.3s ease;
    border: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  .contact-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 48px rgba(142, 90, 48, 0.2);
  }
  
  .contact-item mat-icon {
    font-size: 2.5em;
    color: var(--primary-color);
  }

  .contact-item h4 {
    color: var(--primary-color);
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    margin-bottom: 5px;
  }

  .contact-item p {
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
    margin: 0;
  }

  /* Footer */
  .footer {
    background: linear-gradient(135deg, var(--primary-dark), var(--text-primary));
    padding: 40px 20px;
    color: white;
    text-align: center;
    width: 100%;
  }
  
  .footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 40px;
    max-width: 1400px;
    margin: 0 auto;
    text-align: left;
  }

  .footer-section h3 {
    color: var(--accent-color);
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    margin-bottom: 20px;
  }

  .footer-section ul {
    list-style: none;
    padding: 0;
  }

  .footer-section li {
    padding: 5px 0;
    font-family: 'Inter', sans-serif;
  }

  .footer-section a {
    color: white;
    text-decoration: none;
    cursor: pointer;
    transition: color 0.3s ease;
  }

  .footer-section a:hover {
    color: var(--accent-color);
  }

  .footer-bottom {
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    font-family: 'Inter', sans-serif;
  }

  /* Responsive Design */
  @media (max-width: 1200px) {
    .hero-content {
      max-width: 1200px;
    }
    
    .features-grid,
    .services-grid,
    .contact-info {
      max-width: 1200px;
    }
  }

  @media (max-width: 768px) {
    .hero-section {
      padding: 60px 20px;
    }

    .hero-content {
      flex-direction: column;
      text-align: center;
      gap: 40px;
    }

    .hero-text h1 {
      font-size: 2.5rem;
    }

    .hero-buttons {
      justify-content: center;
      flex-wrap: wrap;
    }

    .logistics-illustration {
      width: 250px;
      height: 250px;
    }

    .logistics-icon {
      font-size: 100px;
      width: 100px;
      height: 100px;
    }

    .features-grid,
    .services-grid {
      grid-template-columns: 1fr;
    }

    .contact-info {
      grid-template-columns: 1fr;
    }

    .navbar {
      padding: 0 20px;
    }

    .navbar-links {
      gap: 8px;
    }

    .navbar-links button {
      padding: 6px 12px;
      font-size: 0.9em;
    }
  }

  @media (max-width: 480px) {
    .hero-text h1 {
      font-size: 2rem;
    }

    .hero-text p {
      font-size: 1.1rem;
    }

    .features-section h2,
    .services-section h2,
    .contact-section h2 {
      font-size: 2rem;
    }

    .navbar-links {
      display: none;
    }
  }
`]



})
export class LandingComponent {
  supportEmail = 'support@courierservice.com';

  constructor(private router: Router) {}

  navigateToLogin() {
    this.router.navigate(['/login']);
  }

  navigateToRegister() {
    this.router.navigate(['/register']);
  }

  scrollToFeatures() {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServices() {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToContact() {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  }
} 