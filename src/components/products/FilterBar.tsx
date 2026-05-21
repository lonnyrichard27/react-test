import { useId } from "react";
import type { SortOrder } from "@/types/product";
import { SearchableDropdown } from "@/components/ui/SearchableDropdown";

interface FilterBarProps {
  categories: string[];
  brands: string[];
  selectedCategory: string;
  selectedBrand: string;
  sortOrder: SortOrder;
  onCategoryChange: (cat: string) => void;
  onBrandChange: (brand: string) => void;
  onSortChange: (order: SortOrder) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const filterLabelClass = "mb-1 block text-xs font-medium text-gray-600";

export function FilterBar({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  sortOrder,
  onCategoryChange,
  onBrandChange,
  onSortChange,
  onReset,
  hasActiveFilters,
}: FilterBarProps) {
  const sortId = useId();

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="min-w-[160px] flex-1 sm:flex-none">
        <SearchableDropdown
          id="filter-category"
          label="Category"
          options={categories}
          value={selectedCategory}
          onChange={onCategoryChange}
          allOptionLabel="All categories"
          labelClassName={filterLabelClass}
        />
      </div>

      <div className="min-w-[160px] flex-1 sm:flex-none">
        <SearchableDropdown
          id="filter-brand"
          label="Brand"
          options={brands}
          value={selectedBrand}
          onChange={onBrandChange}
          allOptionLabel="All brands"
          labelClassName={filterLabelClass}
        />
      </div>

      <div className="min-w-[140px] flex-1 sm:flex-none">
        <label htmlFor={sortId} className={filterLabelClass}>
          Sort by
        </label>
        <select
          id={sortId}
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
