import { create } from 'zustand';
import type { Font } from '@/types';
import { ALL_DEFAULT_FONTS } from '@/data/defaultData';
import { loadGoogleFontsStylesheet } from '@/modules/fontLoader/googleFonts';
import { uploadLocalFont, removeLocalFont } from '@/modules/fontLoader/localFonts';

interface FontState {
  availableFonts: Font[];
  loadedFonts: Set<string>;
  loadingFonts: Set<string>;
  searchQuery: string;
  categoryFilter: string | null;
  sourceFilter: 'all' | 'google' | 'local' | 'system';

  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string | null) => void;
  setSourceFilter: (source: 'all' | 'google' | 'local' | 'system') => void;
  
  loadFont: (fontId: string) => Promise<void>;
  uploadFont: (file: File) => Promise<Font>;
  removeFont: (fontId: string) => void;
  
  getFilteredFonts: () => Font[];
}

export const useFontStore = create<FontState>((set, get) => ({
  availableFonts: ALL_DEFAULT_FONTS,
  loadedFonts: new Set<string>(),
  loadingFonts: new Set<string>(),
  searchQuery: '',
  categoryFilter: null,
  sourceFilter: 'all',

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setCategoryFilter: (category) => set({ categoryFilter: category }),
  
  setSourceFilter: (source) => set({ sourceFilter: source }),

  loadFont: async (fontId) => {
    const font = get().availableFonts.find((f) => f.id === fontId);
    if (!font) return;

    const { loadedFonts, loadingFonts } = get();
    if (loadedFonts.has(fontId) || loadingFonts.has(fontId)) return;

    set((state) => ({
      loadingFonts: new Set(state.loadingFonts).add(fontId),
    }));

    if (font.source === 'google') {
      loadGoogleFontsStylesheet([font]);
      try {
        await document.fonts.load(`16px ${font.family}`);
      } catch (e) {
        console.warn('Font load error:', font.family, e);
      }
    }

    set((state) => {
      const newLoading = new Set(state.loadingFonts);
      newLoading.delete(fontId);
      const newLoaded = new Set(state.loadedFonts);
      newLoaded.add(fontId);
      return {
        loadingFonts: newLoading,
        loadedFonts: newLoaded,
      };
    });
  },

  uploadFont: async (file) => {
    const font = await uploadLocalFont(file);
    set((state) => ({
      availableFonts: [...state.availableFonts, font],
      loadedFonts: new Set(state.loadedFonts).add(font.id),
    }));
    return font;
  },

  removeFont: (fontId) => {
    const font = get().availableFonts.find((f) => f.id === fontId);
    if (font && font.source === 'local') {
      removeLocalFont(font.family);
    }
    set((state) => ({
      availableFonts: state.availableFonts.filter((f) => f.id !== fontId),
      loadedFonts: (() => {
        const s = new Set(state.loadedFonts);
        s.delete(fontId);
        return s;
      })(),
    }));
  },

  getFilteredFonts: () => {
    const { availableFonts, searchQuery, categoryFilter, sourceFilter } = get();
    return availableFonts.filter((font) => {
      if (searchQuery && !font.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      if (categoryFilter && font.category !== categoryFilter) {
        return false;
      }
      if (sourceFilter !== 'all' && font.source !== sourceFilter) {
        return false;
      }
      return true;
    });
  },
}));
