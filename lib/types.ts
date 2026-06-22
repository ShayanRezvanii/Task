export type Category = "electronics" | "clothing" | "home" | "books" | "sports";

export type SortOption = "newest" | "price-asc" | "price-desc";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  stock: number;
  createdAt: string;
}

export interface ProductFilters {
  search?: string;
  category?: Category | "all";
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
}

export interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  category: Category;
  stock: number;
}
