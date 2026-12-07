import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, ArrowLeft, ShoppingCart, Heart } from "lucide-react";
import products from "@/data/products";

export default async function ProductDetailsPage({ params }) {
const { id } = await params;

const product = products.find((item) => String(item.id) === id);

if (!product) {
notFound();
}

const discount =
product.oldPrice > product.price
? Math.round(
((product.oldPrice - product.price) / product.oldPrice) * 100,
)
: 0;

return ( <main className="min-h-screen bg-gray-50"> <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"> <Link
       href="/products"
       className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
     > <ArrowLeft size={18} />
Back to Products </Link>
    <div className="grid gap-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-2 md:gap-12 md:p-8">
      <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
        <image
          src={product.image}
          alt={product.name}
          className="h-full max-h-120 w-full object-contain"
        />

        {discount > 0 && (
          <span className="absolute left-4 top-4 rounded-lg bg-green-600 px-3 py-2 text-sm font-bold text-white">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="flex flex-col justify-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
          {product.category}
        </p>

        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
          {product.name}
        </h1>

        <div className="mt-4 flex items-center gap-2">
          <span className="flex items-center gap-1 rounded-md bg-green-600 px-2.5 py-1.5 text-sm font-semibold text-white">
            {product.rating}
            <Star size={14} fill="currentColor" />
          </span>

          <span className="text-sm text-gray-500">
            {product.reviews} reviews
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-3xl font-extrabold text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.oldPrice > product.price && (
            <>
              <span className="text-lg text-gray-400 line-through">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-sm font-semibold text-green-600">
                Save ₹
                {(product.oldPrice - product.price).toLocaleString("en-IN")}
              </span>
            </>
          )}
        </div>

        <p className="mt-6 leading-7 text-gray-600">
          Explore {product.name} at NovaMart. Check out its price, customer
          rating, and available offers before making your purchase.
        </p>

        <div className="mt-6 rounded-xl bg-gray-50 p-4">
          <p className="text-sm font-semibold text-green-700">
            ✓ Product available in our collection
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Availability is based on sample product data.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>

          <button
            type="button"
            aria-label="Add to wishlist"
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-5 py-4 font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            <Heart size={20} />
            Wishlist
          </button>
        </div>

        {product.badge && (
          <p className="mt-5 text-sm text-gray-500">
            Special highlight:{" "}
            <span className="font-semibold text-blue-600">
              {product.badge}
            </span>
          </p>
        )}
      </div>
    </div>
  </div>
</main>
);
}
