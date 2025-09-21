import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';

function PreviewFramePanel(): JSX.Element {
  return (
    <PanelShell
      title="Live Preview"
      description="Embeds the running dev server or static export within the desktop shell."
      footer="Upcoming: Task 45 (preview UX), Task 44 (port detection)."
    >
      <EmptyState
        title="Preview inactive"
        description="Start the dev server to display the site preview inside this panel."
      />
    </PanelShell>
  );
}

export default PreviewFramePanel;
