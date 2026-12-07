import products from "@/data/products";
import ProductsClient from "@/components/website/products/ProductsClient";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Page Heading */}{" "}
      <section className="border-b border-gray-200 bg-white">
        {" "}
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {" "}
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Discover Your Favorites{" "}
          </p>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                All Products
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Explore our collection of products picked just for you.
              </p>
            </div>

            <p className="text-sm font-medium text-gray-500">
              {products.length} products available
            </p>
          </div>
        </div>
      </section>
      {/* Products Section */}
      <ProductsClient products={products} />
    </main>
  );
}
