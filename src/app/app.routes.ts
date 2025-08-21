import { Routes } from '@angular/router';
import { MainLayoutComponent } from './components/main-layout/main-layout.component';
import { PlainLayoutComponent } from './components/plain-layout/plain-layout.component';

export const routes: Routes = [

  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadChildren: () =>
          import('./components/home/home.route').then(m => {
    console.log('home route loaded');
            return m.homeRoutes;
          })
      }
    ]
  },


  {
    path: '',
    component: PlainLayoutComponent,
    children: [
      {
        path: 'about',
        loadChildren: () =>
          import('./components/about/about.route').then(m => {
         console.log('about.route loaded')
            return m.aboutRoutes;
          })
      },
      {
        path: 'contact',
        loadChildren: () =>
          import('./components/contact/contact.route').then(m => {
            console.log(' contact.route loaded');
            return m.contactRoutes;
          })
      },
      {
        path: 'signup',
        loadChildren: () =>
          import('./components/signup/signup.route').then(m => {
        console.log('signup.route loaded');
            return m.signupRoutes;
          })
      },
      {
        path: 'wishlist',
        loadChildren: () =>
          import('./components/wishlist/wishlist.route').then(m => {
            console.log('wishlist.route loaded');
            return m.wishlistRoutes;
          })
      },
      {
        path: 'login', 
        loadChildren: () => import('./components/login/login.route').then(m => m.loginRoutes)
      },
      {
        path: 'cart',
        loadChildren: () =>
          import('./components/cart/cart.route').then(m => {
            console.log(' cart.route loaded');
            return m.cartRoutes;
          })
      },
      {
        path: 'checkout',
        loadChildren: () =>
          import('./components/checkout/checkout.route').then(m => {
            console.log(' checkout.route loaded');
            return m.checkoutRoutes;
          })
      },
      {
        path: 'account',
        loadChildren: () =>
          import('./components/account-settings/account-settings.route').then(m => m.accountSettingsRoutes)
      },
      {
        path: 'category',
        loadChildren: () =>
          import('./components/category-page/categories-page.route').then(m => m.categoryPageRoutes)
      },
      {
        path: 'sidebar',
        loadChildren: () =>
          import('./components/sidebar/sidebar.route').then(m=>m.sidebaroutes)
      },
      {
        path: 'product/:id',
        loadChildren: () =>
          import('./components/product-detail/product-detail.route')
            .then(m => m.productDetailRoutes)
      },
    
      
    ]
  },

  {
    path: '**',
    redirectTo: 'home'
  }
];


  