import PanelShell from '../../components/PanelShell';
import { useAppStore } from '../../store';

function SelectedAnimationsPanel(): JSX.Element {
  const { selected, maxSelections } = useAppStore((state) => state.animation);

  return (
    <PanelShell
      title="Selected Animations"
      description="Overview of animations applied to the current project with intensity controls."
    >
      {selected.length === 0 ? (
        <p className="text-sm text-neutral-300">No animations selected yet.</p>
      ) : (
        <ul className="space-y-3 text-sm text-neutral-200">
          {selected.map((animation) => (
            <li key={animation.id} className="flex items-center justify-between rounded-md border border-border bg-background/60 p-3">
              <span className="font-medium text-neutral-100">{animation.id}</span>
              <span className="text-xs text-neutral-400">Intensity: {animation.intensity}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-neutral-400">Limit: {maxSelections} animations per project.</p>
    </PanelShell>
  );
}

export default SelectedAnimationsPanel;
