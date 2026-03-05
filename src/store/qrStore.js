import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useQRStore = create(
  persist(
    (set) => ({
      // QR Data
      qrText: '',
      setQRText: (text) => set({ qrText: text }),

      // Customization
      qrOptions: {
        size: 300,
        level: 'M',
        margin: 4,
        color: '#000000',
        bgColor: '#ffffff',
        format: 'png',
      },
      setQROptions: (options) => set((state) => ({
        qrOptions: { ...state.qrOptions, ...options },
      })),

      // History
      history: [],
      addToHistory: (item) => set((state) => ({
        history: [item, ...state.history].slice(0, 50),
      })),
      clearHistory: () => set({ history: [] }),

      // Favorites
      favorites: [],
      addToFavorites: (item) => set((state) => ({
        favorites: [...state.favorites, item],
      })),
      removeFromFavorites: (id) => set((state) => ({
        favorites: state.favorites.filter((fav) => fav.id !== id),
      })),

      // Settings
      settings: {
        theme: 'light',
        language: 'en',
        autoSave: false,
        defaultFormat: 'png',
      },
      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings },
      })),
    }),
    {
      name: 'qr-store',
    }
  )
);
