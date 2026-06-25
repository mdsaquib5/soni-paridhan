'use client';

import { create } from 'zustand';

let counter = 0;

export const useUIStore = create((set, get) => ({
  // ----- Sonar toast notifications -----
  notifications: [],

  notify: ({ type = 'success', title, message, duration = 3200 }) => {
    const id = ++counter;
    set({ notifications: [...get().notifications, { id, type, title, message }] });
    if (duration > 0) {
      setTimeout(() => get().dismiss(id), duration);
    }
    return id;
  },

  dismiss: (id) =>
    set({ notifications: get().notifications.filter((n) => n.id !== id) }),

  // ----- Mobile navigation drawer -----
  mobileMenuOpen: false,
  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleMobileMenu: () => set({ mobileMenuOpen: !get().mobileMenuOpen }),
}));
