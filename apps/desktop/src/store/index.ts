import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AppState } from './types';
import { createAiSlice } from './aiSlice';
import { createAnimationSlice } from './animationSlice';
import { createContentSlice } from './contentSlice';
import { createDesignSlice } from './designSlice';
import { createPreferencesSlice } from './preferencesSlice';
import { createProjectSlice } from './projectSlice';
import { getStorage } from './persistStorage';

const STORAGE_KEY = 'ai-web-builder-store@v1';

export const useAppStore = create<AppState>()(
  persist(
    (set, get, store) => ({
      ...createProjectSlice(set, get, store),
      ...createPreferencesSlice(set, get, store),
      ...createDesignSlice(set, get, store),
      ...createContentSlice(set, get, store),
      ...createAnimationSlice(set, get, store),
      ...createAiSlice(set, get, store)
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => getStorage()),
      partialize: (state) => ({
        project: state.project,
        preferences: state.preferences,
        design: state.design,
        contentState: state.contentState,
        animation: state.animation,
        ai: {
          selectedModel: state.ai.selectedModel,
          promptDraft: state.ai.promptDraft,
          history: state.ai.history
        }
      })
    }
  )
);

export type { AppState } from './types';
