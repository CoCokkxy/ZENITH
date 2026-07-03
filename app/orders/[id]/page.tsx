'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { getProductById } from '@/lib/products';
import DeliveryTracker from '@/components/DeliveryTracker';
import { useI18n, translations } from '@/lib/i18n';

export default function OrderDetailPage() {
  const params = useParams();
  const order = useStore((state) => state.getOrder(params.id as string));
  const language = useI18n((state) => state.language);
  const t = translations[language];

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">{t.orderNotFound}</h1>
        <Link href="/orders" className="text-primary hover:underline">{t.backToOrders}</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/orders" className="text-gray-500 hover:text-primary mb-4 inline-block">
        ← {t.backToOrders}
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <DeliveryTracker order={order} />

          <div className="bg-white rounded-lg shadow-md p-6 mt-6">
            <h2 className="text-xl font-bold mb-4">{t.orderDetails}</h2>
            <div className="space-y-4">
              {order.items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-gray-500">{t.size}: {item.size}</p>
                      <p className="text-sm text-gray-500">{t.qty}: {item.quantity}</p>
                    </div>
                    <p className="font-bold">${(product.price * item.quantity).toFixed(2)}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">{t.shippingAddress}</h2>
            <p className="text-gray-600">{order.address.name}</p>
            <p className="text-gray-600">{order.address.street}</p>
            <p className="text-gray-600">{order.address.city}, {order.address.zip}</p>
            <p className="text-gray-600">{order.address.country}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">{t.orderSummary}</h2>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between">
                <span>{t.subtotal}</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.shipping}</span>
                <span className="text-green-600">{t.free}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>{t.total}</span>
                <span className="text-primary">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
