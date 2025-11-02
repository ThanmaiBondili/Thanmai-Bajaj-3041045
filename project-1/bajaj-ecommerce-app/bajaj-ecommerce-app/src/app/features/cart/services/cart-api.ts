import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartApi {
  private _baseUrl: string = 'http://localhost:9090/api';
  private _httpClient = inject(HttpClient);

  public getCartItems(): Observable<any> {
    return this._httpClient.get<any>(`${this._baseUrl}/cart`);
  }

 
  public addToCart(productId: string, quantity: number): Observable<any> {
    return this._httpClient.post<any>(`${this._baseUrl}/cart/add`, {
      productId,
      quantity,
    });
  }
}



// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class CartService {
//   private cartItems: any[] = [];
//   private cartSubject = new BehaviorSubject<any[]>([]);
//   cart$ = this.cartSubject.asObservable();

//   constructor() {}

//   addToCart(product: any) {
//     const existing = this.cartItems.find((item) => item._id === product._id);
//     if (existing) {
//       existing.quantity += 1;
//     } else {
//       this.cartItems.push({ ...product, quantity: 1 });
//     }
//     this.cartSubject.next(this.cartItems);
//   }

//   getCartItems() {
//     return this.cartItems;
//   }

//   removeFromCart(productId: string) {
//     this.cartItems = this.cartItems.filter((item) => item._id !== productId);
//     this.cartSubject.next(this.cartItems);
//   }

//   clearCart() {
//     this.cartItems = [];
//     this.cartSubject.next(this.cartItems);
//   }
// }
