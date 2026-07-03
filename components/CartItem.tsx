'use client';

import { useStore } from '@/lib/store';
import { getProductById } from '@/lib/products';
import { useI18n, translations } from '@/lib/i18n';

interface CartItemProps {
  productId: string;
  quantity: number;
  size: string;
}

export default function CartItem({ productId, quantity, size }: CartItemProps) {
  const product = getProductById(productId);
  const { updateQuantity, removeFromCart } = useStore();
  const language = useI18n((state) => state.language);
  const t = translations[language];

  if (!product) return null;

  return (
    <div className="flex gap-4 bg-white p-4 rounded-lg shadow-sm">
      <img
        src={product.image}
        alt={product.name}
        className="w-24 h-24 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.color} / {t.size}: {size}</p>
        <p className="text-lg font-bold text-primary mt-1">${product.price.toFixed(2)}</p>
        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={() => updateQuantity(productId, size, quantity - 1)}
            className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100"
          >
            -
          </button>
          <span className="font-medium">{quantity}</span>
          <button
            onClick={() => updateQuantity(productId, size, quantity + 1)}
            className="w-8 h-8 border rounded flex items-center justify-center hover:bg-gray-100"
          >
            +
          </button>
          <button
            onClick={() => removeFromCart(productId, size)}
            className="ml-auto text-red-500 hover:text-red-700 text-sm"
          >
            {t.remove}
          </button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold">${(product.price * quantity).toFixed(2)}</p>
      </div>
    </div>
  );
}
