import { create } from 'zustand';
import type { FontPairing, TypographyProps } from '@/types';
import { DEFAULT_PAIRING } from '@/data/defaultData';
import { clonePairing } from '@/modules/pairing/serializer';
import { generateId } from '@/utils/common';

interface PairingState {
  currentPairing: FontPairing;
  
  setHeadingFont: (fontFamily: string) => void;
  setBodyFont: (fontFamily: string) => void;
  setCaptionFont: (fontFamily: string) => void;
  
  updateHeadingProps: (props: Partial<TypographyProps>) => void;
  updateBodyProps: (props: Partial<TypographyProps>) => void;
  updateCaptionProps: (props: Partial<TypographyProps>) => void;
  
  setPairingName: (name: string) => void;
  resetPairing: () => void;
  importPairing: (pairing: FontPairing) => void;
}

export const usePairingStore = create<PairingState>((set) => ({
  currentPairing: clonePairing(DEFAULT_PAIRING),

  setHeadingFont: (fontFamily) =>
    set((state) => ({
      currentPairing: {
        ...state.currentPairing,
        heading: { ...state.currentPairing.heading, fontFamily },
        updatedAt: Date.now(),
        id: generateId(),
      },
    })),

  setBodyFont: (fontFamily) =>
    set((state) => ({
      currentPairing: {
        ...state.currentPairing,
        body: { ...state.currentPairing.body, fontFamily },
        updatedAt: Date.now(),
        id: generateId(),
      },
    })),

  setCaptionFont: (fontFamily) =>
    set((state) => ({
      currentPairing: {
        ...state.currentPairing,
        caption: { ...state.currentPairing.caption, fontFamily },
        updatedAt: Date.now(),
        id: generateId(),
      },
    })),

  updateHeadingProps: (props) =>
    set((state) => ({
      currentPairing: {
        ...state.currentPairing,
        heading: { ...state.currentPairing.heading, ...props },
        updatedAt: Date.now(),
      },
    })),

  updateBodyProps: (props) =>
    set((state) => ({
      currentPairing: {
        ...state.currentPairing,
        body: { ...state.currentPairing.body, ...props },
        updatedAt: Date.now(),
      },
    })),

  updateCaptionProps: (props) =>
    set((state) => ({
      currentPairing: {
        ...state.currentPairing,
        caption: { ...state.currentPairing.caption, ...props },
        updatedAt: Date.now(),
      },
    })),

  setPairingName: (name) =>
    set((state) => ({
      currentPairing: { ...state.currentPairing, name, updatedAt: Date.now() },
    })),

  resetPairing: () =>
    set({
      currentPairing: clonePairing(DEFAULT_PAIRING),
    }),

  importPairing: (pairing) =>
    set({
      currentPairing: clonePairing(pairing),
    }),
}));
