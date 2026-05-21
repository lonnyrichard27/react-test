import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProductById } from "@/hooks/useProducts";
import { ProductDetailSkeleton } from "@/components/ui/Skeleton";
import { ErrorCard } from "@/components/ui/ErrorCard";
import { addCommasToPrice, formatDate } from "@/utils/helpers";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);
  const { data: product, isLoading, error, refetch } = useProductById(productId);

  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (error) {
    return <ErrorCard message={error.message} onRetry={() => refetch()} />;
  }

  if (!product) return null;

  const images = product.images.length > 0 ? product.images : [product.thumbnail];
  const createdAt = formatDate(product.meta?.createdAt);

  return (
    <article className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/products" className="font-medium">
          &larr; Back to products
        </Link>
      </nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <img
              src={images[activeImage]}
              alt={product.title}
              className="aspect-square w-full object-contain p-4"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Product images">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  role="tab"
                  aria-selected={i === activeImage}
                  aria-label={`Image ${i + 1}`}
                  className={`shrink-0 rounded-lg border-2 p-1 focus:outline-none focus:ring-1 focus:ring-orange-500 ${
                    i === activeImage ? "border-orange-500" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <img src={img} alt="" className="h-16 w-16 rounded object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{product.title}</h1>
            <p className="mt-1 text-sm capitalize text-gray-500">
              {product.brand || "No brand"} &middot; {product.category}
            </p>
          </div>

          <p className="leading-relaxed text-gray-700">{product.description}</p>

          <dl className="grid grid-cols-2 gap-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Price</dt>
              <dd className="mt-1 text-xl font-bold text-gray-900">₦{ addCommasToPrice(product.price)}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Rating</dt>
              <dd className="mt-1 flex items-center gap-1 text-xl font-bold text-gray-900">
                <span className="text-yellow-500" aria-hidden="true">★</span>
                {product.rating.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Stock</dt>
              <dd className="mt-1">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    product.stock > 10
                      ? "bg-green-100 text-green-800"
                      : product.stock > 0
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-gray-500">Created</dt>
              <dd className="mt-1 text-sm font-medium text-gray-900">{createdAt}</dd>
            </div>
          </dl>

          {product.discountPercentage > 0 && (
            <p className="text-sm text-green-700">
              {product.discountPercentage.toFixed(0)}% discount available
            </p>
          )}

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2" aria-label="Product tags">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full capitalize bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
