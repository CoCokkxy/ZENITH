'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useI18n, translations } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const cart = useStore((state) => state.cart);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const language = useI18n((state) => state.language);
  const t = translations[language];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">ZENITH</span>
            <span className="text-xs text-gray-500 ml-1">Fashion</span>
          </Link>
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary transition">
              {t.shop}
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-primary transition relative">
              {t.cart}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/orders" className="text-gray-700 hover:text-primary transition">
              {t.orders}
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </nav>
  );
}
