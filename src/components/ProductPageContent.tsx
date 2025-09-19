"use client";

import { Search } from "@/components/Search";
import { ProductList } from "@/components/ProductList";
import { Filters } from "@/components/Filters";
import { ProductFilters } from "@/types/product";
import { fetchProducts } from "@/lib/api";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ITEMS_PER_PAGE } from "@/lib/constants";

export function ProductPageContent() {
  const [filters, setFilters] = useState<ProductFilters>({
    limit: ITEMS_PER_PAGE,
    sortBy: "title",
    sortOrder: "asc",
  });

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["products", filters],
    queryFn: ({ pageParam = 0 }) =>
      fetchProducts({
        ...filters,
        skip: pageParam * ITEMS_PER_PAGE,
        limit: ITEMS_PER_PAGE,
      }),
    getNextPageParam: (lastPage) => {
      return lastPage.products.length === ITEMS_PER_PAGE
        ? lastPage.skip / ITEMS_PER_PAGE + 1
        : undefined;
    },
    initialPageParam: 0,
  });

  const handleSearch = (query: string) => {
    setFilters((prev) => ({
      ...prev,
      search: query,
    }));
    refetch();
  };

  const handleFilterChange = (newFilters: ProductFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
    }));
    refetch();
  };

  const handleLoadMore = () => {
    fetchNextPage();
  };

  return (
    <div className="min-h-screen bg-base-100">
      <div className="navbar bg-base-200">
        <div className="navbar-start">
          <div className="text-xl font-bold">Product Catalog</div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <Search onSearch={handleSearch} initialQuery={filters.search} />
        </div>
        <div className="navbar-end">
          {/* Add theme toggle or other controls here */}
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="lg:hidden mb-6">
          <Search onSearch={handleSearch} initialQuery={filters.search} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Filters filters={filters} onFilterChange={handleFilterChange} />
          </aside>

          <main className="lg:col-span-3">
            <ProductList
              products={data?.pages.flatMap((page) => page.products) || []}
              isLoading={isLoading}
              error={error as Error}
              onLoadMore={handleLoadMore}
              hasNextPage={hasNextPage}
            />

            {hasNextPage && (
              <div className="text-center mt-8">
                <button
                  className="btn btn-primary"
                  onClick={handleLoadMore}
                  disabled={isFetchingNextPage}
                >
                  {isFetchingNextPage ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
