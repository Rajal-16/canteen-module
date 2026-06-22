import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const studentGuard: CanActivateFn = () => {

  const router = inject(Router);

  const role = localStorage.getItem('role');

  if (role === 'student') {
    return true;
  }

  return router.createUrlTree(['/admin']);
};