import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from './AuthContext';
import type { Product } from '@/types';

interface CartContextType {
  items: { product: Product; quantity: number; cartId: string }[];
  loading: boolean;
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (cartId: string) => Promise<void>;
  updateQuantity: (cartId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<{ product: Product; quantity: number; cartId: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from('cart_items')
      .select('id, quantity, product_id, products(*)')
      .eq('user_id', user.id);

    if (data) {
      setItems(
        data.map((item: any) => ({
          cartId: item.id,
          quantity: item.quantity,
          product: item.products as Product,
        }))
      );
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (product: Product, quantity = 1) => {
    if (!user) return;
    const existing = items.find((i) => i.product.id === product.id);
    if (existing) {
      await updateQuantity(existing.cartId, existing.quantity + quantity);
    } else {
      const { data } = await supabase
        .from('cart_items')
        .insert({ user_id: user.id, product_id: product.id, quantity })
        .select('id')
        .single();
      if (data) {
        setItems((prev) => [...prev, { cartId: data.id, quantity, product }]);
      }
    }
  };

  const removeFromCart = async (cartId: string) => {
    await supabase.from('cart_items').delete().eq('id', cartId);
    setItems((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const updateQuantity = async (cartId: string, quantity: number) => {
    if (quantity < 1) return;
    await supabase.from('cart_items').update({ quantity }).eq('id', cartId);
    setItems((prev) =>
      prev.map((i) => (i.cartId === cartId ? { ...i, quantity } : i))
    );
  };

  const clearCart = async () => {
    if (!user) return;
    await supabase.from('cart_items').delete().eq('user_id', user.id);
    setItems([]);
  };

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
