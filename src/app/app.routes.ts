import { Routes } from '@angular/router';
import { Dashboard } from './components/core/dashboard/dashboard';
import { ProductList } from './components/products/product-list/product-list';
import { PageNotFound } from './components/utilities/page-not-found/page-not-found';
import { CartList } from './components/cart/cart-list/cart-list';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'productList', component: ProductList },
  { path: 'cartList', component: CartList },
  { path: '**', component: PageNotFound },
];
