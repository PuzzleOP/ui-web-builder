import { z } from 'zod';

export const assetSchema = z.object({
  fileName: z.string().min(1),
  absolutePath: z.string().min(1),
  type: z.enum(['logo', 'image']),
  sizeBytes: z.number().int().nonnegative(),
  altText: z.string().max(240).optional()
});

export const contentImportSchema = z.object({
  dataPath: z.string().min(1, 'Provide a JSON data file path'),
  schemaId: z.string().min(1).optional(),
  assets: z.array(assetSchema).max(20)
});

export type ContentImportSchema = typeof contentImportSchema;
export type ContentImportValues = z.infer<typeof contentImportSchema>;
