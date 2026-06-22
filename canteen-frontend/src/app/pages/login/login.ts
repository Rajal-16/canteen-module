import { Component, inject } from '@angular/core';
import {FormBuilder,Validators,ReactiveFormsModule} from '@angular/forms';
import {Router,RouterLink} from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
selector: 'app-login',
standalone: true,
imports: [ReactiveFormsModule,RouterLink],
templateUrl: './login.html',
styleUrl: './login.css',
})

export class Login {

private authService = inject(AuthService);
private router = inject(Router);
private fb = inject(FormBuilder);

loginForm = this.fb.group({

email: [
  '',
  [
    Validators.required,
    Validators.email
  ]
],

password: [
  '',
  [
    Validators.required,
    Validators.minLength(6)
  ]
]


});

login() {

if (this.loginForm.invalid) {

  this.loginForm.markAllAsTouched();

  return;

}

const data = this.loginForm.value;

this.authService
  .login(data)
  .subscribe({

    next: (res: any) => {

       localStorage.clear();

      this.authService.saveToken(
        res.token
      );

      this.authService.saveRole(
        res.role
      );

      if (
        res.role === 'admin'
      ) {

        this.router.navigateByUrl(
          '/admin',
          {
            replaceUrl: true
          }
        );

      } else {

        this.router.navigateByUrl(
          '/student',
          {
            replaceUrl: true
          }
        );

      }

    },

    error: (err) => {

      alert(
        err.error.message
      );

    }

  });


}

}
