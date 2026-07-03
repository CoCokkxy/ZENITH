import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'out_for_delivery' | 'never_arrives';
  createdAt: string;
  address: {
    name: string;
    street: string;
    city: string;
    zip: string;
    country: string;
  };
}

interface Store {
  cart: CartItem[];
  orders: Order[];
  addToCart: (productId: string, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  createOrder: (address: Order['address'], total: number) => string;
  getOrder: (id: string) => Order | undefined;
}

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      cart: [],
      orders: [],
      addToCart: (productId, size) => {
        set((state) => {
          const existing = state.cart.find(
            (item) => item.productId === productId && item.size === size
          );
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.productId === productId && item.size === size
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { productId, size, quantity: 1 }] };
        });
      },
      removeFromCart: (productId, size) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.productId === productId && item.size === size)
          ),
        }));
      },
      updateQuantity: (productId, size, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId, size);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity }
              : item
          ),
        }));
      },
      clearCart: () => set({ cart: [] }),
      createOrder: (address, total) => {
        const id = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        const order: Order = {
          id,
          items: [...get().cart],
          total,
          status: 'pending',
          createdAt: new Date().toISOString(),
          address,
        };
        set((state) => ({
          orders: [...state.orders, order],
          cart: [],
        }));
        return id;
      },
      getOrder: (id) => get().orders.find((o) => o.id === id),
    }),
    {
      name: 'clothes-never-come-storage',
    }
  )
);
