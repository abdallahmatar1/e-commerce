import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home - FreshCart',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'shop',
    title: 'Shop All Products',
    loadComponent: () => import('./features/shop/shop.component').then((m) => m.ShopComponent),
  },
  {
    path: 'categories',
    title: 'Browse Categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then((m) => m.CategoriesComponent),
  },
  {
    path: 'brands',
    title: 'Our Brands',
    loadComponent: () =>
      import('./features/brands/brands.component').then((m) => m.BrandsComponent),
  },
  {
    path: 'wishlist',
    title: 'Your Wishlist',
    loadComponent: () =>
      import('./features/whishlist/whishlist.component').then((m) => m.WhishlistComponent),
  },
  {
    path: 'cart',
    title: 'Shopping Cart',
    loadComponent: () => import('./features/cart/cart.component').then((m) => m.CartComponent),
  },
  {
    path: 'details/:id/:slug',
    title: 'product details',
    loadComponent: () =>
      import('./features/details/details.component').then((m) => m.DetailsComponent),
  },
  {
    path: 'checkout',
    title: 'Secure Checkout',
    loadComponent: () =>
      import('./features/checkaout/checkaout.component').then((m) => m.CheckaoutComponent),
  },
  {
    path: 'orders',
    title: 'Your Orders',
    loadComponent: () =>
      import('./features/orders/orders.component').then((m) => m.OrdersComponent),
  },
  {
    path: 'login',
    title: 'Login - FreshCart',
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    title: 'Create an Account',
    loadComponent: () =>
      import('./features/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'forget',
    title: 'Reset Password',
    loadComponent: () =>
      import('./features/forget/forget.component').then((m) => m.ForgetComponent),
  },
  {
    path: '**',
    title: '404 - Page Not Found',
    loadComponent: () =>
      import('./features/notfound/notfound.component').then((m) => m.NotfoundComponent),
  },
];
