import { getInvoke } from './client';

export type TemplateSummary = {
  id?: string | null;
  name?: string | null;
  version?: string | null;
  description?: string | null;
  tags: string[];
  path: string;
  metaPath: string;
  isValid: boolean;
  errors: string[];
  metadata?: Record<string, unknown> | null;
};

export type TemplateSearchOptions = {
  paths?: string[];
  includeSamples?: boolean;
};

export type EnsureTemplatePayload = {
  templateId: string;
  paths?: string[];
  includeSamples?: boolean;
};

export type EnsureTemplateResult = {
  template: TemplateSummary;
};

const FALLBACK_RESPONSE: TemplateSummary[] = [];

export const listTemplates = async (
  options?: TemplateSearchOptions
): Promise<TemplateSummary[]> => {
  const invoke = getInvoke();

  if (!invoke) {
    console.warn('Tauri context unavailable: returning empty template list');
    return FALLBACK_RESPONSE;
  }

  try {
    return await invoke<TemplateSummary[]>('list_templates', options ? { options } : undefined);
  } catch (error) {
    console.error('Failed to list templates', error);
    return FALLBACK_RESPONSE;
  }
};

export const ensureTemplate = async (payload: EnsureTemplatePayload): Promise<TemplateSummary | null> => {
  const invoke = getInvoke();
  if (!invoke) {
    console.warn('Tauri context unavailable: ensureTemplate noop');
    return null;
  }

  try {
    const result = await invoke<EnsureTemplateResult>('ensure_template', { payload });
    return result.template;
  } catch (error) {
    console.error('Failed to ensure template', error);
    return null;
  }
};
