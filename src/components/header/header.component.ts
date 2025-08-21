import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterModule, RouterLink, RouterLinkActive } from '@angular/router';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/AuthService'; 

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLinkActive, RouterModule, RouterLink],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit {
  wishlistCount = 0;
  cartCount = 0;
  isMobileMenuOpen = false;
  showUserMenu = false;
  isLoggedIn = false;
  username: string | null = 'Anonymous'; 

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService,
    private router: Router,
    private authService: AuthService 
  ) {}

  ngOnInit(): void {
  
    this.authService.isLoggedIn$.subscribe((status) => {
      this.isLoggedIn = status;
    });

    this.authService.username$.subscribe((name) => {
      this.username = name || 'Anonymous';
    });

    this.wishlistService.wishlistCount$.subscribe((count) => {
      this.wishlistCount = count;
    });


    this.cartService.cartCount$.subscribe((count) => {
      this.cartCount = count;
    });
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  goToWishlist(): void {
    this.router.navigate(['/wishlist']);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }

  toggleUserMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.showUserMenu = !this.showUserMenu;
  }

  logout(): void {
    this.authService.logout(); 
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu-wrapper')) {
      this.showUserMenu = false;
    }
  }
}
