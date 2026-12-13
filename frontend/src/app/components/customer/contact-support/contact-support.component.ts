import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-contact-support',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule
  ],
  template: `
    <div class="contact-support-container">
      <mat-card class="contact-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon class="support-icon">support_agent</mat-icon>
            Contact Logistics Support
          </mat-card-title>
          <mat-card-subtitle>Get help and support for your logistics services</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="support-info">
            <h3>How can we help you?</h3>
            <p>Our logistics support team is available 24/7 to assist you with any questions or concerns about your logistics services.</p>
            
            <div class="contact-methods">
              <div class="contact-method">
                <mat-icon>phone</mat-icon>
                <div>
                  <strong>Phone Support:</strong>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>email</mat-icon>
                <div>
                  <strong>Email Support:</strong>
                  <p>support&#64;logisticservice.com</p>
                </div>
              </div>
              
              <div class="contact-method">
                <mat-icon>schedule</mat-icon>
                <div>
                  <strong>Support Hours:</strong>
                  <p>24/7 Available</p>
                </div>
              </div>
            </div>

            <div class="additional-info">
              <h4>Common Support Topics:</h4>
              <ul>
                <li>Logistics booking assistance and modifications</li>
                <li>Shipment tracking and delivery status</li>
                <li>Payment and billing inquiries</li>
                <li>Technical support for the application</li>
                <li>General logistics service information</li>
              </ul>
            </div>
          </div>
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
    animation: supportPageShift 12s ease infinite;
    width: 100vw;
  }

  @keyframes supportPageShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .contact-support-container {
    padding: 24px;
    max-width: 900px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(142, 90, 48, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    animation: fadeInSupport 0.8s ease forwards;
    backdrop-filter: blur(20px);
  }

  @keyframes fadeInSupport {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .contact-card {
    margin-bottom: 20px;
  }

  .contact-card mat-card-header {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: white;
    border-radius: 20px 20px 0 0;
    padding: 24px;
    margin: -16px -16px 24px -16px;
  }

  .contact-card mat-card-title {
    font-size: 1.8rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
  }

  .contact-card mat-card-subtitle {
    font-size: 1rem;
    opacity: 0.9;
    font-family: 'Inter', sans-serif;
  }

  .support-icon {
    margin-right: 12px;
    vertical-align: middle;
    font-size: 1.8rem;
    color: var(--accent-color);
  }

  .support-info {
    margin-bottom: 32px;
  }

  .support-info h3 {
    color: var(--primary-color);
    margin-bottom: 16px;
    font-size: 1.5em;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
  }

  .support-info p {
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: 24px;
    font-size: 1.1em;
    font-family: 'Inter', sans-serif;
  }

  .contact-methods {
    display: grid;
    gap: 20px;
    margin-bottom: 32px;
  }

  .contact-method {
    display: flex;
    align-items: flex-start;
    padding: 20px 24px;
    background-color: var(--surface-color);
    border-radius: 16px;
    border-left: 4px solid var(--primary-color);
    box-shadow: 0 4px 16px var(--shadow-color);
    border: 1px solid var(--border-color);
    transition: all 0.3s ease;
  }

  .contact-method:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(142, 90, 48, 0.2);
    border-left-color: var(--accent-color);
  }

  .contact-method mat-icon {
    margin-right: 16px;
    color: var(--primary-color);
    font-size: 28px;
    margin-top: 4px;
  }

  .contact-method strong {
    display: block;
    color: var(--text-primary);
    font-weight: 600;
    margin-bottom: 6px;
    font-family: 'Poppins', sans-serif;
  }

  .contact-method p {
    margin: 0;
    color: var(--text-secondary);
    font-size: 1em;
    font-family: 'Inter', sans-serif;
  }

  .additional-info {
    margin-top: 32px;
    padding: 24px;
    background-color: rgba(39, 174, 96, 0.1);
    border-radius: 16px;
    border-left: 4px solid var(--success-color);
    box-shadow: 0 4px 16px var(--shadow-color);
    border: 1px solid var(--border-color);
  }

  .additional-info h4 {
    color: var(--success-color);
    margin-bottom: 16px;
    font-size: 1.3em;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
  }

  .additional-info ul {
    margin: 0;
    padding-left: 24px;
  }

  .additional-info li {
    color: var(--text-secondary);
    line-height: 1.7;
    margin-bottom: 10px;
    font-size: 1em;
    font-family: 'Inter', sans-serif;
  }

  /* Responsive design */
  @media (max-width: 768px) {
    .contact-support-container {
      padding: 20px;
      margin: 40px 15px;
    }

    .contact-card mat-card-header {
      padding: 20px;
      margin: -16px -16px 20px -16px;
    }

    .contact-card mat-card-title {
      font-size: 1.6rem;
    }

    .contact-method {
      flex-direction: column;
      align-items: flex-start;
      padding: 16px 20px;
    }

    .contact-method mat-icon {
      margin-bottom: 8px;
      margin-right: 0;
    }

    .support-info h3 {
      font-size: 1.3em;
    }

    .support-info p {
      font-size: 1em;
    }
  }

  @media (max-width: 480px) {
    .contact-support-container {
      padding: 16px;
      margin: 20px 10px;
    }

    .contact-card mat-card-header {
      padding: 16px;
    }

    .contact-card mat-card-title {
      font-size: 1.4rem;
    }

    .contact-method {
      padding: 16px 18px;
    }

    .additional-info {
      padding: 20px;
    }
  }
`]

})
export class ContactSupportComponent {
  constructor() {}
} 