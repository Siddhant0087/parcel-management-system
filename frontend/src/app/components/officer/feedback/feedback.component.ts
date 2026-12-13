import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-officer-feedback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="officer-feedback-container">
      <h2>Officer Feedback</h2>
      <p>Officer feedback functionality will be implemented here.</p>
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

  .officer-feedback-container {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    padding: 30px;
    max-width: 800px;
    margin: 0 auto;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    animation: fadeIn 0.6s ease-in-out;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    .officer-feedback-container {
      padding: 20px;
    }
  }
`]

})
export class FeedbackComponent {} 