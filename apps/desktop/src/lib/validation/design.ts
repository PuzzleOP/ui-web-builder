import { z } from 'zod';

const hexColorRegex = /^#(?:[0-9a-fA-F]{3}){1,2}$/;

export const designControlsSchema = z.object({
  complexity: z.number().min(0).max(100),
  effectsDensity: z.number().min(0).max(100),
  staticness: z.number().min(0).max(100),
  modernity: z.number().min(0).max(100),
  minimalism: z.number().min(0).max(100),
  typographyScale: z.number().min(0.8).max(1.4),
  radiusScale: z.number().min(0.6).max(1.6),
  palette: z.object({
    primary: z.string().regex(hexColorRegex, 'Invalid hex color value'),
    secondary: z.string().regex(hexColorRegex, 'Invalid hex color value'),
    accent: z.string().regex(hexColorRegex, 'Invalid hex color value'),
    neutral: z.string().regex(hexColorRegex, 'Invalid hex color value')
  })
});

export type DesignControlsSchema = typeof designControlsSchema;
export type DesignControlsValues = z.infer<typeof designControlsSchema>;
