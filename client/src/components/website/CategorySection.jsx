import Link from "next/link";
import {
  Smartphone,
  Shirt,
  Footprints,
  Watch,
  House,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Gadgets & devices",
    icon: Smartphone,
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: 2,
    name: "Fashion",
    description: "Style for everyone",
    icon: Shirt,
    color: "bg-pink-50 text-pink-600",
  },
  {
    id: 3,
    name: "Footwear",
    description: "Step up your style",
    icon: Footprints,
    color: "bg-orange-50 text-orange-600",
  },
  {
    id: 4,
    name: "Accessories",
    description: "Complete your look",
    icon: Watch,
    color: "bg-purple-50 text-purple-600",
  },
  {
    id: 5,
    name: "Home & Living",
    description: "Make it feel like home",
    icon: House,
    color: "bg-green-50 text-green-600",
  },
  {
    id: 6,
    name: "Beauty",
    description: "Everyday self-care",
    icon: Sparkles,
    color: "bg-rose-50 text-rose-600",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      {" "}
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Explore & Discover
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Shop by Category
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Find exactly what you need from our carefully organized
              collections.
            </p>
          </div>

          <Link
            href="/categories"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-blue-600 transition hover:text-blue-800 sm:flex"
          >
            View All
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                href={`/categories/${category.id}`}
                key={category.id}
                className="group rounded-2xl border border-gray-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-gray-200/50 sm:p-6"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${category.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3 className="mt-5 text-sm font-bold text-gray-900 sm:text-base">
                  {category.name}
                </h3>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  {category.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-600 opacity-0 transition group-hover:opacity-100">
                  Explore
                  <ArrowUpRight size={14} />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 sm:hidden">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600"
          >
            View All Categories
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
