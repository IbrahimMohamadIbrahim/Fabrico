import { createContext, useMemo, useCallback } from 'react';
import { products as seedProducts } from '../data/products';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, slugify } from '../utils/helpers';

export const ProductsContext = createContext(null);

const STORAGE_KEY = 'fabrico_custom_products_v1';

/**
 * Provides merged seed + admin-managed products persisted in localStorage.
 * Note: localStorage is browser-only; a real backend is required to share
 * catalog updates across devices.
 */
export function ProductsProvider({ children }) {
  const [storedOverride, setStoredOverride] = useLocalStorage(STORAGE_KEY, null);

  const products = useMemo(() => {
    if (Array.isArray(storedOverride)) {
      return storedOverride;
    }
    return seedProducts;
  }, [storedOverride]);

  const addProduct = useCallback(
    (productData) => {
      const baseSlug = slugify(productData.name) || 'garment';
      const newProduct = {
        ...productData,
        id: generateId('fab'),
        slug: `${baseSlug}-${Date.now().toString(36).slice(-4)}`,
        price: Number(productData.price),
        stock: Number(productData.stock),
        isNew: true,
        featured: Boolean(productData.featured),
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setStoredOverride((prev) => {
        const current = Array.isArray(prev) ? prev : seedProducts;
        return [newProduct, ...current];
      });
      return newProduct;
    },
    [setStoredOverride]
  );

  const updateProduct = useCallback(
    (id, updates) => {
      setStoredOverride((prev) => {
        const current = Array.isArray(prev) ? prev : seedProducts;
        return current.map((item) =>
          item.id === id
            ? {
                ...item,
                ...updates,
                price: Number(updates.price ?? item.price),
                stock: Number(updates.stock ?? item.stock),
              }
            : item
        );
      });
    },
    [setStoredOverride]
  );

  const deleteProduct = useCallback(
    (id) => {
      setStoredOverride((prev) => {
        const current = Array.isArray(prev) ? prev : seedProducts;
        return current.filter((item) => item.id !== id);
      });
    },
    [setStoredOverride]
  );

  const resetToSampleData = useCallback(() => {
    setStoredOverride(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, [setStoredOverride]);

  const value = useMemo(
    () => ({
      products,
      isCustomized: Array.isArray(storedOverride),
      addProduct,
      updateProduct,
      deleteProduct,
      resetToSampleData,
    }),
    [products, storedOverride, addProduct, updateProduct, deleteProduct, resetToSampleData]
  );

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>;
}
