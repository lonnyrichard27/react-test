import { create } from "zustand";
import type { ProductFilters, SortOrder } from "@/types/product";

interface FilterState {
  filters: ProductFilters;
  pageSize: number;

  setSearch: (search: string) => void;
  setCategory: (category: string) => void;
  setBrand: (brand: string) => void;
  setPriceRange: (range: [number, number] | null) => void;
  setSortOrder: (order: SortOrder) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: ProductFilters = {
  search: "",
  category: "",
  brand: "",
  priceRange: null,
  sortOrder: "newest",
  page: 1,
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: { ...DEFAULT_FILTERS },
  pageSize: 10,

  setSearch: (search) =>
    set((s) => ({ filters: { ...s.filters, search, page: 1 } })),

  setCategory: (category) =>
    set((s) => ({ filters: { ...s.filters, category, page: 1 } })),

  setBrand: (brand) =>
    set((s) => ({ filters: { ...s.filters, brand, page: 1 } })),

  setPriceRange: (priceRange) =>
    set((s) => ({ filters: { ...s.filters, priceRange, page: 1 } })),

  setSortOrder: (sortOrder) =>
    set((s) => ({ filters: { ...s.filters, sortOrder, page: 1 } })),

  setPage: (page) =>
    set((s) => ({ filters: { ...s.filters, page } })),

  resetFilters: () =>
    set({ filters: { ...DEFAULT_FILTERS } }),
}));
