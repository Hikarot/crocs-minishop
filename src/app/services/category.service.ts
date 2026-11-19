import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Category } from '../models/category.model';
import { ApiResponse } from '../models/product.model';

const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: 'Dép Clog Classic', slug: 'classic-clog', order: 1, icon: '🩴', description: 'Dòng dép biểu tượng kinh điển của Crocs.' },
  { id: 2, name: 'Dép Crocs Echo', slug: 'echo-clog', order: 2, icon: '👟', description: 'Phong cách đường phố táo bạo, thiết kế gợn sóng.' },
  { id: 3, name: 'Dép Mega Crush', slug: 'mega-crush', order: 3, icon: '👠', description: 'Đế đôn cao 6cm tôn dáng, rãnh đế bám chắc.' },
  { id: 4, name: 'Sandals & Baya', slug: 'sandals-baya', order: 4, icon: '👡', description: 'Thiết kế quai ngang thoáng khí, êm ái.' }
];

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/categories';

  getCategories(): Observable<Category[]> {
    return this.http.get<ApiResponse<Category[]>>(this.apiUrl).pipe(
      map(res => res.data),
      catchError(() => of(MOCK_CATEGORIES))
    );
  }

  getCategoryBySlug(slug: string): Observable<Category | null> {
    return this.http.get<ApiResponse<Category>>(`${this.apiUrl}/${slug}`).pipe(
      map(res => res.data),
      catchError(() => {
        const found = MOCK_CATEGORIES.find(c => c.slug === slug);
        return of(found || null);
      })
    );
  }
}
