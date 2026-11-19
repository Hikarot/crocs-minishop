export interface Blog {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  readTime?: string;
  createdAt?: string;
}
