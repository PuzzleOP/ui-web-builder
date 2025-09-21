import { useEffect } from 'react';

import Form from '../components/forms/Form';
import { useZodForm } from '../lib/forms';
import { designControlsSchema, type DesignControlsValues } from '../lib/validation';
import { useAppStore } from '../store';

const sliderFields: Array<keyof Omit<DesignControlsValues, 'palette'>> = [
  'complexity',
  'effectsDensity',
  'staticness',
  'modernity',
  'minimalism',
  'typographyScale',
  'radiusScale'
];

const sliderConfig: Record<keyof Omit<DesignControlsValues, 'palette'>, { min: number; max: number; step: number }> = {
  complexity: { min: 0, max: 100, step: 5 },
  effectsDensity: { min: 0, max: 100, step: 5 },
  staticness: { min: 0, max: 100, step: 5 },
  modernity: { min: 0, max: 100, step: 5 },
  minimalism: { min: 0, max: 100, step: 5 },
  typographyScale: { min: 0.8, max: 1.4, step: 0.05 },
  radiusScale: { min: 0.6, max: 1.6, step: 0.05 }
};

const paletteFields: Array<keyof DesignControlsValues['palette']> = [
  'primary',
  'secondary',
  'accent',
  'neutral'
];

function DesignPage(): JSX.Element {
  const design = useAppStore((state) => state.design);
  const setDesignControl = useAppStore((state) => state.setDesignControl);
  const setPaletteColor = useAppStore((state) => state.setPaletteColor);

  const form = useZodForm(designControlsSchema, {
    defaultValues: design
  });

  const {
    register,
    formState: { errors, isDirty, isValid },
    reset,
    watch
  } = form;

  useEffect(() => {
    reset(design, { keepDirty: false });
  }, [design, reset]);

  const handleSubmit = (values: DesignControlsValues) => {
    sliderFields.forEach((field) => {
      setDesignControl(field, values[field]);
    });

    paletteFields.forEach((field) => {
      setPaletteColor(field, values.palette[field]);
    });
  };

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="space-y-2">
        <h2 className="text-heading font-semibold">Design Controls</h2>
        <p className="text-caption text-neutral-300">
          Adjust sliders and palette tokens. Submitting the form syncs values with the global store
          and, in later phases, will rewrite `spec.json` and update live theming.
        </p>
      </header>

      <Form form={form} onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-5 rounded-lg border border-border bg-surface-100/80 p-panel shadow-panel">
          <h3 className="text-subheading font-semibold text-neutral-50">Visual Density</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {sliderFields.map((field) => {
              const config = sliderConfig[field];
              const currentValue = watch(field);

              return (
                <label key={field} className="flex flex-col gap-2 text-sm text-neutral-200">
                  <span className="font-medium capitalize">{field.replace(/([A-Z])/g, ' $1')}</span>
                  <input
                    type="range"
                    min={config.min}
                    max={config.max}
                    step={config.step}
                    {...register(field, {
                      valueAsNumber: true
                    })}
                  />
                  <span className="text-xs text-neutral-400">
                    {errors[field]?.message ? String(errors[field]?.message) : `Current: ${currentValue}`}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 rounded-lg border border-border bg-surface-100/80 p-panel shadow-panel">
          <h3 className="text-subheading font-semibold text-neutral-50">Color Palette</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {paletteFields.map((field) => (
              <label key={field} className="flex items-center justify-between gap-4 text-sm text-neutral-200">
                <span className="font-medium capitalize">{field}</span>
                <input
                  type="color"
                  className="h-10 w-16 cursor-pointer rounded border border-border bg-background"
                  {...register(`palette.${field}`)}
                />
                <span className="text-xs text-neutral-400">
                  {errors.palette?.[field]?.message
                    ? String(errors.palette?.[field]?.message)
                    : watch(`palette.${field}`)}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            className="rounded-md border border-border px-4 py-2 text-sm text-neutral-300 hover:bg-surface-200/50"
            onClick={() => reset(design)}
          >
            Reset changes
          </button>
          <button
            type="submit"
            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground disabled:cursor-not-allowed disabled:opacity-60"
            disabled={!isDirty || !isValid}
          >
            Save controls
          </button>
        </div>
      </Form>
    </section>
  );
}

export default DesignPage;
