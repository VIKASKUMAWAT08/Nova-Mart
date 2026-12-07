"use client";

import { Search } from "lucide-react";

export default function ProductSearch({ search, onSearchChange }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5 focus-within:border-blue-500">
      {" "}
      <Search size={18} className="shrink-0 text-gray-400" />
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full min-w-0 bg-transparent text-sm outline-none"
      />
    </div>
  );
}
