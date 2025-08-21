import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CardService, Product } from '../../services/card.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-category-page',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './category-page.component.html',
})
export class CategoryPageComponent implements OnInit {
  categorySlug: string = '';
  products: Product[] = []; 
  isCategoryValid = true;
  
  constructor(private route: ActivatedRoute, private cardService: CardService) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.categorySlug = params.get('slug') ?? '';
      this.products = this.cardService.getProductsByCategory(this.categorySlug);
      this.isCategoryValid = this.products.length > 0;
    });
  }

  addToCart(product: Product) {
    this.cardService.addToCart(product);
  }
  
  addToWishlist(product: Product) {
    this.cardService.addToWishlist(product);
  }
  

}
   






