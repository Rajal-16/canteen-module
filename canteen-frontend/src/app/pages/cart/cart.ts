import {Component,inject,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';
import { Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule,Navbar],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {

  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  cartItems: any[] = [];

  total = 0;

  ngOnInit() {
  

    this.loadCart();

  }

  loadCart() {

    this.cartItems = this.cartService.getCartItems();

    this.calculateTotal();

  }

  increase(id: number) {

    this.cartService.increaseQty(id);

    this.loadCart();

  }

  decrease(id: number) {

    this.cartService.decreaseQty(id);

    this.loadCart();

  }

  remove(id: number) {

    this.cartService.removeItem(id);

    window.dispatchEvent(new Event('cartUpdated'));

    this.loadCart();

  }

  calculateTotal() {

    this.total = this.cartItems.reduce(

      (sum, item) =>

        sum +
        (Number(item.price) *
          item.quantity),

      0

    );

  }

 placeOrder() {

  if(this.cartItems.length === 0){

    alert('Cart is empty');

    return;

  }

  this.orderService.placeOrder(this.cartItems)
    .subscribe({

      next: (res:any) => {

        alert('Order Placed Successfully');

       
       this.cartService.clearCart();
        this.cartItems = [];

        this.total = 0;

        this.router.navigate(['/student']);

      },

      error: (err) => {

        console.log(err);

        alert('Error placing order');

      }

    });

  }
}