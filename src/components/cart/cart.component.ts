import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule,] ,
  templateUrl: './cart.component.html',

})
export class CartComponent implements OnInit {
  cart: (Product & { quantity: number })[] = [];

  constructor(
    private cartService: CartService,
    private router: Router 
  ) {}

  ngOnInit(): void {
    this.cart = [...this.cartService.getCartReference()];
  }

  
  proceedToCheckout(): void {
    this.router.navigate(['/checkout']);
  }
  getSubtotal(): number {
    return this.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  updateCart(): void {
    this.cartService.saveUpdatedCart(this.cart);
    this.cart = [...this.cartService.getCartReference()];
  }

  remove(title: string): void {
    this.cartService.removeFromCart(title);
    this.cart = [...this.cartService.getCartReference()];
  } 
}
 