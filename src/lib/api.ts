import {
  Category,
  Product,
  ProductFilters,
  ProductsResponse,
} from "@/types/product";
import { API_BASE_URL } from "./constants";

export const fetchProducts = async (
  filters?: ProductFilters
): Promise<ProductsResponse> => {
  const searchParams = new URLSearchParams();

  if (filters?.search) {
    searchParams.append("q", filters.search);
  }

  if (filters?.limit) {
    searchParams.append("limit", filters.limit.toString());
  }

  if (filters?.skip) {
    searchParams.append("skip", filters.skip.toString());
  }

  if (filters?.category) {
    searchParams.append("category", filters.category);
    searchParams.delete("q");
  }

  if (filters?.sortBy && filters?.sortOrder) {
    searchParams.append("sortBy", filters.sortBy);
    searchParams.append("order", filters.sortOrder);
  }

  const queryString = searchParams.toString();
  let url = "";

  if (filters?.category) {
    url = `${API_BASE_URL}/products/category/${filters.category}?${queryString}`;
  } else if (filters?.search) {
    url = `${API_BASE_URL}/products/search?${queryString}`;
  } else {
    url = `${API_BASE_URL}/products?${queryString}`;
  }

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

export const fetchProductsByCategory = async (
  category: string
): Promise<ProductsResponse> => {
  const response = await fetch(`${API_BASE_URL}/products/category/${category}`);

  if (!response.ok) {
    throw new Error("Failed to fetch products by category");
  }

  return response.json();
};

export const fetchProduct = async (id: string): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
};

export const fetchProductCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${API_BASE_URL}/products/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
};
