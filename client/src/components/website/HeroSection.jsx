import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="overflow-hidden bg-gray-50">
      {" "}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            <Sparkles size={16} />
            Discover Something New
          </div>

          <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Everything You Need,
            <span className="mt-2 block text-blue-600">All in One Place.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 sm:text-lg">
            Discover quality products, explore your favorite categories, and
            enjoy a smarter shopping experience with Nova-Mart.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Shop Now
              <ArrowRight size={19} />
            </Link>

            <Link
              href="/categories"
              className="rounded-xl border border-gray-300 bg-white px-6 py-3.5 font-semibold text-gray-700 transition hover:border-blue-600 hover:text-blue-600"
            >
              Explore Categories
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <ShoppingBag size={20} />
            </div>
            <p>
              <span className="block font-semibold text-gray-900">
                Your Shopping Destination
              </span>
              Discover more. Shop smarter.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-blue-200/60 blur-2xl" />
          <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-indigo-200/60 blur-2xl" />

          <div className="relative rounded-3xl border border-white bg-white p-5 shadow-2xl shadow-gray-200/70 sm:p-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <p className="text-sm text-gray-500">Welcome to</p>
                <h2 className="mt-1 text-xl font-bold text-gray-900">
                  Nova-Mart
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <ShoppingBag size={25} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-6">
              <div className="flex min-h-36 flex-col justify-between rounded-2xl bg-blue-50 p-4">
                <span className="text-3xl">🎧</span>
                <div>
                  <p className="font-semibold text-gray-900">Electronics</p>
                  <p className="mt-1 text-xs text-gray-500">Explore gadgets</p>
                </div>
              </div>

              <div className="flex min-h-36 flex-col justify-between rounded-2xl bg-orange-50 p-4">
                <span className="text-3xl">👟</span>
                <div>
                  <p className="font-semibold text-gray-900">Fashion</p>
                  <p className="mt-1 text-xs text-gray-500">Find your style</p>
                </div>
              </div>

              <div className="flex min-h-36 flex-col justify-between rounded-2xl bg-purple-50 p-4">
                <span className="text-3xl">⌚</span>
                <div>
                  <p className="font-semibold text-gray-900">Accessories</p>
                  <p className="mt-1 text-xs text-gray-500">
                    The little details
                  </p>
                </div>
              </div>

              <div className="flex min-h-36 flex-col justify-between rounded-2xl bg-green-50 p-4">
                <span className="text-3xl">🏠</span>
                <div>
                  <p className="font-semibold text-gray-900">Home & Living</p>
                  <p className="mt-1 text-xs text-gray-500">Love your space</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-gray-900 p-5 text-white">
              <p className="text-sm text-gray-300">Your next favorite find</p>
              <p className="mt-1 text-lg font-bold">It starts at Nova-Mart.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
