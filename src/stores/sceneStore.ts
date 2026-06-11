import { create } from 'zustand';
import type { SceneId } from '@/types';

interface SceneState {
  currentScene: SceneId;
  zoom: number;
  sampleTextOverrides?: {
    title?: string;
    subtitle?: string;
    body?: string;
    caption?: string;
  };

  setCurrentScene: (scene: SceneId) => void;
  setZoom: (zoom: number) => void;
  setSampleText: (text: Partial<{ title: string; subtitle: string; body: string; caption: string }>) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  currentScene: 'poster',
  zoom: 1,

  setCurrentScene: (scene) => set({ currentScene: scene }),
  setZoom: (zoom) => set({ zoom: Math.max(0.25, Math.min(3, zoom)) }),
  setSampleText: (text) =>
    set((state) => ({
      sampleTextOverrides: { ...state.sampleTextOverrides, ...text },
    })),
}));
