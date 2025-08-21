
import { Injectable } from '@angular/core';

export interface Product {
  id: number; 
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating ?: number;
  discount: number;

}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  getFlashSaleProducts(): Product[] {
    return [
      {
        id: 1,
        title: 'HAVIT HV-G92 Gamepad',
        price: 120,
        oldPrice: 160,
        image: 'assets/product1.jpg',
        rating: 88,
        discount: 40
      },
      {
        id: 2,
        title: 'AK-900 Wired Keyboard',
        price: 960,
        oldPrice: 1160,
        image: 'assets/product4.jpg',
        rating: 75,
        discount: 35
      },
      {
        id: 3,
        title: 'IPS LCD Gaming Monitor',
        price: 370,
        oldPrice: 400,
        image: 'assets/product3.jpg',
        rating: 99,
        discount: 30
      },
      {
        id: 4,
        title: 'S-Series Comfort Chair',
        price: 375,
        oldPrice: 400,
        image: 'assets/product1.jpg',
        rating: 99,
        discount: 25
      },
      {
        id: 5,
        title: 'Cassete',
        price: 375,
        oldPrice: 400,
        image: 'assets/cd.png',
        rating: 99,
        discount: 25
      },
      {
        id: 6,
        title: 'Bag',
        price: 375,
        oldPrice: 400,
        image: 'assets/bag.png',
        rating: 99,
        discount: 25
      },
      {
        id: 7,
        title: 'shirt',
        price: 375,
        oldPrice: 400,
        image: 'assets/shirt.png',
        rating: 99,
        discount: 25
      },
      {
        id: 8,
        title: 'wood',
        price: 375,
        oldPrice: 400,
        image: 'assets/wood.png',
        rating: 99,
        discount: 25
      }
    ];
    
  }
}

