import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';

function DiffReviewPanel(): JSX.Element {
  return (
    <PanelShell
      title="Diff Review"
      description="Unified diff viewer will render AI-generated changes for approval before applying to disk."
      footer="Upcoming: Task 40 (diff viewer), Task 41 (patch apply logic)."
    >
      <EmptyState
        title="Diff viewer pending implementation"
        description="After running an AI command, reviewable diffs will appear here for per-file inspection."
      />
    </PanelShell>
  );
}

export default DiffReviewPanel;
