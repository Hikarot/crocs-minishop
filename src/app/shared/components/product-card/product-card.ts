import { Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  name = input.required<string>();
  price = input.required<number>();
  image = input.required<string>();
  oldPrice = input<number>(0);
  hot = input<boolean>(false);
  stock = input<number>(0);
  isNew = input<boolean>(false);
  discountPercent = input<number>(0);

  add = output<void>();
  detail = output<void>();

  addToCart() {
    if (this.stock() > 0) {
      this.add.emit();
    }
  }

  viewDetail() {
    this.detail.emit();
  }
}
