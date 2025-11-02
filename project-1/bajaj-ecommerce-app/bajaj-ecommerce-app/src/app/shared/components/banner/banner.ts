import { Component } from '@angular/core';

@Component({
  selector: 'bajaj-banner',
  imports: [],
  standalone:true,
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner {
  products = [
    {
      name: 'Wireless Headphones',
      description: 'Noise cancelling over-ear design',
      price: 2999,
      image: '/headphones.jpg',
    },
    {
      name: 'Smart Watch',
      description: 'Track fitness & notifications',
      price: 4999,
      image: '/smartwatch.jpg',
    },
    // {
    //   name: 'Bluetooth Speaker',
    //   description: 'Powerful sound, long battery life',
    //   price: 1999,
    //   image: '',
    // },
    // {
    //   name: 'Stylish Sunglasses',
    //   description: 'UV protection, sleek design',
    //   price: 999,
    //   image: '',
    // },
    {
      name: 'Men’s Shoes',
      description: 'Comfortable running sneakers',
      price: 2499,
      image: '/shoes.jpg',
    },
    {
      name: 'Leather Handbag',
      description: 'Elegant design with great storage',
      price: 3499,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3',
    },
  ];
}
