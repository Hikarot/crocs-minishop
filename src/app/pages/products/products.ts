import { Component, signal, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../../services/cart.service';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, FormsModule, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private cartService = inject(CartService);

  // Dữ liệu từ API Backend
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  currentCategorySlug = signal<string>('tat-ca');
  currentCategoryName = signal<string>('Tất cả sản phẩm');
  keyword = signal<string>('');
  sortBy = signal<string>('default');
  isLoading = signal<boolean>(false);
  toastMessage = signal<string>('');

  ngOnInit() {
    // 1. Tải danh sách danh mục từ API
    this.categoryService.getCategories().subscribe(cats => {
      this.categories.set(cats);
    });

    // 2. Lắng nghe tham số động trên URL: /category/:slug (Dynamic Routing)
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') || 'tat-ca';
      this.currentCategorySlug.set(slug);
      this.updateCategoryName(slug);
      this.loadProducts();
    });

    // 3. Lắng nghe tham số query: ?search=... (Mức Khá: Tìm kiếm)
    this.route.queryParamMap.subscribe(queryParams => {
      const q = queryParams.get('search');
      if (q !== null) {
        this.keyword.set(q);
        this.loadProducts();
      }
    });
  }

  updateCategoryName(slug: string) {
    if (slug === 'tat-ca') {
      this.currentCategoryName.set('Tất cả sản phẩm');
    } else {
      const cat = this.categories().find(c => c.slug === slug);
      this.currentCategoryName.set(cat ? cat.name : slug);
    }
  }

  loadProducts() {
    this.isLoading.set(true);
    this.productService
      .getProducts({
        search: this.keyword(),
        categorySlug: this.currentCategorySlug(),
        sort: this.sortBy()
      })
      .subscribe(data => {
        this.products.set(data);
        this.isLoading.set(false);
      });
  }

  onSearchChange() {
    this.loadProducts();
  }

  onSortChange(event: any) {
    this.sortBy.set(event.target.value);
    this.loadProducts();
  }

  onCategorySelect(slug: string) {
    if (slug === 'tat-ca') {
      this.router.navigate(['/products']);
    } else {
      this.router.navigate(['/category', slug]);
    }
  }

  resetFilters() {
    this.keyword.set('');
    this.sortBy.set('default');
    this.router.navigate(['/products']);
  }

  onBuyProduct(product: Product) {
    this.cartService.addToCart(product);
    this.toastMessage.set(`Đã thêm "${product.name}" vào giỏ hàng!`);
    setTimeout(() => this.toastMessage.set(''), 3000);
  }

  onViewDetail(product: Product) {
    this.router.navigate(['/product', product.slug]);
  }
}
