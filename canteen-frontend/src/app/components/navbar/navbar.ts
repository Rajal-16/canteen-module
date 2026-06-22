import { Component , ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink,RouterLinkActive  } from '@angular/router';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,RouterLinkActive ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private router: Router, private cdr : ChangeDetectorRef) {}

  role = localStorage.getItem('role');



ngOnInit() {
  this.getCartCount();

   window.addEventListener('cartUpdated', () => {
    this.getCartCount();
  });
}

cartCount = 0;

getCartCount() {

  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  this.cartCount = cart.length;

  this.cdr.detectChanges();

}
  logout() {

   const confirmDelete =
    confirm('Are you sure you want to logout ?');

  if (!confirmDelete) {
    return;
  }

    localStorage.clear();

    this.router.navigate(['/login']);

  }

}
