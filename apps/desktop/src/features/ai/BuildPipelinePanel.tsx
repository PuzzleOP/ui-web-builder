import PanelShell from '../../components/PanelShell';

function BuildPipelinePanel(): JSX.Element {
  return (
    <PanelShell
      title="Build & Export"
      description="Trigger dev server, production builds, and export artifacts while capturing logs."
      footer="Upcoming: Task 43 (dev server), Task 47 (build), Task 48 (export zip)."
    >
      <ul className="space-y-2 text-sm text-neutral-300">
        <li>• Start/stop dev server controls with log streaming.</li>
        <li>• Build status timeline with error surfacing.</li>
        <li>• Export hooks for deployment integrations.</li>
      </ul>
    </PanelShell>
  );
}

export default BuildPipelinePanel;
