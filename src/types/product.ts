export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductFilters {
  search?: string;
  category?: string;
  sortBy?: "price" | "rating" | "title";
  sortOrder?: "asc" | "desc";
  limit?: number;
  skip?: number;
}

export interface Category {
  name: string;
  slug: string;
  url: string;
}
