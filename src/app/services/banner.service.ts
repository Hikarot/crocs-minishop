import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Banner } from '../models/banner.model';
import { ApiResponse } from '../models/product.model';

const MOCK_BANNERS: Banner[] = [
  { id: 1, title: 'Siêu Hội Dép Crocs 2026', slug: 'sieu-hoi-crocs-2026', image: '/images/banner-1.svg', link: '/products', order: 1, active: true },
  { id: 2, title: 'BST Echo Clog 2026 Mới Nhất', slug: 'bst-echo-clog-2026', image: '/images/banner-2.svg', link: '/category/echo-clog', order: 2, active: true },
  { id: 3, title: 'Tặng 5 Charm Jibbitz Cho Đơn Từ 790K', slug: 'tang-5-charm-jibbitz', image: '/images/banner-3.svg', link: '/products', order: 3, active: true }
];

@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/banners';

  getBanners(): Observable<Banner[]> {
    return this.http.get<ApiResponse<Banner[]>>(this.apiUrl).pipe(
      map(res => res.data),
      catchError(() => of(MOCK_BANNERS))
    );
  }
}
