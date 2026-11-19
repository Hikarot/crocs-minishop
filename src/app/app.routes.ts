import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductsComponent } from './pages/products/products';
import { ProductDetailComponent } from './pages/product-detail/product-detail';
import { BlogComponent } from './pages/blog/blog';
import { CartComponent } from './pages/cart/cart';

export const routes: Routes = [
  // 1. Trang chủ: load đầy đủ các section từ API
  {
    path: '',
    component: HomeComponent,
    title: 'Crocs™ Vietnam Store - Giày Dép Crocs Chính Hãng'
  },
  // 2. Click menu sản phẩm (/products), chuyển trang
  {
    path: 'products',
    component: ProductsComponent,
    title: 'Bộ Sưu Tập Crocs - Sản Phẩm'
  },
  // 3. Click bài viết (/bai_viet), chuyển trang
  {
    path: 'bai_viet',
    component: BlogComponent,
    title: 'Cẩm Nang & Mẹo Vặt Crocs'
  },
  // 4. Click danh mục (/category/:slug), chuyển trang
  {
    path: 'category/:slug',
    component: ProductsComponent,
    title: 'Danh Mục Sản Phẩm Crocs'
  },
  // 5. Click chi tiết sản phẩm (/product/:slug), chuyển trang
  {
    path: 'product/:slug',
    component: ProductDetailComponent,
    title: 'Chi Tiết Sản Phẩm Crocs'
  },
  // 6. Mức Giỏi (+ Asm1): Trang giỏ hàng (/cart)
  {
    path: 'cart',
    component: CartComponent,
    title: 'Giỏ Hàng - Crocs MiniShop'
  },
  // Wildcard redirect
  {
    path: '**',
    redirectTo: ''
  }
];
