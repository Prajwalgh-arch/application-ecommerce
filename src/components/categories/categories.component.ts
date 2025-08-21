import { Component, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.component.html',
})
export class CategoriesComponent {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;

  showAll = false;

  toastWishlistProductTitle: string | null = null;
  toastCartProductTitle: string | null = null;

  categories = [
    'Phones', 'Computers', 'SmartWatch', 'Camera', 'HeadPhones',
    'Gaming', 'Drones', 'Accessories', 'Tablets', 'Monitors',
  ];

  products: Product[] = [];
  extraProducts: Product[] = [];

  constructor(
    private productService: ProductService,
    private wishlistService: WishlistService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {
    const allProducts = this.productService.getFlashSaleProducts();
    this.products = allProducts.slice(0, 4);
    this.extraProducts = allProducts.slice(4, 8);
  }

  toggleViewAll(): void {
    this.showAll = !this.showAll;
  }

  scrollLeft(): void {
    this.scrollContainer?.nativeElement.scrollBy({ left: -200, behavior: 'smooth' });
  }

  scrollRight(): void {
    this.scrollContainer?.nativeElement.scrollBy({ left: 200, behavior: 'smooth' });
  }

  addToWishlist(product: Product): void {
    this.wishlistService.addToWishlist(product);
    this.toastWishlistProductTitle = product.title;

    this.cdr.detectChanges();
    setTimeout(() => {
      this.toastWishlistProductTitle = null;
      this.cdr.detectChanges();
    }, 2000);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastCartProductTitle = product.title;

    this.cdr.detectChanges();
    setTimeout(() => {
      this.toastCartProductTitle = null;
      this.cdr.detectChanges(); 
    }, 2000);
  }
}

















































