import { StateCreator } from 'zustand';

import type { AnimationSelection, AnimationSlice, AppState } from './types';
import { clamp } from './utils';

const MAX_ANIMATIONS = 15;

const createInitialAnimationState = () => ({
  selected: [] as AnimationSelection[],
  maxSelections: MAX_ANIMATIONS
});

export const createAnimationSlice: StateCreator<AppState, [], [], AnimationSlice> = (set) => ({
  animation: createInitialAnimationState(),
  selectAnimation: (selection) =>
    set((state) => {
      const exists = state.animation.selected.find((item) => item.id === selection.id);

      if (exists) {
        return {
          animation: {
            ...state.animation,
            selected: state.animation.selected.map((item) =>
              item.id === selection.id
                ? {
                    ...item,
                    ...selection
                  }
                : item
            )
          }
        };
      }

      if (state.animation.selected.length >= state.animation.maxSelections) {
        return {};
      }

      return {
        animation: {
          ...state.animation,
          selected: [
            {
              ...selection,
              intensity: clamp(selection.intensity, 0, 3)
            },
            ...state.animation.selected
          ]
        }
      };
    }),
  removeAnimation: (id) =>
    set((state) => ({
      animation: {
        ...state.animation,
        selected: state.animation.selected.filter((item) => item.id !== id)
      }
    })),
  updateAnimationIntensity: (id, intensity) =>
    set((state) => ({
      animation: {
        ...state.animation,
        selected: state.animation.selected.map((item) =>
          item.id === id
            ? {
                ...item,
                intensity: clamp(intensity, 0, 3)
              }
            : item
        )
      }
    })),
  setAnimations: (selected) =>
    set((state) => ({
      animation: {
        ...state.animation,
        selected: selected.slice(0, state.animation.maxSelections)
      }
    })),
  clearAnimations: () =>
    set(() => ({
      animation: createInitialAnimationState()
    }))
});
