import { Component, inject } from '@angular/core';
import { ProductsApi } from '../../services/products-api';
import { ProductListResponse } from '../../models/product-list-response';
import { Subscription } from 'rxjs';
import { NgxPaginationModule } from 'ngx-pagination';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'bajaj-products-list',
  imports: [NgxPaginationModule, RouterLink, CommonModule],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  private _productApi = inject(ProductsApi);
  protected readonly title: string = 'Shoppping! Shopping! Shopping!';
  protected product: ProductListResponse;
  private _subscription = new Subscription();
  protected selectedProductId: string;

  private _route = inject(ActivatedRoute);
  cartService: any;

  ngOnInit(): void {
    // this._subscription = this._productApi.getProducts().subscribe({
    //   next: (data) => {
    //     this.product = data;
    //   },
    //   error: (err) => {
    //     console.log(err);
    //   },
    // });
    this._subscription = this._route.queryParams.subscribe((params) => {
      const category = params['category'];
      if (category) {
        console.log('Category selected:', category);
        this.loadProductsByCategory(category);
      } else {
        this.loadAllProducts();
      }
    });
  }

  private loadAllProducts(): void {
    this._productApi.getProducts(this.pageNumber).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (err) => console.error(err),
    });
  }

  private loadProductsByCategory(category: string): void {
    this._productApi.getProductsByCategory(category).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (err) => console.error(err),
    });
  }

  ngOnDestroy() {
    if (this._subscription) {
      this._subscription.unsubscribe();
    }
  }
  protected onProductSelection(id: string): void {
    this.selectedProductId = id;
  }

  protected pageNumber: number = 1;

  // protected pageSize: number = 10;

  protected filteredProducts: ProductListResponse;

  protected onPageChange(page: number): void {
    this.pageNumber = page;
    this.loadAllProducts();
  }

   addToCart(product: any) {
   this.cartService.addToCart(product);
   }
  protected searchChars: string = '';

  protected isSearching: boolean = false; // Track if a search is active
  protected previousPageNumber: number = 1; // Store page before search

  // protected searchEvents(): void {
  //   const searchText = this.searchChars?.trim().toLowerCase();

  //   if (searchText) {
  //     if (!this.isSearching) {
  //       this.previousPageNumber = this.pageNumber;
  //       this.isSearching = true;
  //     }

  //     this.pageNumber = 1;

  //     this.filteredProducts = this.product.filter((product) =>
  //       product.data.name.toLowerCase().includes(searchText)
  //     );
  //   } else {
  //     this.filteredProducts = this.product;
  //     this.pageNumber = this.previousPageNumber;
  //     this.isSearching = false;
  //   }
  // }
}






// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { Cart } from '../../../../shared/services/cart';

// @Component({
//   selector: 'app-products-list',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './products-list.html',
//   styleUrls: ['./products-list.css'],
// })
// export class ProductsListComponent implements OnInit {
//   products: any[] = [];
//   cartService: any;

//   constructor(private cart: Cart) {}

//   ngOnInit(): void {
//     // Example static data – replace with your API call if needed
//     this.products = [
//       { id: 1, title: 'Wireless Headphones', price: 1999, image: 'assets/images/headphones.jpg' },
//       { id: 2, title: 'Smart Watch', price: 2999, image: 'assets/images/watch.jpg' },
//       { id: 3, title: 'Bluetooth Speaker', price: 1499, image: 'assets/images/speaker.jpg' },
//       { id: 4, title: 'Smartphone', price: 10999, image: 'assets/images/phone.jpg' },
//     ];
//   }

//  addToCart(product: any) {
//   this.cartService.addToCart(product);
// }

// }
