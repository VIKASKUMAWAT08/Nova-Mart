"use client";

export default function ProductSort({ sortBy, onSortChange }) {
  return (
    <div className="flex items-center gap-3">
      {" "}
      <label
        htmlFor="sort-products"
        className="whitespace-nowrap text-sm text-gray-600"
      >
        Sort by:{" "}
      </label>
      <select
        id="sort-products"
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 sm:w-auto"
      >
        <option value="featured">Featured</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
}
