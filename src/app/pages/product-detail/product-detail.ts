import { Component, signal, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { ProductCard } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, DecimalPipe, ProductCard],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product = signal<Product | null>(null);
  relatedProducts = signal<Product[]>([]);
  isLoading = signal<boolean>(true);
  notFound = signal<boolean>(false);

  // Size & Số lượng
  availableSizes = ['M4/W6 (36-37)', 'M5/W7 (37-38)', 'M6/W8 (38-39)', 'M7/W9 (40-41)', 'M8/W10 (41-42)'];
  selectedSize = signal<string>('M6/W8 (38-39)');
  quantity = signal<number>(1);
  toastMessage = signal<string>('');

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  loadProduct(slug: string) {
    this.isLoading.set(true);
    this.notFound.set(false);
    this.quantity.set(1);

    this.productService.getProductBySlug(slug).subscribe(prod => {
      if (prod) {
        this.product.set(prod);
        this.isLoading.set(false);
        // Tải sản phẩm liên quan cùng danh mục
        this.loadRelated(prod.categorySlug || 'clogs', prod.id);
      } else {
        this.notFound.set(true);
        this.isLoading.set(false);
      }
    });
  }

  loadRelated(categorySlug: string, currentId: number) {
    this.productService.getProductsByCategory(categorySlug).subscribe(items => {
      this.relatedProducts.set(items.filter(p => p.id !== currentId).slice(0, 4));
    });
  }

  selectSize(size: string) {
    this.selectedSize.set(size);
  }

  increaseQty() {
    const prod = this.product();
    if (prod && this.quantity() < prod.stock) {
      this.quantity.update(q => q + 1);
    }
  }

  decreaseQty() {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
    }
  }

  addToCart() {
    const prod = this.product();
    if (!prod) return;

    this.cartService.addToCart(prod, this.quantity(), this.selectedSize());
    this.toastMessage.set(`Đã thêm ${this.quantity()} x "${prod.name}" (Size ${this.selectedSize()}) vào giỏ hàng!`);
    setTimeout(() => this.toastMessage.set(''), 3500);
  }

  buyNow() {
    this.addToCart();
    this.router.navigate(['/cart']);
  }

  onSelectRelated(item: Product) {
    this.router.navigate(['/product', item.slug]);
  }

  getCategoryTitle(slug?: string): string {
    const map: Record<string, string> = {
      'classic-clog': 'Dép Clog Classic',
      'echo-clog': 'Dép Crocs Echo',
      'mega-crush': 'Dép Mega Crush',
      'sandals-baya': 'Sandals & Baya'
    };
    return slug && map[slug] ? map[slug] : 'Bộ sưu tập Crocs';
  }
}
