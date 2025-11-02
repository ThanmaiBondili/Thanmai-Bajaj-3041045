// import { Component, inject, Input } from '@angular/core';
// import { Subscription } from 'rxjs';

// import { ProductDetailsResponse } from '../../models/product-details-response';

// import { ProductsApi } from '../../services/products-api';

// @Component({
//   selector: 'bajaj-product-details',
//   imports: [],
//   templateUrl: './product-details.html',
//   styleUrl: './product-details.css',
// })
// export class ProductDetails {
//   private _productsApi = inject(ProductsApi);
//   private _subscription = new Subscription();
//   protected product: ProductDetailsResponse;
//   @Input() public productId: string;
//   ngOnChanges() {
//     this._subscription = this._productsApi.getProductDetails(this.productId).subscribe({
//       next: (response) => {
//         this.product = response;
//         console.log(this.product);
//       },
//     });
//   }
//   ngOnDestroy() {
//     if (this._subscription) {
//       this._subscription.unsubscribe();
//     }
//   }
// }





// import { Component, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute } from '@angular/router';
// import { CartService } from '../../../cart/services/cart-api';

// @Component({
//   selector: '-product-details',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './product-details.html',
//   styleUrls: ['./product-details.css']
// })
// export class ProductDetailsComponent {
// onColorSelect(_t38: any) {
// throw new Error('Method not implemented.');
// }
// selectedColor: any;
// onThumbnailClick(_t11: any) {
// throw new Error('Method not implemented.');
// }
//   private route = inject(ActivatedRoute);
//   private _cartApi = inject(CartService);

//   product: any = null;
//   isAddingToCart = false;
// selectedImage: any;

//   ngOnInit() {
//     const productData = history.state;
//     if (productData && productData.data) {
//       this.product = productData;
//     } else {
//       console.error('No product data found');
//     }
//   }

//   addToCart(): void {
//     if (!this.product) return;

//     this.isAddingToCart = true;
//     try {
//       this._cartApi.addToCart(this.product.data);
//       alert('✅ Product added to cart successfully!');
//     } catch (err) {
//       console.error(err);
//       alert('❌ Failed to add product to cart.');
//     } finally {
//       this.isAddingToCart = false;
//     }
//   }
// }






import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsApi } from '../../services/products-api';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { ProductDetailsResponse } from '../../models/product-details-response';
import { ProductListResponse } from '../../models/product-list-response';
import { CartApi } from '../../../cart/services/cart-api';
//import { CartService } from '../../../cart/services/cart-api';


@Component({
  selector: 'bajaj-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit, OnDestroy {
  private _productsApi = inject(ProductsApi);
  private _subscription = new Subscription();

  private _activatedRoute = inject(ActivatedRoute);

  protected product: ProductDetailsResponse;
  // @Input() public productId: string;
  // ngOnChanges() {
  //   this._subscription = this._productsApi.getProductDetails(this.productId).subscribe({
  //     next: (response) => {
  //       this.product = response;
  //       console.log(this.product);
  //     },
  //   });
  // }

  ngOnInit(): void {
    let productId = this._activatedRoute.snapshot.params['id'];

    this._activatedRoute.data.subscribe({
      next: (data) => {
        console.log(data);
      },
    });
    this._subscription = this._productsApi.getProductDetails(productId).subscribe({
      next: (data) => {
        console.log(data);
        this.product = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  ngOnDestroy() {
    this._subscription.unsubscribe();
  }

  selectedImage: string | null = null;
  selectedColor: string | null = null;

  onThumbnailClick(img: string) {
    this.selectedImage = img;
  }

  onColorSelect(color: string) {
    this.selectedColor = color;
  }

  private _cartApi = inject(CartApi);
  protected isAddingToCart: boolean = false;
  protected addToCart(): void {
    if (!this.product) return;

    this.isAddingToCart = true;

    // console.log('POSTing to:', `${this._cartApi['_baseUrl']}/items`);

    this._cartApi.addToCart(this.product.data._id,1).subscribe({
      next: (res) => {
        console.log('Cart updated:', res);
        alert('✅ Product added to cart successfully!');
        this.isAddingToCart = false;
      },
      error: (err) => {
        console.error(err);
        alert('❌ Failed to add product to cart.');
        this.isAddingToCart = false;
      },
    });
  }
}
