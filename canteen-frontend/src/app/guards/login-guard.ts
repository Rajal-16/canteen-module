import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const loginGuard: CanActivateFn = () => {

  const router = inject(Router);

  const token = localStorage.getItem('token');

  if (token) {

    const role = localStorage.getItem('role');

    if (role === 'admin') {

      return router.createUrlTree(['/admin']);

    }

    return router.createUrlTree(['/student']);

  }

  return true;

};