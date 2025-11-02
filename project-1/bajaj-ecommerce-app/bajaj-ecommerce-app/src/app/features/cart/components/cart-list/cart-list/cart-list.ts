import { Component, inject } from '@angular/core';
import { CartApi } from '../../../services/cart-api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'bajaj-cart-list',
  imports: [CommonModule],
  templateUrl: './cart-list.html',
  styleUrl: './cart-list.css',
})
export class CartList {
  private _cartApi = inject(CartApi);
  protected cartItems: any[] = [];

  ngOnInit(): void {
    this.loadCartItems();
  }

  private loadCartItems(): void {
    this._cartApi.getCartItems().subscribe({
      next: (res) => {
        this.cartItems = res.data || [];
      },
      error: (err) => console.error(err),
    });
  }
}


// import { CommonModule } from '@angular/common';
// import { Component, inject } from '@angular/core';
// import { Router } from '@angular/router';
// import { Cart } from '../../../../../shared/services/cart';
// //import { SecurityApi } from '../../../../services/security-api';

// @Component({
//   selector: 'app-cart-list',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './cart-list.html',
//   styleUrl: './cart-list.css',
// })
// export class CartList {
// removeItem(arg0: any) {
// throw new Error('Method not implemented.');
// }
//   cartItems: any[] = [];
//   totalPrice: number = 0;

//   private cart = inject(Cart);
//   private router = inject(Router);
//   securityApi: any;
// total: any;
//   //private securityApi = inject(SecurityApi);

//   ngOnInit() {
//     this.cartItems = this.cart.getCartItems();
//     this.updateTotal();
//   }

//   updateTotal() {
//     this.totalPrice = this.cart.getTotalPrice();
//   }

//   removeFromCart(id: number) {
//     this.cart.removeFromCart(id);
//     this.cartItems = this.cart.getCartItems();
//     this.updateTotal();
//   }

//   increaseQty(item: any) {
//     item.quantity++;
//     this.updateTotal();
//   }

//   decreaseQty(item: any) {
//     if (item.quantity > 1) {
//       item.quantity--;
//       this.updateTotal();
//     }
//   }

//   proceedToCheckout() {
//     const token = this.securityApi.getToken();
//     if (!token) {
//       this.router.navigate(['/login'], {
//         queryParams: { returnUrl: '/cart' },
//       });
//     } else {
//       this.router.navigate(['/payment']);
//     }
//   }
// }
