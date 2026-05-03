export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
  description?: string;
  images?: string[];
  features?: string[];
}
