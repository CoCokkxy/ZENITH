'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';
import { useI18n, translations } from '@/lib/i18n';

export default function OrdersPage() {
  const orders = useStore((state) => state.orders);
  const language = useI18n((state) => state.language);
  const t = translations[language];

  if (orders.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">{t.noOrdersYet}</h1>
        <p className="text-gray-600 mb-8">{t.startShoppingToCreate}</p>
        <Link href="/" className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-dark transition">
          {t.startShopping}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">{t.yourOrders}</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/orders/${order.id}`}
            className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="font-mono text-sm text-gray-500">{order.id}</p>
                <p className="font-bold mt-1">
                  {order.items.reduce((sum, item) => sum + item.quantity, 0)} {t.items}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {t.orderedOn} {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">${order.total.toFixed(2)}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full">
                  {t.inTransit}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
