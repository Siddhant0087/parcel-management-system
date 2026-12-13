import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-tracking',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-tracking-container">
      <h2>Officer Tracking</h2>
      <p>Officer tracking functionality will be implemented here.</p>
    </div>
  `,
  styles: [`
  :host {
    display: block;
    min-height: 100vh;
    background: linear-gradient(135deg, #43cea2, #185a9d);
    background-size: 400% 400%;
    animation: gradientShift 12s ease infinite;
    padding: 40px 20px;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .officer-tracking-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 30px;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(12px);
    animation: fadeIn 0.5s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) {
    .officer-tracking-container {
      padding: 20px;
    }
  }
`]

})
export class TrackingComponent {} 