import { Component, signal } from '@angular/core';
import { SideNavBar } from './shared/components/side-nav-bar/side-nav-bar';
import { Slider } from './shared/components/slider/slider';
import { Banner } from './shared/components/banner/banner';
import { Footer } from './shared/components/footer/footer';
import { ProductsList } from './features/products/components/products-list/products-list';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { CategoriesList } from './features/categories/components/categories-list/categories-list';
import { Home } from './shared/components/home/home';
import { filter } from 'rxjs';

// import { NavbarComponent } from './shared/components/side-nav-bar/side-nav-bar';
// import { ProductsListComponent } from './features/products/components/products-list/products-list';

@Component({
  selector: 'bajaj-root',
  //imports: [SideNavBar, Slider, Banner, Footer, ProductsList, RouterOutlet, CategoriesList, Home],
  imports: [SideNavBar, Slider, Banner, Footer, ProductsList, RouterOutlet, CategoriesList, Home],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('bajaj-ecommerce-app');
  isHomePage: boolean = false;

  constructor(private router: Router) {
    // Listen to route changes
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.isHomePage = event.urlAfterRedirects === '/' || event.url === '/';
      });
  }
}



// import { Component, signal } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
// import { filter } from 'rxjs';

// // ✅ Import all standalone components you actually use in app.html
// import { NavbarComponent } from './shared/components/side-nav-bar/side-nav-bar';
// import { Slider } from './shared/components/slider/slider';
// import { Banner } from './shared/components/banner/banner';
// import { Footer } from './shared/components/footer/footer';
// import { ProductsListComponent } from './features/products/components/products-list/products-list';
// import { CategoriesList } from './features/categories/components/categories-list/categories-list';
// import { Home } from './shared/components/home/home';

// @Component({
//   selector: 'bajaj-root',
//   standalone: true,
//   // ✅ Add only the components that appear in app.html
//   imports: [
//     CommonModule,
//     RouterOutlet,
//    NavbarComponent,
//     Slider,
//     Banner,
//     Footer,
//     ProductsListComponent,
//     CategoriesList,
//     Home
//   ],
//   templateUrl: './app.html',
//   styleUrl: './app.css',
// })
// export class App {
//   protected readonly title = signal('bajaj-ecommerce-app');
//   isHomePage: boolean = false;

//   constructor(private router: Router) {
//     // Detect route changes to track if current route is homepage
//     this.router.events
//       .pipe(filter((event) => event instanceof NavigationEnd))
//       .subscribe((event: any) => {
//         this.isHomePage =
//           event.urlAfterRedirects === '/' || event.url === '/';
//       });
//   }
// }
