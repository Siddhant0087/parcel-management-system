import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const OfficerGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isOfficerAuthenticated()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
}; 