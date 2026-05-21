import { useState } from "react";
import { useFilterStore } from "@/store/product-store";
import { useFilteredProducts } from "@/hooks/useProducts";
import { SearchBar } from "@/components/products/SearchBar";
import { FilterBar } from "@/components/products/FilterBar";
import { ProductTable } from "@/components/products/ProductTable";
import { Pagination } from "@/components/ui/Pagination";
import { ErrorCard } from "@/components/ui/ErrorCard";
import { AddProductModal } from "@/components/products/AddProductModal";
import { BrandChart } from "@/components/products/BrandChart";

export function ProductListPage() {
  const {
    allProducts,
    filteredProducts,
    totalFiltered,
    brands,
    categories,
    filters,
    pageSize,
    isLoading,
    error,
    refetch,
  } = useFilteredProducts();

  const {
    setSearch,
    setCategory,
    setBrand,
    setSortOrder,
    setPage,
    resetFilters,
  } = useFilterStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const totalPages = Math.ceil(totalFiltered / pageSize);
  const hasActiveFilters = filters.search !== "" || filters.category !== "" || filters.brand !== "";

  if (error) {
    return <ErrorCard message={error.message} onRetry={() => refetch()} />;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          {!isLoading && (
            <p className="text-sm text-gray-500">
              {totalFiltered} product{totalFiltered !== 1 ? "s" : ""} found
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowChart((v) => !v)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700"
          >
            {showChart ? "Hide chart" : "Brand chart"}
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="rounded-lg bg-orange-800 px-4 py-2 text-sm font-medium text-white"
          >
            + Add product
          </button>
        </div>
      </div>

      {showChart && allProducts.length > 0 && <BrandChart products={allProducts} />}

      <SearchBar value={filters.search} onChange={setSearch} />

      <FilterBar
        categories={categories}
        brands={brands}
        selectedCategory={filters.category}
        selectedBrand={filters.brand}
        sortOrder={filters.sortOrder}
        onCategoryChange={setCategory}
        onBrandChange={setBrand}
        onSortChange={setSortOrder}
        onReset={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      <ProductTable products={filteredProducts} isLoading={isLoading} onReset={resetFilters} />
      <Pagination currentPage={filters.page} totalPages={totalPages} onPageChange={setPage} />
      {showAddModal && <AddProductModal onClose={() => setShowAddModal(false)} />}
    </div>
  );
}
