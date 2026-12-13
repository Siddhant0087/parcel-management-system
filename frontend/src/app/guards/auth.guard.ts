import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const AuthGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is authenticated as either customer or officer
  if (authService.isCustomerAuthenticated() || authService.isOfficerAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
}; 