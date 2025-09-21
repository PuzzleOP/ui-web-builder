import { useMemo, useState } from 'react';

import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';
import { Form } from '../../components/forms';
import { useZodForm } from '../../lib/forms';
import {
  presetDataSchema,
  presetSaveSchema,
  type PresetDataValues,
  type PresetSaveValues
} from '../../lib/validation';
import { usePresets } from '../../hooks/usePresets';
import { useAppStore } from '../../store';

function PresetLibraryPanel(): JSX.Element {
  const { presets, status, error, deletePreset, savePreset, loadPreset } = usePresets();
  const design = useAppStore((state) => state.design);
  const hydrateDesign = useAppStore((state) => state.hydrateDesign);
  const animationState = useAppStore((state) => state.animation);
  const setAnimations = useAppStore((state) => state.setAnimations);

  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);

  const form = useZodForm(presetSaveSchema, {
    defaultValues: {
      id: '',
      name: '',
      description: ''
    }
  });

  const { register, handleSubmit, reset, formState } = form;

  const sortedPresets = useMemo(
    () => presets.slice().sort((a, b) => a.id.localeCompare(b.id)),
    [presets]
  );

  const onSave = async (values: PresetSaveValues) => {
    const payload = {
      id: values.id,
      data: {
        name: values.name,
        description: values.description,
        design,
        animation: { selected: animationState.selected }
      }
    };

    const success = await savePreset(payload);
    if (success) {
      reset({ id: '', name: '', description: '' });
    }
  };

  const applyPreset = async (id: string) => {
    const data = await loadPreset<Record<string, unknown>>(id);
    if (!data) {
      return;
    }

    const parsed = presetDataSchema.safeParse(data);
    if (!parsed.success) {
      console.error('Preset failed validation', parsed.error);
      return;
    }

    const preset: PresetDataValues = parsed.data;
    hydrateDesign(preset.design);
    setAnimations(preset.animation.selected);
    setSelectedPresetId(id);
  };

  const removePreset = async (id: string) => {
    await deletePreset(id);
    if (selectedPresetId === id) {
      setSelectedPresetId(null);
    }
  };

  return (
    <PanelShell
      title="Preset Library"
      description="Save and reuse design configurations across projects. Presets are stored under ~/.ai-web-builder/presets."
      footer="Supports CRUD operations (Task 20). Future tasks will add import/export UI and shareable presets."
    >
      <div className="grid gap-6">
        <Form form={form} onSubmit={handleSubmit(onSave)} className="grid gap-4 rounded-md border border-border bg-background/50 p-4">
          <div className="grid gap-2 md:grid-cols-3 md:items-center">
            <label className="flex flex-col text-xs font-medium uppercase tracking-wide text-neutral-400">
              Preset ID
              <input
                type="text"
                className="mt-1 rounded-md border border-border bg-background/80 px-3 py-2 text-sm text-neutral-100 focus:border-brand focus:outline-none"
                placeholder="e.g. cafe-summer"
                {...register('id')}
              />
            </label>
            <label className="flex flex-col text-xs font-medium uppercase tracking-wide text-neutral-400">
              Name
              <input
                type="text"
                className="mt-1 rounded-md border border-border bg-background/80 px-3 py-2 text-sm text-neutral-100 focus:border-brand focus:outline-none"
                placeholder="Optional name"
                {...register('name')}
              />
            </label>
            <label className="flex flex-col text-xs font-medium uppercase tracking-wide text-neutral-400 md:col-span-1">
              Description
              <input
                type="text"
                className="mt-1 rounded-md border border-border bg-background/80 px-3 py-2 text-sm text-neutral-100 focus:border-brand focus:outline-none"
                placeholder="Short summary"
                {...register('description')}
              />
            </label>
          </div>
          {formState.errors?.id ? (
            <p className="text-xs text-amber-400">{formState.errors.id.message}</p>
          ) : null}
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-brand px-4 py-2 text-xs font-semibold text-brand-foreground disabled:opacity-60"
              disabled={!formState.isValid || formState.isSubmitting}
            >
              Save preset
            </button>
          </div>
        </Form>

        {status === 'loading' ? (
          <EmptyState title="Loading presets" description="Reading preset directory..." />
        ) : null}

        {status === 'error' ? (
          <EmptyState
            title="Failed to load presets"
            description={error ?? 'Unknown error'}
            action={<span className="text-xs text-neutral-400">Check preset directory permissions.</span>}
          />
        ) : null}

        {status === 'ready' && sortedPresets.length === 0 ? (
          <EmptyState
            title="No presets saved"
            description="Create a preset from current design settings to reuse across projects."
          />
        ) : null}

        {sortedPresets.length > 0 ? (
          <ul className="grid gap-3">
            {sortedPresets.map((preset) => (
              <li
                key={preset.id}
                className={`flex flex-col gap-2 rounded-md border px-4 py-3 text-sm text-neutral-200 ${selectedPresetId === preset.id ? 'border-brand bg-brand-subtle' : 'border-border bg-background/50'}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-neutral-100">{preset.name ?? preset.id}</p>
                    <p className="text-xs text-neutral-400">{preset.description ?? preset.path}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="rounded-md border border-border px-3 py-1 text-xs text-neutral-300 hover:bg-surface-200/50"
                      onClick={() => applyPreset(preset.id)}
                    >
                      Apply
                    </button>
                    <button
                      type="button"
                      className="rounded-md border border-border px-3 py-1 text-xs text-neutral-300 hover:bg-surface-200/50"
                      onClick={() => removePreset(preset.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                {preset.updatedAt ? (
                  <span className="text-xs text-neutral-400">Updated {preset.updatedAt}</span>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </PanelShell>
  );
}

export default PresetLibraryPanel;
