'use client';

import { useState } from 'react';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { useCartStore } from '@/lib/store';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';

export default function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const productId = parseInt(params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    notFound();
  }

  const { addItem } = useCartStore();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addItem({ ...product, quantity });
    alert('Added to cart!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav className="mb-6">
        <Link href="/products" className="text-blue-600 hover:underline">
          ← Back to Products
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="relative h-96 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>
          <div className="flex items-center mt-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-gray-600 ml-2">({product.rating})</span>
          </div>

          <p className="text-2xl font-bold text-blue-600 mt-4">${product.price.toFixed(2)}</p>

          <p className="mt-4 text-gray-700">{product.description}</p>

          {/* Specs */}
          <div className="mt-6">
            <h3 className="font-semibold text-lg mb-2">Specifications</h3>
            <ul className="space-y-1">
              {Object.entries(product.specs).map(([key, value]) => (
                <li key={key} className="flex">
                  <span className="font-medium w-32">{key}:</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Add to Cart */}
          <div className="mt-8 flex items-center space-x-4">
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1 text-gray-600"
              >
                -
              </button>
              <span className="px-3 py-1">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1 text-gray-600"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="btn-primary flex-1 md:flex-none"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}