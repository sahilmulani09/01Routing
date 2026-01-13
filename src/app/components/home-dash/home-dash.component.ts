import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home-dash',
  templateUrl: './home-dash.component.html',
  styleUrls: ['./home-dash.component.scss'],
})
export class HomeDashComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
 products = [
  {
    name: 'iPhone 15',
    category: 'Mobile',
    price: 79999,
    rating: 4.8,
    img: 'https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg'
  },
  {
    name: 'Samsung Galaxy S24',
    category: 'Mobile',
    price: 74999,
    rating: 4.6,
    img: 'data:image/webp;base64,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'
  },
  {
    name: 'Sony WH-1000XM5',
    category: 'Headphones',
    price: 29999,
    rating: 4.7,
    img: 'https://m.media-amazon.com/images/I/61+btxzpfDL._SX679_.jpg'
  },
  {
    name: 'HP Pavilion Laptop',
    category: 'Laptop',
    price: 58999,
    rating: 4.4,
    img: 'https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg'
  },
  {
    name: 'Apple Watch Series 9',
    category: 'Smart Watch',
    price: 41999,
    rating: 4.6,
    img: 'https://th.bing.com/th/id/OIP.CmRloyYus6tGokEmqAHM7wHaHa?w=131&h=150&c=6&o=7&pid=1.7&rm=3'
  },
  {
    name: 'Canon EOS 1500D',
    category: 'Camera',
    price: 36999,
    rating: 4.5,
    img: 'https://m.media-amazon.com/images/I/914hFeTU2-L._SX679_.jpg'
  }
  
];






}
