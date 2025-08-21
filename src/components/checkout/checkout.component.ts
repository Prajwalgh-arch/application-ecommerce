import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { Product } from '../../services/product.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  name = '';
  address = '';
  city = '';
  zip = '';
  paymentMethod = 'cod';

  company = '';
  apartment = '';
  phone = '';
  email = '';
  saveInfo = false;
  coupon = '';

  cart: (Product & { quantity: number })[] = [];

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cart = [...this.cartService.getCartReference()];
  }

  getSubtotal(): number {
    return this.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  placeOrder(): void {
    if (!this.name || !this.address || !this.city || !this.zip) {
      alert('Please fill in all required fields.');
      return;
    }

  
    alert(' Order placed successfully!');

    this.cartService.clearCart();

  
    this.router.navigate(['/']);
  }
}
