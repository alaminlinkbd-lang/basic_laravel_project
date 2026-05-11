// resources/js/hooks/useGuestCart.ts

import { useState, useEffect } from 'react';

interface GuestCartItem {
  productId: number;
  quantity: number;
}

export function useGuestCart() {
  const [cart, setCart] = useState<GuestCartItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('guest_cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const saveCart = (items: GuestCartItem[]) => {
    localStorage.setItem('guest_cart', JSON.stringify(items));
    setCart(items);
  };

  const addToCart = (productId: number, quantity = 1) => {
    const index = cart.findIndex(item => item.productId === productId);
    let updated = [...cart];
    if (index >= 0) {
      updated[index].quantity += quantity;
    } else {
      updated.push({ productId, quantity });
    }
    saveCart(updated);
  };

  const removeFromCart = (productId: number) => {
    const updated = cart.filter(item => item.productId !== productId);
    saveCart(updated);
  };

  const clearCart = () => {
    localStorage.removeItem('guest_cart');
    setCart([]);
  };

  return { cart, addToCart, removeFromCart, clearCart };
}
