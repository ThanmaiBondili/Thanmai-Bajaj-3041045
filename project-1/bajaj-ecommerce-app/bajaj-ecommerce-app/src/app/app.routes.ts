import { Routes } from '@angular/router';
import { ProductsList } from './features/products/components/products-list/products-list';
import { CategoriesList } from './features/categories/components/categories-list/categories-list';
// import { ProductsListComponent} from './features/products/components/products-list/products-list';
import { Login } from './features/security/components/login/login';
import { Register } from './features/security/components/register/register';
import { CartList } from './features/cart/components/cart-list/cart-list/cart-list';
import { PaymentPage } from './features/payment/components/payment-page/payment-page';



export const routes: Routes = [
  { path: 'products', component: ProductsList, title: 'Products' },
  {
    
  path: 'products/:id',
  loadComponent: () =>
    import('./features/products/components/product-details/product-details').then(
      (m) => m.ProductDetails
    ),
  title: 'Product Details',
},


  {
    path: 'categories',
    component: CategoriesList,
    title: 'Categories',
  },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'cart', component: CartList },



{ path: 'payment', component: PaymentPage },

];
