'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { getProductById } from '@/lib/products';
import Link from 'next/link';
import { useI18n, translations } from '@/lib/i18n';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, createOrder, clearCart } = useStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [address, setAddress] = useState({
    name: '',
    street: '',
    city: '',
    zip: '',
    country: '',
  });
  const language = useI18n((state) => state.language);
  const t = translations[language];

  const total = cart.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const orderId = createOrder(address, total);
    clearCart();
    router.push(`/orders/${orderId}`);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">{t.yourCartIsEmpty}</h1>
        <Link href="/" className="text-primary hover:underline">{t.backToShop}</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">{t.checkout}</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">{t.shippingAddress}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t.fullName}</label>
                <input
                  type="text"
                  required
                  value={address.name}
                  onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                  placeholder="Fashion Lover"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t.streetAddress}</label>
                <input
                  type="text"
                  required
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                  placeholder="123 Fashion Ave"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t.city}</label>
                  <input
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                    placeholder="New York"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t.zipCode}</label>
                  <input
                    type="text"
                    required
                    value={address.zip}
                    onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                    placeholder="10001"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t.country}</label>
                <input
                  type="text"
                  required
                  value={address.country}
                  onChange={(e) => setAddress({ ...address, country: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none"
                  placeholder="United States"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">{t.paymentMethod}</h2>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-gray-600 text-sm">
                {t.demoNotice}
              </p>
            </div>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-primary transition">
                <input type="radio" name="payment" defaultChecked className="text-primary" />
                <span className="font-medium">{t.creditCard}</span>
                <span className="ml-auto text-gray-500 text-sm">**** **** **** 4242</span>
              </label>
              <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-primary transition">
                <input type="radio" name="payment" className="text-primary" />
                <span className="font-medium">{t.paypal}</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full bg-dark text-white py-4 rounded-lg text-lg font-medium hover:bg-primary transition disabled:opacity-50"
          >
            {isProcessing ? t.processing : `${t.pay} $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="bg-white rounded-lg shadow-md p-6 h-fit">
          <h2 className="text-xl font-bold mb-4">{t.orderSummary}</h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-gray-500">{t.size}: {item.size}</p>
                    <p className="text-xs text-gray-500">{t.qty}: {item.quantity}</p>
                  </div>
                  <p className="font-bold">${(product.price * item.quantity).toFixed(2)}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t mt-4 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>{t.subtotal}</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>{t.shipping}</span>
              <span className="text-green-600">{t.free}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t">
              <span>{t.total}</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
