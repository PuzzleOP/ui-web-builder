import { type ReactNode } from 'react';

export type PanelShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
};

function PanelShell({ title, description, children, footer }: PanelShellProps): JSX.Element {
  return (
    <section className="grid gap-4 rounded-lg border border-border bg-surface-100/80 p-panel shadow-panel">
      <header className="space-y-1">
        <h3 className="text-subheading font-semibold text-neutral-50">{title}</h3>
        {description ? <p className="text-caption text-neutral-300">{description}</p> : null}
      </header>
      <div className="text-body text-neutral-200">{children}</div>
      {footer ? <footer className="border-t border-border pt-4 text-caption text-neutral-400">{footer}</footer> : null}
    </section>
  );
}

export default PanelShell;
