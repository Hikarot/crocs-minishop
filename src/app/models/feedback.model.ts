export interface Feedback {
  id: number;
  userName: string;
  avatar: string;
  rating: number; // 1 - 5 sao
  productName: string;
  comment: string;
  date: string;
  verified?: boolean; // Khách đã mua hàng thực tế
}

