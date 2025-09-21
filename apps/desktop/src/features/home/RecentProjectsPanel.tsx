import { useAppStore } from '../../store';
import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';

function RecentProjectsPanel(): JSX.Element {
  const recent = useAppStore((state) => state.project.recentlyOpened);

  return (
    <PanelShell
      title="Recent Projects"
      description="Quick access to the last ten workspaces opened in this machine."
    >
      {recent.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Once you create or open a workspace, it will appear here for one-click access."
        />
      ) : (
        <ul className="divide-y divide-border">
          {recent.map((item) => (
            <li key={item.path} className="flex items-center justify-between gap-3 py-2">
              <div className="flex flex-col">
                <span className="text-body font-medium text-neutral-100">{item.name}</span>
                <span className="text-xs text-neutral-400">{item.path}</span>
              </div>
              <span className="text-xs text-neutral-400">{new Date(item.lastOpenedAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      )}
    </PanelShell>
  );
}

export default RecentProjectsPanel;
