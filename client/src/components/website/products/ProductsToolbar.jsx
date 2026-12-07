import ProductSearch from "./ProductSearch";
import ProductSort from "./ProductSort";

export default function ProductsToolbar({
  search,
  onSearchChange,
  sortBy,
  onSortChange,
  totalProducts,
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
      {" "}
      <p className="text-sm text-gray-600">
        Showing{" "}
        <span className="font-bold text-gray-900">{totalProducts} </span>{" "}
        products{" "}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="w-full sm:w-64">
          <ProductSearch search={search} onSearchChange={onSearchChange} />
        </div>

        <ProductSort sortBy={sortBy} onSortChange={onSortChange} />
      </div>
    </div>
  );
}
