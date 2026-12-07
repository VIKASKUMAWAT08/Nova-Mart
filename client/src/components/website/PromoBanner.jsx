import Link from "next/link";
import { ArrowRight, Sparkles, Tag } from "lucide-react";

export default function PromoBanner() {
  return (
    <section className="bg-white py-12 sm:py-16">
      {" "}
      <div className="mx-auto max-w-7xl px-6">
        {" "}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
                <Sparkles size={16} />
                Special Shopping Event
              </div>

              <h2 className="mt-6 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Great Finds.
                <span className="block text-blue-200">Even Better Prices.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
                Explore exciting offers across your favorite categories and find
                something special for every day.
              </p>

              <Link
                href="/products"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 shadow-lg transition hover:bg-blue-50"
              >
                Explore Offers
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="relative mx-auto flex w-full max-w-sm items-center justify-center">
              <div className="flex h-64 w-64 flex-col items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm sm:h-72 sm:w-72">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-blue-600">
                  <Tag size={32} />
                </div>

                <p className="mt-5 text-sm font-medium tracking-widest text-blue-100">
                  DISCOVER MORE
                </p>

                <p className="mt-2 text-4xl font-extrabold sm:text-5xl">
                  DEALS
                </p>

                <p className="mt-3 text-sm text-blue-100">
                  Find your next favorite
                </p>
              </div>

              <div className="absolute right-0 top-5 rotate-12 rounded-2xl bg-white px-5 py-3 text-center text-blue-700 shadow-xl sm:-right-3">
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Nova-Mart
                </p>
                <p className="mt-1 text-sm font-extrabold">Shop Smart</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
