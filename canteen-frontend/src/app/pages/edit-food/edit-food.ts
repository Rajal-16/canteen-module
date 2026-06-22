import { Component,inject,OnInit,ChangeDetectorRef } from '@angular/core';
import { FormBuilder,FormGroup,Validators,ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FoodService } from '../../services/food';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-edit-food',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,Navbar],
  templateUrl: './edit-food.html',
  styleUrl: './edit-food.css',
})
export class EditFood implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private foodService = inject(FoodService);
  private cdr = inject(ChangeDetectorRef);
  private fb = inject(FormBuilder);

  id!: number;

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
    ]

  });

  ngOnInit(): void {

    this.id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loadFood();

  }

  loadFood() {


    this.foodService
      .getFoodById(this.id)
      .subscribe({

        next: (res: any) => {

          this.foodForm.patchValue({
            food_name: res.data.food_name,
            description: res.data.description,
            price: res.data.price
          });

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

          alert('Food not found');

        }

      });


  }

  updateFood() {


    if (this.foodForm.invalid) {

      this.foodForm.markAllAsTouched();

      return;

    }

    this.foodService.updateFood( this.id, this.foodForm.value)
      .subscribe({

        next: () => {

          alert(
            'Food Updated Successfully'
          );

          this.foodForm.reset();

          this.router.navigate(
            ['/foods']
          );

        },

        error: (err) => {

          console.log(err);

          alert(
            'Error Updating Food'
          );

        }

      });


  }

}
