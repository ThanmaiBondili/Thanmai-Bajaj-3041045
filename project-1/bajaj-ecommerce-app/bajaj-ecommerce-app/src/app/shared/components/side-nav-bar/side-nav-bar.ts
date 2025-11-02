import { Component, inject } from '@angular/core';
import { Slider } from '../slider/slider';
import { NavigationStart, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductListResponse } from '../../../features/products/models/product-list-response';
import { FormsModule } from '@angular/forms';
import { SecurityApi } from '../../../features/security/services/security-api';

@Component({
  selector: 'bajaj-side-nav-bar',
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './side-nav-bar.html',
  styleUrl: './side-nav-bar.css',
})
export class SideNavBar {
  protected product: ProductListResponse;

  protected pageNumber: number = 1;

  protected pageSize: number = 10;

  protected filteredProducts: ProductListResponse;

  protected searchChars: string = '';

  protected isSearching: boolean = false; // Track if a search is active
  protected previousPageNumber: number = 1; // Store page before search
cartCount: any;

  protected searchProducts(): void {
    const searchText = this.searchChars?.trim().toLowerCase();

    if (searchText) {
      if (!this.isSearching) {
        this.previousPageNumber = this.pageNumber;
        this.isSearching = true;
      }

      this.pageNumber = 1;

      // preserve ProductListResponse shape by copying the original and replacing the data array
      this.filteredProducts = {
        ...this.product,
        data: this.product.data.filter((product) =>
          product.name.toLowerCase().includes(searchText)
        ),
      };
    } else {
      this.filteredProducts = this.product;
      this.pageNumber = this.previousPageNumber;
      this.isSearching = false;
    }
  }

  private _router = inject(Router);
  private _securityApi = inject(SecurityApi);

  protected isLoggedIn: boolean = false;

  protected role: string | null;
  protected userName: string | null;

  ngOnInit(): void {
    this._router.events.subscribe({
      next: (user) => {
        if (user instanceof NavigationStart) {
          this.role = this._securityApi.getRole();
          this.userName = this._securityApi.getUserName();

          if (this._securityApi.getToken() !== null) {
            this.isLoggedIn = true;
          } else {
            this.isLoggedIn = false;
          }
        }
      },
    });
  }
  logout(): void {
    this.isLoggedIn = false;
    this._securityApi.logout();
  }
}




// import { Component, OnInit } from '@angular/core';
// import { Cart } from '../../services/cart';
// @Component({
//   selector: 'app-navbar',
//   standalone:true,
//   templateUrl: './side-nav-bar.html',
//   styleUrls: ['./side-nav-bar.css'],
// })
// export class NavbarComponent implements OnInit {
//   cartCount: number = 0;
//   cartService: any;

//   constructor(private cart: Cart) {}

// ngOnInit() {
//   this.cartService.cart$.subscribe((items: string | any[]) => {
//     this.cartCount = items.length;
//   });
// }

// }
