import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  rating?: number;
  imageUrl: string;
}


@Injectable({ providedIn: 'root' })
export class CardService {
  private products: Product[] = [
    { id: 1, name: 'Red Dress', category: 'womens-fashion', price: 49.99, oldPrice: 69.99, discount: 29, rating: 4, imageUrl: 'assets/bag.png' },
    { id: 2, name: 'Heels', category: 'womens-fashion', price: 89.99, oldPrice: 120, discount: 25, rating: 5, imageUrl: 'assets/wood.png' },
    { id: 3, name: 'Handbag', category: 'womens-fashion', price: 129.99, oldPrice: 149.99, discount: 13, rating: 4, imageUrl: 'assets/shirt.png' },
    { id: 4, name: 'Top', category: 'womens-fashion', price: 39.99, oldPrice: 55, discount: 27, rating: 3, imageUrl: 'assets/bag.png' },
  
    { id: 5, name: 'Blue Jeans', category: 'mens-fashion', price: 59.99, oldPrice: 75, discount: 20, rating: 4, imageUrl: 'assets/bag.png' },
    { id: 6, name: 'T-shirt', category: 'mens-fashion', price: 25, oldPrice: 30, discount: 17, rating: 3, imageUrl: 'assets/wood.png' },
    { id: 7, name: 'Jacket', category: 'mens-fashion', price: 99, oldPrice: 120, discount: 18, rating: 5, imageUrl: 'assets/shirt.png' },
    { id: 8, name: 'Sneakers', category: 'mens-fashion', price: 79.99, oldPrice: 99.99, discount: 20, rating: 4, imageUrl: 'assets/bag.png' },
  
    { id: 9, name: 'Smartphone', category: 'electronics', price: 299.99, oldPrice: 350, discount: 14, rating: 4, imageUrl: 'assets/bag.png' },
    { id: 10, name: 'Laptop', category: 'electronics', price: 899, oldPrice: 1000, discount: 10, rating: 5, imageUrl: 'assets/wood.png' },
    { id: 11, name: 'Smartwatch', category: 'electronics', price: 199, oldPrice: 250, discount: 20, rating: 4, imageUrl: 'assets/shirt.png' },
    { id: 12, name: 'Headphones', category: 'electronics', price: 129.99, oldPrice: 150, discount: 13, rating: 3, imageUrl: 'assets/bag.png' },
  
    { id: 13, name: 'Lipstick', category: 'health-beauty', price: 19.99, oldPrice: 25, discount: 20, rating: 4, imageUrl: 'assets/bag.png' },
    { id: 14, name: 'Moisturizer', category: 'health-beauty', price: 25, oldPrice: 35, discount: 29, rating: 5, imageUrl: 'assets/wood.png' },
    { id: 15, name: 'Perfume', category: 'health-beauty', price: 49.99, oldPrice: 60, discount: 17, rating: 4, imageUrl: 'assets/shirt.png' },
    { id: 16, name: 'Shampoo', category: 'health-beauty', price: 15, oldPrice: 20, discount: 25, rating: 3, imageUrl: 'assets/bag.png' }
  ];
  
  private cart: Product[] = [];
  private wishlist: Product[] = [];

  getProductsByCategory(categorySlug: string): Product[] {
    return this.products.filter(product => product.category === categorySlug);
  }

  addToCart(product: Product) {
    this.cart.push(product);
    console.log(`${product.name} added to cart`, this.cart);
  }

  addToWishlist(product: Product) {
    if (!this.wishlist.some(p => p.name === product.name)) {
      this.wishlist.push(product);
      console.log(`${product.name} added to wishlist`, this.wishlist);
    }
  }

  getCart(): Product[] {
    return this.cart;
  }

  getWishlist(): Product[] {
    return this.wishlist;
  }
}





