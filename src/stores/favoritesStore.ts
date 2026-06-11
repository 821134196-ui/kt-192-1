import { create } from 'zustand';
import type { FontPairing } from '@/types';
import { storageGet, storageSet } from '@/utils/storage';
import { clonePairing } from '@/modules/pairing/serializer';

const STORAGE_KEY = 'favorites';

interface FavoritesState {
  favorites: FontPairing[];
  isDrawerOpen: boolean;

  loadFavorites: () => void;
  addFavorite: (pairing: FontPairing) => void;
  removeFavorite: (id: string) => void;
  clearFavorites: () => void;
  
  toggleDrawer: () => void;
  setDrawerOpen: (open: boolean) => void;
  
  isFavorited: (id: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],
  isDrawerOpen: false,

  loadFavorites: () => {
    const saved = storageGet<FontPairing[]>(STORAGE_KEY, []);
    set({ favorites: saved });
  },

  addFavorite: (pairing) => {
    const newFavorite = {
      ...clonePairing(pairing),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    set((state) => {
      const newFavorites = [newFavorite, ...state.favorites];
      storageSet(STORAGE_KEY, newFavorites);
      return { favorites: newFavorites };
    });
  },

  removeFavorite: (id) => {
    set((state) => {
      const newFavorites = state.favorites.filter((f) => f.id !== id);
      storageSet(STORAGE_KEY, newFavorites);
      return { favorites: newFavorites };
    });
  },

  clearFavorites: () => {
    set({ favorites: [] });
    storageSet(STORAGE_KEY, []);
  },

  toggleDrawer: () =>
    set((state) => ({
      isDrawerOpen: !state.isDrawerOpen,
    })),

  setDrawerOpen: (open) => set({ isDrawerOpen: open }),

  isFavorited: (id) => {
    return get().favorites.some((f) => f.id === id);
  },
}));
