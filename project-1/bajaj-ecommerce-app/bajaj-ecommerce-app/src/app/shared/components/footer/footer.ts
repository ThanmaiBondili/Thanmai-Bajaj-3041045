// import { Component } from '@angular/core';

// @Component({
//   selector: 'bajaj-footer',
//   imports: [],
//   templateUrl: './footer.html',
//   styleUrl: './footer.css',
// })
// export class Footer {
//   currentYear = new Date().getFullYear();

//   quickLinks = ['Home', 'Products', 'About', 'Contact'];
//   supportLinks = ['FAQs', 'Returns', 'Shipping', 'Privacy Policy'];
// }





import { Component } from '@angular/core';

@Component({
  selector: 'bajaj-footer',
  standalone:true,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
     backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}


