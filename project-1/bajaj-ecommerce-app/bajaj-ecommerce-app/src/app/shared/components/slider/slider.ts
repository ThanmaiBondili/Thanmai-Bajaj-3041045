import { Component } from '@angular/core';

@Component({
  selector: 'bajaj-slider',
  imports: [],
  standalone:true,
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {}




// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'bajaj-slider',
//   standalone: true,
//   imports: [],
//   templateUrl: './slider.html',
//   styleUrls: ['./slider.css']
// })
// export class SliderComponent implements OnInit {

//   sliderImages = [
//     'assets/slider/slide1.jpg',
//     'assets/slider/slide2.jpg',
//     'assets/slider/slide3.jpg'
//   ];

//   currentSlide = 0;

//   ngOnInit(): void {
//     setInterval(() => this.nextSlide(), 4000);
//   }

//   nextSlide(): void {
//     this.currentSlide = (this.currentSlide + 1) % this.sliderImages.length;
//   }

//   prevSlide(): void {
//     this.currentSlide =
//       (this.currentSlide - 1 + this.sliderImages.length) % this.sliderImages.length;
//   }

//   goToSlide(index: number): void {
//     this.currentSlide = index;
//   }
// }

