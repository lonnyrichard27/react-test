import axios from "axios";
import type { AddProductPayload, Product, ProductsResponse } from "@/types/product";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export async function fetchProducts(
  limit = 10,
  skip = 0,
): Promise<ProductsResponse> {
  const { data } = await api.get<ProductsResponse>(`/products?limit=${limit}&skip=${skip}`);
  return data;
}

export async function searchProducts(
  query: string,
  limit = 10,
  skip = 0,
): Promise<ProductsResponse> {
  const { data } = await api.get<ProductsResponse>(
    `/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`,
  );
  return data;
}

export async function fetchProductById(id: number): Promise<Product> {
  const { data } = await api.get<Product>(`/products/${id}`);
  return data;
}

export async function fetchAllProducts(): Promise<ProductsResponse> {
  const { data } = await api.get<ProductsResponse>("/products?limit=0");
  return data;
}

export async function fetchCategories(): Promise<string[]> {
  const { data } = await api.get<Array<{ slug: string; name: string }>>("/products/categories");
  return data.map((c) => c.name);
}

export async function addProduct(product: AddProductPayload): Promise<Product> {
  const { data } = await api.post<Product>("/products/add", product);
  return data;
}
