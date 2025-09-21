import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';
import { useAppStore } from '../../store';

function ContentImportPanel(): JSX.Element {
  const contentState = useAppStore((state) => state.contentState.content);

  return (
    <PanelShell
      title="Business Data Import"
      description="Validate structured JSON against template schemas and surface mapping status."
      footer="Upcoming: Task 28 (JSON pipeline), Task 26 (validation feedback)."
    >
      {contentState.dataPath ? (
        <div className="space-y-2 text-sm">
          <p>
            <span className="font-medium text-neutral-100">Data file:</span>{' '}
            <span className="text-neutral-300">{contentState.dataPath}</span>
          </p>
          <p className="text-xs text-neutral-400">
            Last imported at {contentState.lastImportedAt ?? 'pending'}
          </p>
        </div>
      ) : (
        <EmptyState
          title="Drop JSON to begin"
          description="Drag a JSON file here or use the upload button (coming in Task 28)."
        />
      )}
    </PanelShell>
  );
}

export default ContentImportPanel;
