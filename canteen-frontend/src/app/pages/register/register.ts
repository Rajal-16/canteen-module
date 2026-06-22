import { Component, inject } from '@angular/core';
import { FormBuilder,Validators,ReactiveFormsModule } from '@angular/forms';
import {Router,RouterLink} from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
selector: 'app-register',
standalone: true,
imports: [ReactiveFormsModule,RouterLink],
templateUrl: './register.html',
styleUrl: './register.css'
})
export class Register {

private authService = inject(AuthService);
private router = inject(Router);
private fb = inject(FormBuilder);

registerForm = this.fb.group({

full_name: [
  '',
  [
    Validators.required,
    Validators.minLength(3)
  ]
],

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
],

role: [
  'student',
  Validators.required
]


});

register() {

if (this.registerForm.invalid) {

  this.registerForm.markAllAsTouched();

  return;

}

this.authService
  .register(this.registerForm.value)
  .subscribe({

    next: () => {

      alert(
        'Registration Successful. Please Login.'
      );

      this.router.navigate(
        ['/login']
      );

    },

    error: (err) => {

      console.log(err);

      alert(
        err.error?.message ||
        'Registration Failed'
      );

    }

  });


}

}
