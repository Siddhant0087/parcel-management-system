import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-cancel-booking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-cancel-booking-container">
      <h2>Officer Cancel Booking</h2>
      <p>Officer cancel booking functionality will be implemented here.</p>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(-45deg, #4facfe, #00c6fb, #2563eb, #1e40af);
    background-size: 400% 400%;
    animation: gradientBG 15s ease infinite;
  }

  @keyframes gradientBG {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .officer-cancel-booking-container {
    padding: 30px;
    max-width: 800px;
    margin: 60px auto;
    background: rgba(255, 255, 255, 0.97);
    border-radius: 16px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    animation: fadeIn 0.5s ease-out;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .officer-cancel-booking-container {
      padding: 20px;
      margin: 30px 15px;
    }
  }
`]

})
export class CancelBookingComponent {}