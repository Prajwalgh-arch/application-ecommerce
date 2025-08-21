import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';
import { ValueChangeEvent } from '@angular/forms';

const STORAGE_KEY = 'wishlist';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private wishlist: Product[] = [];
  private wishlistCountSubject = new BehaviorSubject<number>(0);
  wishlistCount$ = this.wishlistCountSubject.asObservable();

  constructor() {
    this.loadWishlist();
  }

  private loadWishlist(): void {
    const data = localStorage.getItem(STORAGE_KEY);
    this.wishlist = data ? JSON.parse(data) : [];
    this.updateCount();
  }

  private saveWishlist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.wishlist));
    this.updateCount();
  }

  private updateCount(): void {
    this.wishlistCountSubject.next(this.wishlist.length);
  }

  getWishlist(): Product[] {
    return [...this.wishlist]; 
  }

  getWishlistCount(): number {
    return this.wishlist.length;
  }

  addToWishlist(product: Product): void {
    const exists = this.wishlist.find(p => p.title === product.title);

    if (!exists) {
      this.wishlist.push(product);
      this.saveWishlist(); 
    } else {
    
      this.updateCount();
    }
  }

  removeFromWishlist(title: string): void {
    this.wishlist = this.wishlist.filter(p => p.title !== title);
    this.saveWishlist();
  }

  clearWishlist(): void {
    this.wishlist = [];
    localStorage.removeItem(STORAGE_KEY);
    this.updateCount();
  }

}




