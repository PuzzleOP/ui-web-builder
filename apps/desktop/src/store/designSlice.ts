import { StateCreator } from 'zustand';

import type { AppState, ColorPalette, DesignControls, DesignSlice } from './types';
import { clamp, hexNormalize } from './utils';

const createInitialPalette = (): ColorPalette => ({
  primary: '#7c3aed',
  secondary: '#10b981',
  accent: '#f59e0b',
  neutral: '#f8fafc'
});

const createInitialDesign = (): DesignControls => ({
  complexity: 40,
  effectsDensity: 35,
  staticness: 50,
  modernity: 75,
  minimalism: 60,
  typographyScale: 1,
  radiusScale: 1,
  palette: createInitialPalette()
});

const bounds: Record<keyof Omit<DesignControls, 'palette'>, [number, number]> = {
  complexity: [0, 100],
  effectsDensity: [0, 100],
  staticness: [0, 100],
  modernity: [0, 100],
  minimalism: [0, 100],
  typographyScale: [0.8, 1.4],
  radiusScale: [0.6, 1.6]
};

export const createDesignSlice: StateCreator<AppState, [], [], DesignSlice> = (set) => ({
  design: createInitialDesign(),
  setDesignControl: (key, value) =>
    set((state) => ({
      design: {
        ...state.design,
        [key]: clamp(value, ...bounds[key])
      }
    })),
  setPaletteColor: (key, hex) =>
    set((state) => ({
      design: {
        ...state.design,
        palette: {
          ...state.design.palette,
          [key]: hexNormalize(hex)
        }
      }
    })),
  hydrateDesign: (next) =>
    set(() => ({
      design: next
    })),
  resetDesign: () =>
    set(() => ({
      design: createInitialDesign()
    }))
});
