import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/AuthService';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  discount: number;
  reviewCount: number;
  images: string[];
  image: string;
  rating?: number; 
 }



 interface Review {
  productId: number;
  author: string;
  rating: number | null;
  comment: string;
  date: Date;
}
@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class ProductDetailComponent implements OnInit {
  Math = Math;
  Number = Number;

  products: Product[] = [
    {
      id: 1,
      title: 'Advance Keyboard',
      description: 'This is a detailed description of product 1.',
      price: 99.99,
      oldPrice: 129.99,
      reviewCount: 0,
      discount: 15,
      images: ['assets/product1.jpg', 'assets/product4.jpg', 'assets/product3.jpg'],
      image: 'assets/product1.jpg',
    },
    {
      id: 2,
      title: 'ONida Smart TV',
      description: 'This is a detailed description of product 2.',
      price: 149.99,
      oldPrice: 179.99,
      reviewCount: 0,
      discount: 15,
      images: ['assets/product3.jpg', 'assets/product1.jpg'],
      image: 'assets/product4.jpg',
    },
    {
      id: 3,
      title: 'Zebronics Gamepad',
      description: 'This is a detailed description of product 3.',
      price: 199.99,
      oldPrice: 229.99,
      reviewCount: 0,
      discount: 15,
      images: ['assets/product3.jpg', 'assets/product1.jpg'],
      image: 'assets/product3.jpg',
    },
    {
      id: 4,
      title: 'Zebronics Keyboard 3',
      description: 'This is a detailed description of product 4.',
      price: 79.99,
      oldPrice: 99.99,
      reviewCount: 0,
      discount: 15,
      images: ['assets/product1.jpg'],
      image: 'assets/product1.jpg',
    }
  ];

  product!: Product;
  selectedImage!: string;

  reviews: Review[] = [
    { productId: 1, author: 'JohnWick', rating: 5, comment: 'Loved it!', date: new Date('2023-08-01') },
    { productId: 1, author: 'TomCruise', rating: 4, comment: 'Pretty good.', date: new Date('2023-07-21') },
  ];

  currentPage = 1;
  reviewsPerPage = 5;
  totalPages = 1;
  pagedReviews: Review[] = [];

  reviewForm!: FormGroup;
  toastCartProductTitle: string | null = null;
  currentUserName: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService,
    private fb: FormBuilder,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params=> {
      const idParam = params.get('id');
      const productId = idParam ? +idParam : null;
      if (productId !== null) {
        this.loadProduct(productId);
      }
    });

    this.reviewForm = this.fb.group({
      rating: [null, Validators.required],
      comment: ['', Validators.required],
    });

    this.currentUserName = this.authService.getUserName();
  }

  loadProduct(id: number) {
    const found = this.products.find(p => p.id === id);
    if (found) {
      this.product = found;
      this.selectedImage = found.image;

    
      this.updateAverageRating();

      this.currentPage = 1;
      this.totalPages = Math.ceil(this.getProductReviews().length / this.reviewsPerPage);
      this.updatePagedReviews();
    } else {
      console.error('Product not found with id:', id);
    }
  }

  getProductReviews(): Review[] {
    return this.reviews.filter(r => r.productId === this.product.id);
  }

  getRatingPercentage(star: number): number {
    const productReviews = this.getProductReviews();
    const count = productReviews.filter(r => Math.floor(r.rating ?? 0) === star).length;
    return (count / productReviews.length) * 100 || 0;
  }

  getRatingCount(star: number): number {
    return this.getProductReviews().filter(r => Math.floor(r.rating ?? 0) === star).length;
  }

  updatePagedReviews() {
    const start = (this.currentPage - 1) * this.reviewsPerPage;
    const end = start + this.reviewsPerPage;
    this.pagedReviews = this.getProductReviews().slice(start, end);
  }

  selectImage(img: string) {
    this.selectedImage = img;
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagedReviews();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagedReviews();
    }
  }

  getSafeRating(rating?: number | null): number {
    const value = rating ?? this.product?.rating ?? 1;
    return typeof value === 'number' && !isNaN(value) ? value : 1;
  }

  getStarClass(star: number, rating: number | null | undefined): string {
    const safeRating = this.getSafeRating(rating);
    if (star <= Math.floor(safeRating)) {
      return 'fa-solid fa-star';
    }
    return 'fa-regular fa-star';
  }

  updateAverageRating() {
    const productReviews = this.getProductReviews();
    const totalReviews = productReviews.length;

    if (totalReviews === 0) {
      this.product.rating = 0;
      this.product.reviewCount = 0;
      return;
    }

    const totalStars = productReviews.reduce((sum, r) => sum + (r.rating ?? 0), 0);
    const avg = totalStars / totalReviews;
    this.product.rating = parseFloat(avg.toFixed(1)); 
    this.product.reviewCount = totalReviews;
  }

  submitReview() {
    if (this.reviewForm.valid) {
      const { rating, comment } = this.reviewForm.value;
      const currentUserName = this.authService.getUserName();

      this.reviews.unshift({
        productId: this.product.id,
        author: currentUserName || 'Anonymous',
        rating: Math.round(rating),
        comment,
        date: new Date(),
      });

      this.updateAverageRating();
      this.totalPages = Math.ceil(this.getProductReviews().length / this.reviewsPerPage);
      this.currentPage = 1;
      this.updatePagedReviews();

      this.reviewForm.reset();
    }
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastCartProductTitle = product.title;
    setTimeout(() => {
      this.toastCartProductTitle = null;
    }, 3000);
  }
}









































