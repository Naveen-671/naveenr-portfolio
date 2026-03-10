import { create } from 'zustand';

interface ThreeDModeState {
  enabled: boolean;
  toggle: () => void;
}

const getInitial = (): boolean => {
  try {
    const stored = localStorage.getItem('3d-mode');
    if (stored !== null) return stored === 'true';
  } catch {
    // Ignore localStorage errors
  }
  // Default: enabled on desktop, disabled on mobile
  return typeof window !== 'undefined' && window.innerWidth >= 768;
};

export const use3DMode = create<ThreeDModeState>((set) => ({
  enabled: getInitial(),
  toggle: () =>
    set((state) => {
      const next = !state.enabled;
      try {
        localStorage.setItem('3d-mode', String(next));
      } catch {
        // Ignore localStorage errors
      }
      return { enabled: next };
    }),
}));
