export interface Product {
  id: number;
  name: string;
  slug: string;
  categoryId: number;
  categorySlug?: string;
  price: number;
  oldPrice: number;
  image: string;
  hot: boolean;
  stock: number;
  isNew?: boolean;
  discountPercent?: number;
  isPromo?: boolean;
  description?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  count?: number;
  data: T;
  message?: string;
}
