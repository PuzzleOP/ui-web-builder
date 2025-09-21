import { getInvoke } from './client';

export type PresetSummary = {
  id: string;
  name?: string | null;
  description?: string | null;
  path: string;
  createdAt?: string | null;
  updatedAt?: string | null;
};

export type SavePresetPayload = {
  id: string;
  data: Record<string, unknown>;
};

const warnNoTauri = () => {
  console.warn('Preset operation skipped: Tauri invoke unavailable');
};

export const listPresets = async (): Promise<PresetSummary[]> => {
  const invoke = getInvoke();
  if (!invoke) {
    warnNoTauri();
    return [];
  }

  return invoke<PresetSummary[]>('list_presets');
};

export const loadPreset = async <T = Record<string, unknown>>(id: string): Promise<T | null> => {
  const invoke = getInvoke();
  if (!invoke) {
    warnNoTauri();
    return null;
  }

  try {
    return await invoke<T>('load_preset', { id });
  } catch (error) {
    console.error('Failed to load preset', error);
    return null;
  }
};

export const savePreset = async (payload: SavePresetPayload): Promise<PresetSummary | null> => {
  const invoke = getInvoke();
  if (!invoke) {
    warnNoTauri();
    return null;
  }

  try {
    return await invoke<PresetSummary>('save_preset', { payload });
  } catch (error) {
    console.error('Failed to save preset', error);
    return null;
  }
};

export const deletePreset = async (id: string): Promise<boolean> => {
  const invoke = getInvoke();
  if (!invoke) {
    warnNoTauri();
    return false;
  }

  try {
    await invoke<void>('delete_preset', { id });
    return true;
  } catch (error) {
    console.error('Failed to delete preset', error);
    return false;
  }
};
