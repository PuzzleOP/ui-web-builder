import { StateCreator } from 'zustand';

import type { AppState, Preferences, PreferencesSlice } from './types';

const createInitialPreferences = (): Preferences => ({
  theme: 'dark',
  autoApplyDiffs: false,
  autoStartDevServer: false
});

export const createPreferencesSlice: StateCreator<AppState, [], [], PreferencesSlice> = (set) => ({
  preferences: createInitialPreferences(),
  setPreference: (key, value) =>
    set((state) => ({
      preferences: {
        ...state.preferences,
        [key]: value
      }
    }))
});
