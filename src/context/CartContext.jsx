import { useEffect, useMemo, useState } from 'react';
import { CartContext } from './cartStore';

const CART_STORAGE_KEY = 'velora_cart_v1';
const LEGACY_CART_KEY = 'jomney_cart_v1';

function readStoredCart() {
  if (typeof window === 'undefined') return [];
  try {
    const raw =
      window.localStorage.getItem(CART_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [items]);

  const addItem = (product, quantity = 1, selectedVariant = null) => {
    const safeQty = Math.max(1, Number(quantity) || 1);
    const variantId = selectedVariant?.id || null;
    const itemKey = variantId ? `${product.id}::${variantId}` : product.id;
    const unitPriceUsd = selectedVariant?.priceUsd ?? product.priceUsd;

    setItems((prev) => {
      const existing = prev.find((item) => (item.cartKey || item.id) === itemKey);
      if (existing) {
        return prev.map((item) =>
          (item.cartKey || item.id) === itemKey
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          cartKey: itemKey,
          selectedVariant,
          priceUsd: unitPriceUsd,
          quantity: safeQty,
        },
      ];
    });
  };

  const removeItem = (itemKeyOrId) => {
    setItems((prev) =>
      prev.filter((item) => (item.cartKey || item.id) !== itemKeyOrId)
    );
  };

  const updateQuantity = (itemKeyOrId, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      removeItem(itemKeyOrId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        (item.cartKey || item.id) === itemKeyOrId
          ? { ...item, quantity: Math.floor(qty) }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalUsd = useMemo(
    () => items.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      subtotalUsd,
    }),
    [items, totalItems, subtotalUsd]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
