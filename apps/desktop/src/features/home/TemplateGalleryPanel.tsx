import { useMemo, useState } from 'react';

import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';
import { useTemplateCatalog } from '../../hooks/useTemplateCatalog';
import type { TemplateSummary } from '../../lib/tauri/templates';
import TemplateCard from './components/TemplateCard';
import { useAppStore } from '../../store';

const filterTemplates = (templates: TemplateSummary[], query: string): TemplateSummary[] => {
  if (!query.trim()) {
    return templates;
  }

  const lower = query.toLowerCase();
  return templates.filter((template) => {
    const haystack = [
      template.name ?? '',
      template.id ?? '',
      template.description ?? '',
      template.tags.join(' ')
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(lower);
  });
};

function TemplateGalleryPanel(): JSX.Element {
  const { status, templates, error, refresh } = useTemplateCatalog();
  const [search, setSearch] = useState('');
  const selectTemplate = useAppStore((state) => state.selectTemplate);
  const selectedTemplateId = useAppStore((state) => state.project.templateId);

  const filtered = useMemo(() => filterTemplates(templates, search), [templates, search]);

  const handleSelect = (template: TemplateSummary) => {
    if (!template.id) {
      console.warn('Template missing id, cannot select', template);
      return;
    }

    selectTemplate({
      id: template.id,
      name: template.name ?? null,
      path: template.path,
      metaPath: template.metaPath,
      tags: template.tags
    });
  };

  return (
    <PanelShell
      title="Template Library"
      description="Browse installed template packs. Filter by tags or keywords to find the right starting point."
      footer="Integrates with Tauri loader (Task 18) and feeds project initialization flow (Task 21)."
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <input
            type="search"
            placeholder="Search templates by name, tag, or description"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-md border border-border bg-background/60 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-brand focus:outline-none md:max-w-sm"
          />
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs font-medium text-neutral-300 hover:bg-surface-200/50"
            onClick={() => refresh()}
          >
            Refresh
          </button>
        </div>

        {status === 'loading' ? (
          <EmptyState title="Loading templates" description="Scanning template directories..." />
        ) : null}

        {status === 'error' ? (
          <EmptyState
            title="Failed to load templates"
            description={error ?? 'Unknown error'}
            action={
              <button
                type="button"
                className="rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-brand-foreground"
                onClick={() => refresh()}
              >
                Retry
              </button>
            }
          />
        ) : null}

        {status === 'success' && filtered.length === 0 ? (
          <EmptyState
            title={search ? 'No templates match the search' : 'No templates found'}
            description={
              search
                ? 'Try updating the search keywords or clearing the filter to see all templates.'
                : 'Add template packs to the configured directories to populate the gallery.'
            }
          />
        ) : null}

        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((template) => (
              <TemplateCard
                key={template.metaPath}
                template={template}
                onSelect={handleSelect}
                isSelected={selectedTemplateId === template.id}
              />
            ))}
          </div>
        ) : null}
      </div>
    </PanelShell>
  );
}

export default TemplateGalleryPanel;
