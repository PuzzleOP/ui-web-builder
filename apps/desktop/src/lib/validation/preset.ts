import { z } from 'zod';

import { designControlsSchema } from './design';

export const presetSaveSchema = z.object({
  id: z
    .string()
    .min(1, 'Provide a preset id')
    .max(60)
    .regex(/^[a-z0-9-]+$/i, 'Use alphanumeric characters or dashes'),
  name: z.string().max(80).optional(),
  description: z.string().max(240).optional()
});

export type PresetSaveSchema = typeof presetSaveSchema;
export type PresetSaveValues = z.infer<typeof presetSaveSchema>;

export const presetDataSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  design: designControlsSchema,
  animation: z.object({
    selected: z.array(
      z.object({
        id: z.string(),
        intensity: z.number(),
        overrides: z.record(z.any()).optional()
      })
    )
  })
});

export type PresetDataSchema = typeof presetDataSchema;
export type PresetDataValues = z.infer<typeof presetDataSchema>;
