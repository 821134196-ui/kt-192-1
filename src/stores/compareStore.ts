import { create } from 'zustand';
import type { FontPairing, TypographyProps } from '@/types';
import { DEFAULT_PAIRING } from '@/data/defaultData';
import { clonePairing } from '@/modules/pairing/serializer';
import { generateId } from '@/utils/common';
import { usePairingStore } from './pairingStore';

interface CompareState {
  isCompareMode: boolean;
  isBlindMode: boolean;
  pairingA: FontPairing;
  pairingB: FontPairing;
  activePairing: 'A' | 'B';
  blindSeed: number;

  toggleCompareMode: () => void;
  toggleBlindMode: () => void;
  setActivePairing: (side: 'A' | 'B') => void;
  
  setHeadingFont: (side: 'A' | 'B', fontFamily: string) => void;
  setBodyFont: (side: 'A' | 'B', fontFamily: string) => void;
  setCaptionFont: (side: 'A' | 'B', fontFamily: string) => void;
  
  updateHeadingProps: (side: 'A' | 'B', props: Partial<TypographyProps>) => void;
  updateBodyProps: (side: 'A' | 'B', props: Partial<TypographyProps>) => void;
  updateCaptionProps: (side: 'A' | 'B', props: Partial<TypographyProps>) => void;
  
  copyToPairing: (from: 'A' | 'B', to: 'A' | 'B') => void;
  syncFromCurrentPairing: (side: 'A' | 'B', pairing: FontPairing) => void;
  regenerateBlindSeed: () => void;
}

function createPairing(base: FontPairing, suffix: string): FontPairing {
  return {
    ...clonePairing(base),
    id: generateId(),
    name: `方案 ${suffix}`,
  };
}

export const useCompareStore = create<CompareState>((set, get) => ({
  isCompareMode: false,
  isBlindMode: false,
  pairingA: createPairing(DEFAULT_PAIRING, 'A'),
  pairingB: createPairing(DEFAULT_PAIRING, 'B'),
  activePairing: 'A',
  blindSeed: Math.random(),

  toggleCompareMode: () => {
    const { isCompareMode, pairingA } = get();
    if (!isCompareMode) {
      const current = usePairingStore.getState().currentPairing;
      set({
        pairingA: clonePairing(current),
        pairingB: createPairing(current, 'B'),
        activePairing: 'A',
        isCompareMode: true,
      });
    } else {
      set({ isCompareMode: false, isBlindMode: false });
    }
  },

  toggleBlindMode: () => {
    set((state) => ({
      isBlindMode: !state.isBlindMode,
      blindSeed: Math.random(),
    }));
  },

  setActivePairing: (side) => set({ activePairing: side }),

  setHeadingFont: (side, fontFamily) =>
    set((state) => ({
      [`pairing${side}`]: {
        ...state[`pairing${side}`],
        heading: { ...state[`pairing${side}`].heading, fontFamily },
        updatedAt: Date.now(),
      },
    })),

  setBodyFont: (side, fontFamily) =>
    set((state) => ({
      [`pairing${side}`]: {
        ...state[`pairing${side}`],
        body: { ...state[`pairing${side}`].body, fontFamily },
        updatedAt: Date.now(),
      },
    })),

  setCaptionFont: (side, fontFamily) =>
    set((state) => ({
      [`pairing${side}`]: {
        ...state[`pairing${side}`],
        caption: { ...state[`pairing${side}`].caption, fontFamily },
        updatedAt: Date.now(),
      },
    })),

  updateHeadingProps: (side, props) =>
    set((state) => ({
      [`pairing${side}`]: {
        ...state[`pairing${side}`],
        heading: { ...state[`pairing${side}`].heading, ...props },
        updatedAt: Date.now(),
      },
    })),

  updateBodyProps: (side, props) =>
    set((state) => ({
      [`pairing${side}`]: {
        ...state[`pairing${side}`],
        body: { ...state[`pairing${side}`].body, ...props },
        updatedAt: Date.now(),
      },
    })),

  updateCaptionProps: (side, props) =>
    set((state) => ({
      [`pairing${side}`]: {
        ...state[`pairing${side}`],
        caption: { ...state[`pairing${side}`].caption, ...props },
        updatedAt: Date.now(),
      },
    })),

  copyToPairing: (from, to) => {
    const source = get()[`pairing${from}`];
    set((state) => ({
      [`pairing${to}`]: {
        ...clonePairing(source),
        id: generateId(),
        name: `方案 ${to}`,
      },
    }));
  },

  syncFromCurrentPairing: (side, pairing) => {
    set((state) => ({
      [`pairing${side}`]: {
        ...clonePairing(pairing),
        name: `方案 ${side}`,
      },
    }));
  },

  regenerateBlindSeed: () => set({ blindSeed: Math.random() }),
}));
