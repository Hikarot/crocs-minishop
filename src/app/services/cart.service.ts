import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart.model';

const CART_STORAGE_KEY = 'crocs_minishop_cart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Signal quản lý danh sách sản phẩm trong giỏ
  items = signal<CartItem[]>(this.loadFromStorage());

  // Computed: Tổng số lượng món
  totalCount = computed(() => {
    return this.items().reduce((sum, item) => sum + item.quantity, 0);
  });

  // Computed: Tổng tiền thanh toán thực tế (Lab 4 Mức Giỏi + Asm1)
  totalAmount = computed(() => {
    return this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  });

  // Đọc giỏ hàng từ LocalStorage khi khởi tạo
  private loadFromStorage(): CartItem[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  // Lưu giỏ hàng vào LocalStorage
  private saveToStorage(cart: CartItem[]) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  }

  // Thêm sản phẩm vào giỏ hàng (Mức Giỏi: lưu vào LocalStorage)
  addToCart(product: Product, quantity: number = 1, size: string = 'M6/W8 (38-39)') {
    if (product.stock <= 0) return;

    this.items.update(currentItems => {
      const existing = currentItems.find(
        i => i.product.id === product.id && i.selectedSize === size
      );

      let updated: CartItem[];
      if (existing) {
        updated = currentItems.map(i =>
          i.product.id === product.id && i.selectedSize === size
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      } else {
        updated = [...currentItems, { product, quantity, selectedSize: size }];
      }

      this.saveToStorage(updated);
      return updated;
    });
  }

  // Tăng hoặc giảm số lượng
  updateQuantity(productId: number, delta: number, size?: string) {
    this.items.update(currentItems => {
      const updated = currentItems
        .map(i => {
          if (i.product.id === productId && (!size || i.selectedSize === size)) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter((i): i is CartItem => i !== null);

      this.saveToStorage(updated);
      return updated;
    });
  }

  // Xóa sản phẩm khỏi giỏ hàng
  removeFromCart(productId: number, size?: string) {
    this.items.update(currentItems => {
      const updated = currentItems.filter(
        i => !(i.product.id === productId && (!size || i.selectedSize === size))
      );
      this.saveToStorage(updated);
      return updated;
    });
  }

  // Làm trống toàn bộ giỏ hàng
  clearCart() {
    this.items.set([]);
    this.saveToStorage([]);
  }
}
