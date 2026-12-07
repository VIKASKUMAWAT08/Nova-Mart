"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100,
  );

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}{" "}
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-gray-100">
        <Link
          href={`/products/${product.id}`}
          className="flex h-full w-full items-center justify-center"
          aria-label={`View ${product.name}`}
        >
          {" "}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />{" "}
        </Link>

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-md bg-blue-600 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 rounded-full bg-white p-2.5 text-gray-600 shadow-sm transition hover:bg-blue-600 hover:text-white"
        >
          <Heart size={18} />
        </button>

        {product.oldPrice > product.price && (
          <span className="absolute bottom-3 right-3 rounded-md bg-white/95 px-2 py-1 text-xs font-bold text-green-600">
            {discount}% OFF
          </span>
        )}
      </div>
      {/* Product Details */}
      <div className="p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-blue-600">
          {product.category}
        </p>

        <Link href={`/products/${product.id}`}>
          <h3 className="truncate text-base font-bold text-gray-900 transition hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="flex items-center gap-1 rounded bg-green-600 px-2 py-1 text-xs font-semibold text-white">
            {product.rating}
            <Star size={12} fill="currentColor" />
          </span>

          <span className="text-xs text-gray-500">
            ({product.reviews} reviews)
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-xl font-extrabold text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.oldPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white transition ${
            added ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {added ? (
            <>
              Added <span>✓</span>
            </>
          ) : (
            <>
              <ShoppingCart size={18} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}
