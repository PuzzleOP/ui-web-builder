import { z } from 'zod';

export const projectMetadataSchema = z.object({
  projectName: z.string().min(1, 'Project name is required').max(80),
  workspacePath: z.string().min(1, 'Workspace path required'),
  templateId: z.string().min(1, 'Template is required'),
  presetId: z.string().nullable(),
  createdAt: z.string().datetime().nullable()
});

export type ProjectMetadataSchema = typeof projectMetadataSchema;
export type ProjectMetadataValues = z.infer<typeof projectMetadataSchema>;

export const projectInitSchema = z.object({
  projectName: z.string().min(1, 'Project name is required').max(80),
  workspacePath: z.string().min(1, 'Workspace path is required')
});

export type ProjectInitSchema = typeof projectInitSchema;
export type ProjectInitValues = z.infer<typeof projectInitSchema>;
