import { z } from 'zod';

export const aiRunSchema = z.object({
  model: z.enum(['claude', 'codex']),
  prompt: z.string().min(5, 'Prompt is too short'),
  spec: z.record(z.any()).optional()
});

export type AiRunSchema = typeof aiRunSchema;
export type AiRunValues = z.infer<typeof aiRunSchema>;
