import { ProductFilters } from "@/types/product";
import { useQuery } from "@tanstack/react-query";
import { fetchProductCategories } from "@/lib/api";

interface FiltersProps {
  readonly filters: ProductFilters;
  readonly onFilterChange: (newFilters: ProductFilters) => void;
}

export function Filters({ filters, onFilterChange }: FiltersProps) {
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchProductCategories,
  });

  const handleCategoryChange = (category: string) => {
    onFilterChange({
      ...filters,
      category: category === "all" ? undefined : category,
    });
  };

  const handleSortChange = (sort: string) => {
    const [sortBy, sortOrder] = sort.split("-") as [
      ProductFilters["sortBy"],
      ProductFilters["sortOrder"]
    ];
    onFilterChange({ ...filters, sortBy, sortOrder });
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-base-200 rounded-lg">
      <div className="form-control w-full">
        <label className="label" htmlFor="category-select">
          <span className="label-text">Category</span>
        </label>
        <select
          id="category-select"
          className="select select-bordered w-full"
          value={filters.category || "all"}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories?.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-control w-full">
        <label className="label" htmlFor="sort-select">
          <span className="label-text">Sort By</span>
        </label>
        <select
          id="sort-select"
          className="select select-bordered w-full"
          value={`${filters.sortBy || "title"}-${filters.sortOrder || "asc"}`}
          onChange={(e) => handleSortChange(e.target.value)}
        >
          <option value="title-asc">Name (A-Z)</option>
          <option value="title-desc">Name (Z-A)</option>
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
          <option value="rating-desc">Rating (Highest)</option>
          <option value="rating-asc">Rating (Lowest)</option>
        </select>
      </div>
    </div>
  );
}
