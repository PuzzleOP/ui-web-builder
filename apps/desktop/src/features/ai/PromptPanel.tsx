import PanelShell from '../../components/PanelShell';
import { useAppStore } from '../../store';

function PromptPanel(): JSX.Element {
  const ai = useAppStore((state) => state.ai);

  return (
    <PanelShell
      title="Prompt Builder"
      description="Select an AI model, craft prompts, and submit runs with spec context."
      footer="Upcoming: Task 38 (prompt composer), Task 37 (CLI availability)."
    >
      <div className="space-y-3 text-sm text-neutral-200">
        <p>
          <span className="font-medium text-neutral-100">Selected model:</span>{' '}
          {ai.selectedModel ?? 'None'}
        </p>
        <p className="text-xs text-neutral-400">
          Prompt draft characters: {ai.promptDraft.length}
        </p>
        <p className="text-xs text-neutral-400">History entries: {ai.history.length}</p>
      </div>
    </PanelShell>
  );
}

export default PromptPanel;
