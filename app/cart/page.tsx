'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';
import { getProductById } from '@/lib/products';
import CartItemComponent from '@/components/CartItem';
import { useI18n, translations } from '@/lib/i18n';

export default function CartPage() {
  const cart = useStore((state) => state.cart);
  const language = useI18n((state) => state.language);
  const t = translations[language];

  const total = cart.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">{t.yourCartIsEmpty}</h1>
        <p className="text-gray-600 mb-8">{t.addSomeItems}</p>
        <Link href="/" className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-dark transition">
          {t.startShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">{t.shoppingCart}</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <CartItemComponent
              key={`${item.productId}-${item.size}`}
              productId={item.productId}
              quantity={item.quantity}
              size={item.size}
            />
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">{t.orderSummary}</h2>
          <div className="space-y-3 text-gray-600">
            <div className="flex justify-between">
              <span>{t.subtotal}</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.shipping}</span>
              <span className="text-green-600">{t.free}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>{t.total}</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="mt-6 w-full block text-center bg-dark text-white py-3 rounded-lg hover:bg-primary transition"
          >
            {t.proceedToCheckout}
          </Link>
        </div>
      </div>
    </div>
  );
}
