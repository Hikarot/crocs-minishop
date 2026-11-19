import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Banner } from '../models/banner.model';
import { Product, ApiResponse } from '../models/product.model';
import { Category } from '../models/category.model';
import { PRODUCTS } from '../data/products.data';

export interface HomeData {
  banners: Banner[];
  newProducts: Product[];
  hotProducts: Product[];
  promoProducts: Product[];
  categories: Category[];
}

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/home';

  getHomeData(): Observable<HomeData> {
    return this.http.get<ApiResponse<HomeData>>(this.apiUrl).pipe(
      map(res => res.data),
      catchError(() => {
        // Fallback in-memory nếu server offline
        return of({
          banners: [
            { id: 1, title: 'Siêu Hội Dép Crocs 2026', slug: 'sieu-hoi-crocs-2026', image: '/images/banner-1.svg', link: '/products', order: 1, active: true },
            { id: 2, title: 'BST Echo Clog 2026 Mới Nhất', slug: 'bst-echo-clog-2026', image: '/images/banner-2.svg', link: '/category/echo-clog', order: 2, active: true },
            { id: 3, title: 'Tặng 5 Charm Jibbitz Cho Đơn Từ 790K', slug: 'tang-5-charm-jibbitz', image: '/images/banner-3.svg', link: '/products', order: 3, active: true }
          ],
          newProducts: PRODUCTS.filter(p => p.isNew),
          hotProducts: PRODUCTS.filter(p => p.hot),
          promoProducts: PRODUCTS.filter(p => p.isPromo || (p.discountPercent && p.discountPercent >= 20)),
          categories: [
            { id: 1, name: 'Dép Clog Classic', slug: 'classic-clog', order: 1, icon: '🩴' },
            { id: 2, name: 'Dép Crocs Echo', slug: 'echo-clog', order: 2, icon: '👟' },
            { id: 3, name: 'Dép Mega Crush', slug: 'mega-crush', order: 3, icon: '👠' },
            { id: 4, name: 'Sandals & Baya', slug: 'sandals-baya', order: 4, icon: '👡' }
          ]
        });
      })
    );
  }
}
