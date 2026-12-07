import Link from "next/link";
import { Heart, ShoppingCart, Star, ArrowRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones Pro",
    category: "Electronics",
    price: 2499,
    originalPrice: 3999,
    rating: 4.8,
    reviews: 124,
    discount: 38,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Classic Everyday Sneakers",
    category: "Footwear",
    price: 1799,
    originalPrice: 2999,
    rating: 4.6,
    reviews: 89,
    discount: 40,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Minimalist Wrist Watch",
    category: "Accessories",
    price: 2199,
    originalPrice: 3499,
    rating: 4.7,
    reviews: 156,
    discount: 37,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Premium Travel Backpack",
    category: "Accessories",
    price: 1499,
    originalPrice: 2499,
    rating: 4.5,
    reviews: 72,
    discount: 40,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      {" "}
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Handpicked For You
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Explore our popular picks and discover something you will love.
            </p>
          </div>

          <Link
            href="/products"
            className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800 sm:flex"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-200/60"
            >
              <div className="relative overflow-hidden bg-gray-100">
                <Link href={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>

                <span className="absolute left-3 top-3 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white">
                  {product.discount}% OFF
                </span>

                <button
                  type="button"
                  aria-label={`Add ${product.name} to wishlist`}
                  className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:text-red-500"
                >
                  <Heart size={19} />
                </button>
              </div>

              <div className="p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  {product.category}
                </p>

                <Link href={`/products/${product.id}`}>
                  <h3 className="mt-2 line-clamp-1 text-base font-bold text-gray-900 transition hover:text-blue-600">
                    {product.name}
                  </h3>
                </Link>

                <div className="mt-3 flex items-center gap-1.5">
                  <Star size={16} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold text-gray-700">
                    {product.rating}
                  </span>
                  <span className="text-xs text-gray-400">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <span className="text-xl font-extrabold text-gray-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                </div>

                <button
                  type="button"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
          >
            View All Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
