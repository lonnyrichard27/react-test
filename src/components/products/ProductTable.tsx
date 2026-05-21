import type { Product } from "@/types/product";
import { ProductRow } from "./ProductRow";
import { ProductRowSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";

interface ProductTableProps {
  products: Product[];
  isLoading: boolean;
  onReset?: () => void;
}

export function ProductTable({ products, isLoading, onReset }: ProductTableProps) {
  if (isLoading) {
    return (
      <div role="status" aria-label="Loading products">
        {Array.from({ length: 5 }).map((_, i) => (
          <ProductRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description=""
        action={onReset ? { label: "Clear all filters", onClick: onReset } : undefined}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="w-full text-left" aria-label="Products list">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
              Product
            </th>
            <th scope="col" className="hidden px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 sm:table-cell">
              Category
            </th>
            <th scope="col" className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
              Price
            </th>
            <th scope="col" className="hidden px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 md:table-cell">
              Stock
            </th>
            <th scope="col" className="hidden px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 lg:table-cell">
              Rating
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
