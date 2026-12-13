import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const CustomerGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isCustomerAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
}; 