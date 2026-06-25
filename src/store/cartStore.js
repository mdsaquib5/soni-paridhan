'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// A cart line is unique per product + chosen colour + size.
function lineKey(id, color, size) {
  return `${id}__${color || 'default'}__${size || 'default'}`;
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, { color, size, quantity = 1 } = {}) => {
        const key = lineKey(product.id, color, size);
        const items = get().items;
        const existing = items.find((it) => it.lineId === key);

        if (existing) {
          set({
            items: items.map((it) =>
              it.lineId === key ? { ...it, quantity: it.quantity + quantity } : it
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                lineId: key,
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                mrp: product.mrp,
                fabric: product.fabric,
                theme: product.theme,
                motif: product.motif,
                color: color || product.colors?.[0] || '',
                size: size || product.sizes?.[0] || '',
                quantity,
              },
            ],
          });
        }
      },

      removeItem: (lineId) =>
        set({ items: get().items.filter((it) => it.lineId !== lineId) }),

      updateQuantity: (lineId, quantity) => {
        if (quantity < 1) {
          set({ items: get().items.filter((it) => it.lineId !== lineId) });
          return;
        }
        set({
          items: get().items.map((it) =>
            it.lineId === lineId ? { ...it, quantity } : it
          ),
        });
      },

      clearCart: () => set({ items: [] }),
    }),
    { name: 'sp-cart' }
  )
);

// Derived helpers (kept out of state so they never get stale).
export const cartCount = (items) =>
  items.reduce((sum, it) => sum + it.quantity, 0);

export const cartSubtotal = (items) =>
  items.reduce((sum, it) => sum + it.price * it.quantity, 0);

export const cartSavings = (items) =>
  items.reduce(
    (sum, it) => sum + Math.max(0, (it.mrp || it.price) - it.price) * it.quantity,
    0
  );
