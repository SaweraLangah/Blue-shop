import { products } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';
import Link from 'next/link';

// Get unique categories
const categories = Array.from(
  new Set(products.map((p) => p.category))
);

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-50 to-white rounded-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to BlueShop
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Discover premium products in electronics, fashion, home, and beauty — all in one place.
        </p>
        <Link href="/products" className="btn-primary inline-block">
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/products" className="text-blue-600 hover:underline">
            View All Products →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${category}`}
              className="card text-center p-6 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-gray-800">{category}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mt-16 py-12 bg-blue-50 rounded-2xl text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Stay Updated</h2>
        <p className="text-gray-600 mb-4">Get exclusive offers and new arrivals</p>
        <div className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="Your email"
            className="flex-grow px-4 py-2 border rounded-l-lg focus:outline-none"
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-r-lg">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
}