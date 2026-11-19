import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NEWSLETTER_SUBSCRIBERS } from '../../../data/newsletter.data';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.css'
})
export class Newsletter {
  // Quản lý mảng danh sách email (data: mảng)
  subscribers = signal<string[]>(NEWSLETTER_SUBSCRIBERS);
  email = signal('');
  isSuccess = signal(false);
  errorMessage = signal('');

  subscribe() {
    const rawEmail = this.email().trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!rawEmail) {
      this.errorMessage.set('Vui lòng nhập địa chỉ email của bạn!');
      this.isSuccess.set(false);
      return;
    }

    if (!emailRegex.test(rawEmail)) {
      this.errorMessage.set('Địa chỉ email không hợp lệ (Ví dụ: name@gmail.com)!');
      this.isSuccess.set(false);
      return;
    }

    if (this.subscribers().some(sub => sub.toLowerCase() === rawEmail.toLowerCase())) {
      this.errorMessage.set('Email này đã được đăng ký nhận bản tin trước đó!');
      this.isSuccess.set(false);
      return;
    }

    // Đẩy email mới vào đầu mảng subscribers (data: mảng)
    this.subscribers.update(list => [rawEmail.toLowerCase(), ...list]);
    this.isSuccess.set(true);
    this.errorMessage.set('');
    this.email.set('');
  }
}
