import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service'; 
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';

import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-flash-sale',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './flash-sale.component.html',
  styleUrls: ['./flash-sale.component.css'],
})
export class FlashSaleComponent implements OnInit, OnDestroy {
  toastCartProductTitle: string | null = null;
  toastWishlistProductTitle: string | null = null;
  
  products: Product[] = [];

  days: number = 0;
  hours: number = 0;
  minutes: number = 0;
  seconds: number = 0;
  private countdownInterval: any;
  
  constructor(
    private productService: ProductService,
    private wishlistService: WishlistService,
    private cartService: CartService ,
  
  ) {}

  ngOnInit(): void {
    this.startCountdown();
    this.products = this.productService.getFlashSaleProducts();
  }

  ngOnDestroy(): void {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  addToWishlist(product: Product): void {
    this.wishlistService.addToWishlist(product);
    this.toastWishlistProductTitle = product.title;
  
    setTimeout(() => {
      this.toastWishlistProductTitle = null;
    }, 3000);
  }
  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastCartProductTitle = product.title;
  
    setTimeout(() => {
      this.toastCartProductTitle = null;
    }, 3000);
  }
  
  openReviewSections = new Set<number>();

toggleReviewSection(productId: number): void {
  if (this.openReviewSections.has(productId)) {
    this.openReviewSections.delete(productId);
  } else {
    this.openReviewSections.add(productId);
  }
}

isReviewSectionOpen(productId: number): boolean {
  return this.openReviewSections.has(productId);
}


  private startCountdown(): void {
    const endDate = new Date();
    endDate.setHours(endDate.getHours() + 3);

    this.countdownInterval = setInterval(() => {
      const now = new Date().getTime();
      const distance = endDate.getTime() - now;

      if (distance < 0) {
        clearInterval(this.countdownInterval);
        this.days = this.hours = this.minutes = this.seconds = 0;
        return;
      }

      this.days = Math.floor(distance / (1000 * 60 * 60 * 24));
      this.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      this.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      this.seconds = Math.floor((distance % (1000 * 60)) / 1000);
    }, 1000);
  }
}







