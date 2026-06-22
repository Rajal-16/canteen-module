import { Component, inject } from '@angular/core';
import { FormBuilder,FormGroup,Validators,ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FoodService } from '../../services/food';
import { Navbar } from '../../components/navbar/navbar';

@Component({
selector: 'app-add-food',
standalone: true,
imports: [ReactiveFormsModule,Navbar],
templateUrl: './add-food.html',
styleUrl: './add-food.css',
})


export class AddFood {

private fb = inject(FormBuilder);
private foodService = inject(FoodService);
private router = inject(Router);

foodForm: FormGroup = this.fb.group({

food_name: [
  '',
  [
    Validators.required,
    Validators.minLength(3)
  ]
],

description: [
  '',
  [
    Validators.required,
    Validators.minLength(10)
  ]
],

price: [
  '',
  [
    Validators.required,
    Validators.min(1)
  ]
],

  image_url: [
    '',
    Validators.required
  ]


});

addFood() {

if (this.foodForm.invalid) {

  this.foodForm.markAllAsTouched();

  return;
}

this.foodService
  .addFood(this.foodForm.value)
  .subscribe({

    next: () => {

      alert('Food Added Successfully');
      this.foodForm.reset();
      this.router.navigate(['/foods']);

    },

    error: (err) => {

      console.log(err);
      alert('Error Adding Food');

    }

  });


}

}
