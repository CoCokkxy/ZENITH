'use client';

import { useState } from 'react';
import { products, categories } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { useI18n, translations } from '@/lib/i18n';

const categoryTranslations: Record<string, Record<'en' | 'zh', string>> = {
  'All': { en: 'All', zh: '全部' },
  'T-Shirts': { en: 'T-Shirts', zh: 'T恤' },
  'Pants': { en: 'Pants', zh: '裤子' },
  'Skirts': { en: 'Skirts', zh: '裙子' },
  'Jackets': { en: 'Jackets', zh: '外套' },
  'Dresses': { en: 'Dresses', zh: '连衣裙' },
  'Hoodies': { en: 'Hoodies', zh: '卫衣' },
  'Shirts': { en: 'Shirts', zh: '衬衫' },
  'Accessories': { en: 'Accessories', zh: '配饰' },
  'Sports': { en: 'Sports', zh: '运动' },
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const language = useI18n((state) => state.language);
  const t = translations[language];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-dark mb-2">{t.newArrivals}</h1>
        <p className="text-gray-600">{t.discoverTrends}</p>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 justify-center flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
              selectedCategory === category
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {categoryTranslations[category]?.[language] || category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
