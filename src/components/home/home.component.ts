// home.component.ts
import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { CarouselComponent } from '../carousel/carousel.component';
import { FlashSaleComponent } from '../flash-sale/flash-sale.component';
import { CategoriesComponent } from '../categories/categories.component';
import { MusicPromoComponent } from '../music-promo/music-promo.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    SidebarComponent,
    CarouselComponent,
    FlashSaleComponent,
    CategoriesComponent,
    MusicPromoComponent,
  ],
  template: `
    <div class="flex flex-col lg:flex-row w-full px-4 gap-4 mt-4">
      <div class="w-full lg:w-1/4">
        <app-sidebar></app-sidebar>
      </div>
      <div class="w-full lg:w-3/4">
        <app-carousel></app-carousel>
      </div>
    </div>
    <app-flash-sale></app-flash-sale>
    <app-categories></app-categories>
    <app-music-promo></app-music-promo>
  `
})
export class HomeComponent {}
