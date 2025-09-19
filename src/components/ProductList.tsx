import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductListProps {
  readonly products: readonly Product[];
  readonly isLoading?: boolean;
  readonly error?: Error | null;
  readonly onLoadMore?: () => void;
  readonly hasNextPage?: boolean;
}

export function ProductList({
  products,
  isLoading,
  error,
  onLoadMore,
  hasNextPage,
}: ProductListProps) {
  if (error) {
    return (
      <div className="alert alert-error">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="stroke-current shrink-0 h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>Error: {error.message}</span>
      </div>
    );
  }

  if (isLoading && products.length === 0) {
    const skeletonItems = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8"];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {skeletonItems.map((id) => (
          <div
            key={`skeleton-${id}`}
            className="card bg-base-100 shadow animate-pulse"
          >
            <div className="h-48 bg-base-200" />
            <div className="card-body">
              <div className="h-4 bg-base-200 rounded w-3/4" />
              <div className="h-4 bg-base-200 rounded w-1/2 mt-2" />
              <div className="h-4 bg-base-200 rounded w-1/4 mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!isLoading && products.length === 0) {
    return (
      <div className="alert">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          className="stroke-info shrink-0 w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>No products found.</span>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {isLoading && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {["l1", "l2", "l3", "l4"].map((id) => (
            <div
              key={`loading-${id}`}
              className="card bg-base-100 shadow animate-pulse"
            >
              <div className="h-48 bg-base-200" />
              <div className="card-body">
                <div className="h-4 bg-base-200 rounded w-3/4" />
                <div className="h-4 bg-base-200 rounded w-1/2 mt-2" />
                <div className="h-4 bg-base-200 rounded w-1/4 mt-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {hasNextPage && (
        <div
          className="h-4 w-full flex items-center justify-center"
          ref={(el) => {
            if (el && onLoadMore) {
              const observer = new IntersectionObserver(
                (entries) => {
                  if (entries[0].isIntersecting && !isLoading) {
                    onLoadMore();
                  }
                },
                { threshold: 1.0 }
              );
              observer.observe(el);
              return () => observer.disconnect();
            }
          }}
        />
      )}
    </div>
  );
}
