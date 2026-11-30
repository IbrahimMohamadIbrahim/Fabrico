import { createContext, useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const CartContext = createContext(null);

const CART_STORAGE_KEY = 'fabrico_cart_v1';
export const FREE_SHIPPING_THRESHOLD = 250;

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage(CART_STORAGE_KEY, []);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    ({ product, size, color, quantity = 1 }) => {
      const selectedSize = size || product.sizes?.[0] || 'M';
      const selectedColor = color || product.colors?.[0] || { name: 'Default', hex: '#D8C9B6' };
      const key = `${product.id}__${selectedSize}__${selectedColor.name}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(i.quantity + quantity, 20) } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: selectedColor.image || product.images?.[0] || '',
            size: selectedSize,
            color: selectedColor,
            quantity,
          },
        ];
      });
      setIsDrawerOpen(true);
    },
    [setItems]
  );

  const updateQuantity = useCallback(
    (key, quantity) => {
      if (quantity <= 0) {
        setItems((prev) => prev.filter((i) => i.key !== key));
        return;
      }
      setItems((prev) =>
        prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(quantity, 20) } : i))
      );
    },
    [setItems]
  );

  const removeItem = useCallback(
    (key) => {
      setItems((prev) => prev.filter((i) => i.key !== key));
    },
    [setItems]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, [setItems]);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, itemCount, subtotal, isDrawerOpen, openDrawer, closeDrawer, addItem, updateQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
