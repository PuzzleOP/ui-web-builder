import { type ReactNode } from 'react';

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
};

function EmptyState({ title, description, icon, action }: EmptyStateProps): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-md border border-dashed border-border bg-muted/40 p-8 text-center text-sm text-neutral-300">
      {icon ? <div className="text-3xl">{icon}</div> : null}
      <div className="space-y-1">
        <h4 className="text-body font-medium text-neutral-100">{title}</h4>
        <p className="text-caption text-neutral-400">{description}</p>
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

export default EmptyState;
