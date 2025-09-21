import { StateCreator } from 'zustand';

import type { AiHistoryEntry, AiSlice, AppState } from './types';

const MAX_HISTORY = 50;

const createInitialAiState = () => ({
  selectedModel: null,
  promptDraft: '',
  history: [] as AiHistoryEntry[]
});

export const createAiSlice: StateCreator<AppState, [], [], AiSlice> = (set) => ({
  ai: createInitialAiState(),
  setSelectedModel: (model) =>
    set((state) => ({
      ai: {
        ...state.ai,
        selectedModel: model
      }
    })),
  setPromptDraft: (value) =>
    set((state) => ({
      ai: {
        ...state.ai,
        promptDraft: value
      }
    })),
  logAiRun: (entry) =>
    set((state) => {
      const existingIndex = state.ai.history.findIndex((item) => item.id === entry.id);

      let nextHistory: AiHistoryEntry[];

      if (existingIndex >= 0) {
        nextHistory = state.ai.history.map((item, index) => (index === existingIndex ? entry : item));
      } else {
        nextHistory = [entry, ...state.ai.history];
      }

      return {
        ai: {
          ...state.ai,
          history: nextHistory.slice(0, MAX_HISTORY)
        }
      };
    }),
  resetPrompt: () =>
    set((state) => ({
      ai: {
        ...state.ai,
        promptDraft: ''
      }
    }))
});
