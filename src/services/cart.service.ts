import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: (Product & { quantity: number })[] = [];
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor() {
    const data = localStorage.getItem('cart');
    this.cart = data ? JSON.parse(data) : [];
    this.updateCartCount();
  }

  private updateCartCount(): void {
    const totalItems = this.cart.reduce((acc, item) => acc + item.quantity, 0);
    this.cartCountSubject.next(totalItems);
  }

  private saveCart(): void {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.updateCartCount();
  }

  getCartReference(): (Product & { quantity: number })[] {
    return [...this.cart];
  }

  addToCart(product: Product): void {
    const existing = this.cart.find((p) => p.title === product.title);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    this.saveCart();
  }

  removeFromCart(title: string): void {
    this.cart = this.cart.filter((p) => p.title !== title);
    this.saveCart();
  }

  saveUpdatedCart(cart: (Product & { quantity: number })[]): void {
    this.cart = cart.filter(item => item.quantity > 0);
    this.saveCart();
  }

  clearCart(): void {
    this.cart = [];
    localStorage.removeItem('cart');
    this.updateCartCount();
  }
}























