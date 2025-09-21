import { useCallback, useEffect, useState } from 'react';

import {
  deletePreset,
  listPresets,
  loadPreset,
  savePreset,
  type PresetSummary,
  type SavePresetPayload
} from '../lib/tauri/presets';

export type PresetState = {
  presets: PresetSummary[];
  status: 'idle' | 'loading' | 'ready' | 'error';
  error: string | null;
  refresh: () => Promise<void>;
  deletePreset: (id: string) => Promise<boolean>;
  savePreset: (payload: SavePresetPayload) => Promise<boolean>;
  loadPreset: <T = Record<string, unknown>>(id: string) => Promise<T | null>;
};

export const usePresets = (): PresetState => {
  const [presetsState, setPresets] = useState<PresetSummary[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setStatus('loading');
    setError(null);

    try {
      const data = await listPresets();
      setPresets(data);
      setStatus('ready');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to list presets');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const handleDelete = useCallback(async (id: string) => {
    const success = await deletePreset(id);
    if (success) {
      await refresh();
    }
    return success;
  }, [refresh]);

  const handleSave = useCallback(async (payload: SavePresetPayload) => {
    const summary = await savePreset(payload);
    if (summary) {
      await refresh();
      return true;
    }
    return false;
  }, [refresh]);

  return {
    presets: presetsState,
    status,
    error,
    refresh,
    deletePreset: handleDelete,
    savePreset: handleSave,
    loadPreset
  };
};
