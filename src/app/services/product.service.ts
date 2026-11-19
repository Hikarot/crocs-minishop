import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Product, ApiResponse } from '../models/product.model';
import { PRODUCTS } from '../data/products.data';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/products';

  // Lấy danh sách sản phẩm (có hỗ trợ search, category, sort)
  getProducts(filters?: {
    search?: string;
    categorySlug?: string;
    categoryId?: number;
    sort?: string;
    hot?: boolean;
    isNew?: boolean;
    promo?: boolean;
  }): Observable<Product[]> {
    let params = new HttpParams();
    if (filters?.search) params = params.set('search', filters.search);
    if (filters?.categorySlug && filters.categorySlug !== 'tat-ca') {
      params = params.set('categorySlug', filters.categorySlug);
    }
    if (filters?.categoryId && filters.categoryId !== 0) {
      params = params.set('categoryId', filters.categoryId.toString());
    }
    if (filters?.sort) params = params.set('sort', filters.sort);
    if (filters?.hot) params = params.set('hot', 'true');
    if (filters?.isNew) params = params.set('isNew', 'true');
    if (filters?.promo) params = params.set('promo', 'true');

    return this.http.get<ApiResponse<Product[]>>(this.apiUrl, { params }).pipe(
      map(res => res.data),
      catchError(() => {
        // Fallback in-memory nếu server offline
        let res = [...PRODUCTS];
        if (filters?.search) {
          const kw = filters.search.toLowerCase().trim();
          res = res.filter(p => p.name.toLowerCase().includes(kw));
        }
        if (filters?.categorySlug && filters.categorySlug !== 'tat-ca') {
          res = res.filter(p => p.categorySlug === filters.categorySlug);
        }
        if (filters?.categoryId && filters.categoryId !== 0) {
          res = res.filter(p => p.categoryId === filters.categoryId);
        }
        if (filters?.sort === 'price-asc') res.sort((a, b) => a.price - b.price);
        if (filters?.sort === 'price-desc') res.sort((a, b) => b.price - a.price);
        if (filters?.sort === 'newest') res.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        return of(res);
      })
    );
  }

  // Lấy chi tiết sản phẩm theo Slug (Dynamic Routing /product/:slug)
  getProductBySlug(slug: string): Observable<Product | null> {
    return this.http.get<ApiResponse<Product>>(`${this.apiUrl}/${slug}`).pipe(
      map(res => res.data),
      catchError(() => {
        // Fallback in-memory
        const found = PRODUCTS.find(p => p.slug === slug || p.id.toString() === slug);
        return of(found || null);
      })
    );
  }

  // Mức Khá (+ Asm1): API tìm kiếm theo tên (/api/products?search=...)
  searchProducts(search: string): Observable<Product[]> {
    return this.getProducts({ search });
  }

  // Lọc sản phẩm theo danh mục Slug (/category/:slug)
  getProductsByCategory(categorySlug: string): Observable<Product[]> {
    return this.getProducts({ categorySlug });
  }
}
