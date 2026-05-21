import { useNavigate } from "react-router-dom";
import type { Product } from "@/types/product";
import { addCommasToPrice } from "@/utils/helpers";

interface ProductRowProps {
  product: Product;
}

export function ProductRow({ product }: ProductRowProps) {
  const navigate = useNavigate();

  const handleClick = () => navigate(`/product/${product.id}`);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate(`/product/${product.id}`);
    }
  };

  return (
    <tr
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="link"
      aria-label={`View ${product.title}`}
      className="cursor-pointer border-b border-gray-100 hover:bg-indigo-50/50"
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={product.thumbnail}
            alt="product thumbnail"
            className="h-10 w-10 shrink-0 rounded-md object-cover"
            loading="lazy"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-900">{product.title}</p>
            <p className="truncate text-xs text-gray-500">{product.brand || "No brand"}</p>
          </div>
        </div>
      </td>
      <td className="hidden px-4 py-3 text-sm text-gray-600 capitalize sm:table-cell">
        {product.category}
      </td>
      <td className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
      ₦{addCommasToPrice(product.price)}
      </td>
      <td className="hidden px-4 py-3 text-right text-sm text-gray-600 md:table-cell">
        {product.stock}
      </td>
      <td className="hidden px-4 py-3 text-right text-sm text-gray-600 lg:table-cell">
        <div className="flex items-center justify-end gap-1">
          <span className="text-yellow-500" aria-hidden="true">★</span>
          {product.rating.toFixed(1)}
        </div>
      </td>
    </tr>
  );
}
