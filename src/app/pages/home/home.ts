import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeService } from '../../services/home.service';
import { CartService } from '../../services/cart.service';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { Newsletter } from '../../shared/components/newsletter/newsletter';
import { Banner } from '../../models/banner.model';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';
import { Feedback } from '../../models/feedback.model';
import { FEEDBACKS } from '../../data/feedbacks.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FormsModule, ProductCard, Newsletter],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  private homeService = inject(HomeService);
  private cartService = inject(CartService);
  private router = inject(Router);

  // Dữ liệu từ API Backend (Lab 4)
  banners = signal<Banner[]>([]);
  newProducts = signal<Product[]>([]);
  hotProducts = signal<Product[]>([]);
  promoProducts = signal<Product[]>([]);
  categories = signal<Category[]>([]);

  // Feedback (Lab 3)
  feedbacks = signal<Feedback[]>(FEEDBACKS);
  fbUserName = signal('');
  fbRating = signal(5);
  fbProductName = signal('Crocs Classic Clog Cam Nổi Bật');
  fbComment = signal('');
  fbSuccessMsg = signal('');
  fbErrorMsg = signal('');

  // Toast thông báo thêm giỏ hàng
  toastMessage = signal('');

  ngOnInit() {
    this.homeService.getHomeData().subscribe(res => {
      this.banners.set(res.banners);
      this.newProducts.set(res.newProducts);
      this.hotProducts.set(res.hotProducts);
      this.promoProducts.set(res.promoProducts);
      this.categories.set(res.categories);
      if (res.newProducts.length > 0) {
        this.fbProductName.set(res.newProducts[0].name);
      }
    });
  }

  onBuyProduct(product: Product) {
    this.cartService.addToCart(product);
    this.showToast(`Đã thêm "${product.name}" vào giỏ hàng!`);
  }

  onViewDetail(product: Product) {
    this.router.navigate(['/product', product.slug]);
  }

  showToast(msg: string) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(''), 3000);
  }

  setFeedbackRating(stars: number) {
    this.fbRating.set(stars);
  }

  submitFeedback() {
    const name = this.fbUserName().trim();
    const comment = this.fbComment().trim();

    if (!name) {
      this.fbErrorMsg.set('Vui lòng nhập họ và tên!');
      return;
    }
    if (!comment || comment.length < 5) {
      this.fbErrorMsg.set('Vui lòng nhập nhận xét ít nhất 5 ký tự!');
      return;
    }

    const newFb: Feedback = {
      id: Date.now(),
      userName: name,
      avatar: '😊',
      rating: this.fbRating(),
      productName: this.fbProductName(),
      comment: comment,
      date: 'Vừa xong',
      verified: true
    };

    this.feedbacks.update(list => [newFb, ...list]);
    this.fbSuccessMsg.set('🎉 Cảm ơn bạn! Đánh giá đã được xuất bản công khai.');
    this.fbErrorMsg.set('');
    this.fbUserName.set('');
    this.fbComment.set('');
  }
}
