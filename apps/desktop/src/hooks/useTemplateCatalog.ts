import { useEffect, useMemo, useState } from 'react';

import { listTemplates, type TemplateSummary } from '../lib/tauri/templates';

type Status = 'idle' | 'loading' | 'success' | 'error';

type State = {
  status: Status;
  templates: TemplateSummary[];
  error: string | null;
  refresh: () => Promise<void>;
};

export const useTemplateCatalog = (searchOptions?: Parameters<typeof listTemplates>[0]): State => {
  const [status, setStatus] = useState<Status>('idle');
  const [templates, setTemplates] = useState<TemplateSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  const refresh = useMemo(
    () =>
      async () => {
        setStatus('loading');
        setError(null);

        try {
          const response = await listTemplates(searchOptions);
          setTemplates(response);
          setStatus('success');
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          setError(message);
          setStatus('error');
        }
      },
    [searchOptions]
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { status, templates, error, refresh };
};
