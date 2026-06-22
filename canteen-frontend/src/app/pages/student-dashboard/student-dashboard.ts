
import { Component, inject,ChangeDetectorRef } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { CommonModule } from '@angular/common';
import { FoodService } from '../../services/food';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-student-dashboard',
  imports: [Navbar,CommonModule],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.css',
})
export class StudentDashboard {

  private foodService = inject(FoodService);
  private cdr = inject(ChangeDetectorRef);
  private cartService = inject(CartService);

  foods: any[] = [];

  ngOnInit(): void {

    this.getFoods();

  }

  getFoods() {

    this.foodService
      .getFoods()
      .subscribe({

        next: (res: any) => {
  
          this.foods = res.data;
            this.cdr.detectChanges();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }


  addToCart(food:any){

  this.cartService.addToCart(food);

   console.log(this.cartService.getCartItems());

  alert('Added To Cart');

  window.dispatchEvent(new Event('cartUpdated'));

  this.cdr.detectChanges();

}

}

