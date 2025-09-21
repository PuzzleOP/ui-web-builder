import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';

function AnimationCatalogPanel(): JSX.Element {
  return (
    <PanelShell
      title="Animations Catalog"
      description="Browse curated animations, search by tags, and preview intensity before applying to the spec."
      footer="Upcoming: Task 32 (catalog data), Task 34 (selection UI), Task 35 (preview route)."
    >
      <EmptyState
        title="Catalog loading soon"
        description="Phase 6 will populate this list with selectable animation chips and preview thumbnails."
      />
    </PanelShell>
  );
}

export default AnimationCatalogPanel;
