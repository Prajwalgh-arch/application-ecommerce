import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  categories = [
    { name: 'Woman’s Fashion', slug: 'womens-fashion', hasIcon: true },
    { name: 'Men’s Fashion', slug: 'mens-fashion', hasIcon: true },
    { name: 'Electronics', slug: 'electronics', hasIcon: false },
    { name: 'Home & Lifestyle', slug: 'home-lifestyle', hasIcon: false },
    { name: 'Medicine', slug: 'medicine', hasIcon: false },
    { name: 'Sports & Outdoor', slug: 'sports-outdoor', hasIcon: false },
    { name: 'Baby’s & Toys', slug: 'baby-toys', hasIcon: false },
    { name: 'Groceries & Pets', slug: 'groceries-pets', hasIcon: false },
    { name: 'Health & Beauty', slug: 'health-beauty', hasIcon: false },

  ];
}