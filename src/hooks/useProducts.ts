import { useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchAllProducts,
  fetchProductById,
  fetchCategories,
  addProduct as apiAddProduct,
} from "@/lib/api";
import type { Product, ProductFilters } from "@/types/product";
import { useFilterStore } from "@/store/product-store";


export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  detail: (id: number) => [...productKeys.all, "detail", id] as const,
  categories: () => ["categories"] as const,
};


export function useAllProducts() {
  return useQuery({
    queryKey: productKeys.lists(),
    queryFn: fetchAllProducts,
  });
}

export function useProductById(id: number) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProductById(id),
    enabled: id > 0,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: productKeys.categories(),
    queryFn: fetchCategories,
  });
}


export function useAddProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: apiAddProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.lists() });
    },
  });
}


function applyFilters(products: Product[], filters: ProductFilters, pageSize: number) {
  let result = [...products];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q),
    );
  }

  if (filters.category) {
    result = result.filter((p) => p.category === filters.category);
  }

  if (filters.brand) {
    result = result.filter((p) => p.brand === filters.brand);
  }

  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    result = result.filter((p) => p.price >= min && p.price <= max);
  }

  result.sort((a, b) => {
    const dateA = new Date(a.meta?.createdAt ?? 0).getTime();
    const dateB = new Date(b.meta?.createdAt ?? 0).getTime();
    return filters.sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  const total = result.length;
  const start = (filters.page - 1) * pageSize;
  const paginated = result.slice(start, start + pageSize);

  return { filtered: paginated, total };
}

export function useFilteredProducts() {
  const { data, isLoading, error, refetch } = useAllProducts();
  const { data: categories = [] } = useCategories();
  const filters = useFilterStore((s) => s.filters);
  const pageSize = useFilterStore((s) => s.pageSize);

  const allProducts = data?.products ?? [];

  const brands = useMemo(
    () => [...new Set(allProducts.map((p) => p.brand).filter(Boolean))].sort(),
    [allProducts],
  );

  const { filtered, total } = useMemo(
    () => applyFilters(allProducts, filters, pageSize),
    [allProducts, filters, pageSize],
  );

  return {
    allProducts,
    filteredProducts: filtered,
    totalFiltered: total,
    brands,
    categories,
    filters,
    pageSize,
    isLoading,
    error,
    refetch,
  };
}
