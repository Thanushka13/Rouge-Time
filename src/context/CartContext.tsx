import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { CartItem, Watch } from '@/lib/types';

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (watch: Watch, quantity?: number) => void;
  remove: (watchId: string) => void;
  setQuantity: (watchId: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.watch.price * item.quantity, 0);

    return {
      items,
      count,
      subtotal,
      add: (watch, quantity = 1) =>
        setItems((prev) => {
          const existing = prev.find((item) => item.watch.id === watch.id);
          if (existing) {
            return prev.map((item) =>
              item.watch.id === watch.id
                ? { ...item, quantity: Math.min(item.quantity + quantity, 10) }
                : item,
            );
          }
          return [...prev, { watch, quantity }];
        }),
      remove: (watchId) => setItems((prev) => prev.filter((item) => item.watch.id !== watchId)),
      setQuantity: (watchId, quantity) =>
        setItems((prev) =>
          quantity <= 0
            ? prev.filter((item) => item.watch.id !== watchId)
            : prev.map((item) =>
                item.watch.id === watchId ? { ...item, quantity: Math.min(quantity, 10) } : item,
              ),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
