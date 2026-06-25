import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FoodService } from '../../services/food';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-edit-food',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Navbar],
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

  selectedFile: File | null = null;

  previewUrl: string | null = null;

  oldImageUrl: string = '';

  onFileSelected(event: Event): void {

  const input = event.target as HTMLInputElement;

  if (input.files?.length) {

    this.selectedFile = input.files[0];

    const reader = new FileReader();

    reader.onload = () => {
      this.previewUrl = reader.result as string;
    };

    reader.readAsDataURL(this.selectedFile);
  }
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

          this.oldImageUrl = res.data.image_url;

          this.previewUrl =
            'http://localhost:5000/uploads/' +
            res.data.image_url;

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

   const formData = new FormData();

formData.append(
  'food_name',
  this.foodForm.value.food_name
);

formData.append(
  'description',
  this.foodForm.value.description
);

formData.append(
  'price',
  this.foodForm.value.price
);

formData.append(
  'old_image',
  this.oldImageUrl
);

if (this.selectedFile) {

  formData.append(
    'image',
    this.selectedFile
  );

}

this.foodService.updateFood(this.id,formData).subscribe({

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
