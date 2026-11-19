import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Blog } from '../models/blog.model';
import { ApiResponse } from '../models/product.model';

const MOCK_BLOGS: Blog[] = [
  {
    id: 1,
    title: 'Hướng dẫn vệ sinh dép Crocs đúng chuẩn không bị co rút',
    slug: 'huong-dan-ve-sinh-dep-crocs-dung-chuan',
    summary: 'Chất liệu Croslite™ rất bền nhưng dễ bị co rút nếu phơi dưới nắng gắt. Xem ngay 4 mẹo vệ sinh Crocs luôn như mới.',
    content: 'Dép Crocs được làm từ chất liệu bọt nhựa tế bào kín Croslite™ độc quyền. Để giữ dép luôn bền đẹp và không bị co ngót: 1. Tuyệt đối không phơi dép dưới ánh nắng mặt trời trực tiếp trên 40°C. 2. Dùng nước ấm pha xà phòng nhẹ và bàn chải lông mềm chà nhẹ. 3. Để khô tự nhiên ở nơi thoáng gió.',
    image: '/images/promo-1.svg',
    author: 'Crocs Expert',
    readTime: '3 phút đọc'
  },
  {
    id: 2,
    title: 'Top 5 mẫu dép Crocs hot trend đáng mua nhất năm 2026',
    slug: 'top-5-mau-dep-crocs-hot-trend-2026',
    summary: 'Từ dòng Echo hầm hố đến Mega Crush hack dáng, điểm danh những mẫu Crocs làm mưa làm gió giới trẻ năm nay.',
    content: 'Năm 2026 đánh dấu sự bùng nổ của dòng dép Crocs thời trang đường phố (Streetwear). Đứng đầu là mẫu Echo Clog với kiểu dáng gợn sóng điêu khắc, tiếp theo là Mega Crush với đế đôn 6cm hack chiều cao siêu ấn tượng.',
    image: '/images/promo-2.svg',
    author: 'Fashion Stylist',
    readTime: '5 phút đọc'
  },
  {
    id: 3,
    title: 'Bí quyết chọn size dép Crocs vừa vặn chuẩn từng milimet',
    slug: 'bi-quyet-chon-size-dep-crocs-chuan-xac',
    summary: 'Hướng dẫn đo chiều dài bàn chân và bảng quy đổi size Crocs chuẩn US/UK/VN (M4/W6 đến M10/W12).',
    content: 'Dép Crocs thường có form dáng thoải mái (Roomy Fit) hoặc ôm vừa vặn (Relaxed Fit). Khi chọn size: Hãy đứng thẳng đo chiều dài bàn chân, cộng thêm 0.5cm - 1cm để ngón chân cử động thoải mái.',
    image: '/images/banner-1.svg',
    author: 'Crocs Support',
    readTime: '4 phút đọc'
  }
];

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/blogs';

  getBlogs(): Observable<Blog[]> {
    return this.http.get<ApiResponse<Blog[]>>(this.apiUrl).pipe(
      map(res => res.data),
      catchError(() => of(MOCK_BLOGS))
    );
  }

  getBlogBySlug(slug: string): Observable<Blog | null> {
    return this.http.get<ApiResponse<Blog>>(`${this.apiUrl}/${slug}`).pipe(
      map(res => res.data),
      catchError(() => {
        const found = MOCK_BLOGS.find(b => b.slug === slug);
        return of(found || null);
      })
    );
  }
}
