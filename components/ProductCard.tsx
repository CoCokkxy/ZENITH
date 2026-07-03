'use client';

import Link from 'next/link';
import { Product } from '@/lib/products';
import { useStore } from '@/lib/store';
import { useState } from 'react';
import { useI18n, translations } from '@/lib/i18n';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const addToCart = useStore((state) => state.addToCart);
  const language = useI18n((state) => state.language);
  const t = translations[language];

  const handleAddToCart = () => {
    addToCart(product.id, selectedSize);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link href={`/product/${product.id}`}>
        <div className="relative h-64 w-full bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
            {product.category}
          </div>
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-medium text-gray-900 hover:text-primary transition">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1">{product.color}</p>
        <p className="text-lg font-bold text-primary mt-2">${product.price.toFixed(2)}</p>
        <div className="mt-3 flex gap-1 flex-wrap">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-2 py-1 text-xs border rounded transition ${
                selectedSize === size
                  ? 'border-primary bg-primary text-white'
                  : 'border-gray-300 hover:border-primary'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <button
          onClick={handleAddToCart}
          className="mt-3 w-full bg-dark text-white py-2 rounded hover:bg-primary transition"
        >
          {t.addToCart}
        </button>
      </div>
    </div>
  );
}
