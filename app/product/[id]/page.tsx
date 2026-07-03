'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { getProductById } from '@/lib/products';
import { useStore } from '@/lib/store';
import Link from 'next/link';
import { useI18n, translations } from '@/lib/i18n';

export default function ProductPage() {
  const params = useParams();
  const product = getProductById(params.id as string);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const addToCart = useStore((state) => state.addToCart);
  const language = useI18n((state) => state.language);
  const t = translations[language];

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">{t.productNotFound}</h1>
        <Link href="/" className="text-primary hover:underline mt-4 inline-block">
          {t.backToShop}
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product.id, selectedSize);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/" className="text-gray-500 hover:text-primary mb-4 inline-block">
        ← {t.backToShop}
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <span className="text-sm text-gray-500">{product.category}</span>
          <h1 className="text-3xl font-bold mt-1">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mt-4">${product.price.toFixed(2)}</p>
          <p className="text-gray-600 mt-4">{product.description}</p>

          <div className="mt-6">
            <p className="font-medium mb-2">{t.color}: <span className="font-normal">{product.color}</span></p>
            <p className="font-medium mb-2">{t.selectSize}:</p>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border rounded-lg font-medium transition ${
                    selectedSize === size
                      ? 'border-primary bg-primary text-white'
                      : 'border-gray-300 hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-8 w-full bg-dark text-white py-4 rounded-lg text-lg font-medium hover:bg-primary transition"
          >
            {t.addToCart}
          </button>

          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 text-sm">
              <span className="font-bold">{t.shippingNote}:</span> {t.standardDelivery}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
