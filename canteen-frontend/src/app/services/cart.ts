import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

 
  addToCart(food: any) {

    let cart = this.getCartItems();

    const existing = cart.find(
      (item: any) => item.id === food.id
    );

    if (existing) {

      existing.quantity++;

    } else {

      cart.push({
        ...food,
        quantity: 1
      });


    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );
  }

  getCartItems() {

    return JSON.parse(
      localStorage.getItem('cart') || '[]'
    );

  }

  increaseQty(id: number) {

    let cart = this.getCartItems();

    const item = cart.find(
      (x: any) => x.id === id
    );

    if (item) {

      item.quantity++;

    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );
  }

  decreaseQty(id: number) {

    let cart = this.getCartItems();

    const item = cart.find(
      (x: any) => x.id === id
    );

    if (item && item.quantity > 1) {

      item.quantity--;

    }

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );
  }

  removeItem(id: number) {

    let cart = this.getCartItems();

    cart = cart.filter(
      (item: any) => item.id !== id
    );

    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    );

  }

  clearCart() {

    localStorage.removeItem('cart');

  }

}