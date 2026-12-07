"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const categories = [
  "All Categories",
  "Electronics",
  "Footwear",
  "Accessories",
  "Fashion",
  "Home & Living",
  "Beauty",
];

export default function ProductFilters({
  selectedCategory,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <>
      {/* MOBILE FILTERS */}
      <div className="relative z-30 md:hidden">

        {/* Filter Button */}
        <button
          type="button"
          onClick={() => setFiltersOpen(!filtersOpen)}
          aria-expanded={filtersOpen}
          className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white p-4 text-gray-900 shadow-sm transition hover:border-blue-500"
        >
          <span className="text-base font-bold">
            Filters
          </span>

          <ChevronDown
            size={21}
            className={`transition-transform duration-300 ${
              filtersOpen ? "rotate-180 text-blue-600" : ""
            }`}
          />
        </button>

        {/* Floating Dropdown */}
        {filtersOpen && (
          <div className="absolute left-0 top-full z-50 mt-2 w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-xl">

            {/* Categories */}
            <div className="mb-6">

              <h3 className="mb-4 text-sm font-semibold text-gray-800">
                Categories
              </h3>

              <div className="space-y-3">

                {categories.map((category) => (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-600 transition hover:text-blue-600"
                  >
                    <input
                      type="radio"
                      name="mobile-category"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={() => onCategoryChange(category)}
                      className="accent-blue-600"
                    />

                    {category}
                  </label>
                ))}

              </div>
            </div>

            {/* Price Range */}
            <div className="border-t border-gray-100 pt-5">

              <h3 className="mb-3 text-sm font-semibold text-gray-800">
                Price Range
              </h3>

              <div className="grid grid-cols-2 gap-3">

                <div>
                  <label
                    htmlFor="mobile-min-price"
                    className="mb-1 block text-xs text-gray-500"
                  >
                    Min Price
                  </label>

                  <input
                    id="mobile-min-price"
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(event) =>
                      onMinPriceChange(event.target.value)
                    }
                    placeholder="₹0"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mobile-max-price"
                    className="mb-1 block text-xs text-gray-500"
                  >
                    Max Price
                  </label>

                  <input
                    id="mobile-max-price"
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(event) =>
                      onMaxPriceChange(event.target.value)
                    }
                    placeholder="₹5000"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="mt-5 w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Done
            </button>

          </div>
        )}

      </div>

      {/* DESKTOP FILTER SIDEBAR */}
      <aside className="hidden h-fit rounded-2xl border border-gray-200 bg-white p-5 md:block">

        <h2 className="mb-6 text-lg font-bold text-gray-900">
          Filters
        </h2>

        {/* Categories */}
        <div className="mb-6">

          <h3 className="mb-3 text-sm font-semibold text-gray-800">
            Categories
          </h3>

          <div className="space-y-3">

            {categories.map((category) => (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-3 text-sm text-gray-600 transition hover:text-blue-600"
              >
                <input
                  type="radio"
                  name="desktop-category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={() => onCategoryChange(category)}
                  className="accent-blue-600"
                />

                {category}
              </label>
            ))}

          </div>
        </div>

        {/* Price Range */}
        <div className="border-t border-gray-100 pt-5">

          <h3 className="mb-3 text-sm font-semibold text-gray-800">
            Price Range
          </h3>

          <div className="grid grid-cols-2 gap-3">

            <div>
              <label
                htmlFor="desktop-min-price"
                className="mb-1 block text-xs text-gray-500"
              >
                Min Price
              </label>

              <input
                id="desktop-min-price"
                type="number"
                min="0"
                value={minPrice}
                onChange={(event) =>
                  onMinPriceChange(event.target.value)
                }
                placeholder="₹0"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="desktop-max-price"
                className="mb-1 block text-xs text-gray-500"
              >
                Max Price
              </label>

              <input
                id="desktop-max-price"
                type="number"
                min="0"
                value={maxPrice}
                onChange={(event) =>
                  onMaxPriceChange(event.target.value)
                }
                placeholder="₹5000"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
            </div>

          </div>
        </div>

      </aside>
    </>
  );
}