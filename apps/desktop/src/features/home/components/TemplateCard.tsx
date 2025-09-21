import type { TemplateSummary } from '../../../lib/tauri/templates';

export type TemplateCardProps = {
  template: TemplateSummary;
  onSelect?: (template: TemplateSummary) => void;
};

const fallbackId = (path: string) => path.split('/').pop() ?? path;

function TemplateCard({ template, onSelect }: TemplateCardProps): JSX.Element {
  const { id, name, tags, version, path, isValid, errors } = template;
  const displayName = name ?? fallbackId(path);
  const displayId = id ?? path;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(template)}
      className="flex h-full flex-col justify-between gap-3 rounded-lg border border-border bg-background/60 p-4 text-left transition-colors hover:border-brand hover:bg-surface-200/40"
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-neutral-100">{displayName}</p>
            <p className="text-xs text-neutral-400">{displayId}</p>
          </div>
          <span className="rounded-full border border-border px-2 py-0.5 text-xs text-neutral-300">
            {version ?? '0.0.0'}
          </span>
        </div>
        <p className="text-[13px] text-neutral-300">{template.description ?? 'Template description unavailable.'}</p>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-brand-subtle px-2 py-0.5 text-[11px] uppercase tracking-wide text-brand-foreground"
            >
              {tag}
            </span>
          ))}
          {tags.length > 4 ? (
            <span className="text-[11px] text-neutral-400">+{tags.length - 4} more</span>
          ) : null}
        </div>
      </div>

      <div className="text-xs text-neutral-400">
        <p className="truncate">Path: {path}</p>
        <p className={isValid ? 'text-emerald-400' : 'text-amber-400'}>
          {isValid ? 'Metadata valid' : `Warnings: ${errors.join('; ') || 'Unknown error'}`}
        </p>
      </div>
    </button>
  );
}

export default TemplateCard;
