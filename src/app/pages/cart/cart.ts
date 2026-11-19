import { Component, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, DecimalPipe, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {
  cartService = inject(CartService);

  voucherCode = signal<string>('');
  discountRate = signal<number>(0);
  voucherApplied = signal<boolean>(false);
  voucherMessage = signal<string>('');
  orderSuccess = signal<boolean>(false);

  applyVoucher() {
    const code = this.voucherCode().trim().toUpperCase();
    if (code === 'CROCS10') {
      this.discountRate.set(0.1);
      this.voucherApplied.set(true);
      this.voucherMessage.set('Đã áp dụng mã CROCS10 (-10% tổng đơn)!');
    } else if (code === 'FREESHIP') {
      this.discountRate.set(0.05);
      this.voucherApplied.set(true);
      this.voucherMessage.set('Đã áp dụng mã FREESHIP (-5% hỗ trợ ship)!');
    } else {
      this.discountRate.set(0);
      this.voucherApplied.set(false);
      this.voucherMessage.set('Mã ưu đãi không hợp lệ. Thử nhập CROCS10');
    }
  }

  get discountAmount(): number {
    return Math.round(this.cartService.totalAmount() * this.discountRate());
  }

  get finalAmount(): number {
    return Math.max(0, this.cartService.totalAmount() - this.discountAmount);
  }

  onQuantityChange(productId: number, delta: number, size?: string) {
    this.cartService.updateQuantity(productId, delta, size);
  }

  onRemove(productId: number, size?: string) {
    this.cartService.removeFromCart(productId, size);
  }

  onClearCart() {
    if (confirm('Bạn có chắc muốn làm trống giỏ hàng không?')) {
      this.cartService.clearCart();
    }
  }

  onCheckout() {
    this.orderSuccess.set(true);
    // Xóa giỏ hàng sau khi đặt thành công
    setTimeout(() => {
      this.cartService.clearCart();
    }, 1500);
  }

  closeOrderSuccess() {
    this.orderSuccess.set(false);
  }
}
