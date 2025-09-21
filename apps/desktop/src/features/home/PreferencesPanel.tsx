import PanelShell from '../../components/PanelShell';
import { useAppStore } from '../../store';

const themes: Array<{ value: 'dark' | 'light' | 'system'; label: string }> = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' }
];

function PreferencesPanel(): JSX.Element {
  const preferences = useAppStore((state) => state.preferences);
  const setPreference = useAppStore((state) => state.setPreference);

  return (
    <PanelShell
      title="App Preferences"
      description="Stored locally via Zustand persistence. Configures UI defaults and automation toggles."
      footer="Connects to Task 16 (persistence) and future settings dialogs."
    >
      <div className="space-y-4 text-sm text-neutral-200">
        <div className="space-y-2">
          <p className="text-caption text-neutral-400">Theme</p>
          <div className="flex gap-2">
            {themes.map((theme) => (
              <button
                key={theme.value}
                type="button"
                className={`rounded-md border px-3 py-1 text-xs font-medium transition-colors ${preferences.theme === theme.value ? 'border-brand bg-brand text-brand-foreground' : 'border-border text-neutral-300 hover:bg-surface-200/50'}`}
                onClick={() => setPreference('theme', theme.value)}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="h-4 w-4 accent-brand"
            checked={preferences.autoApplyDiffs}
            onChange={(event) => setPreference('autoApplyDiffs', event.target.checked)}
          />
          <span className="text-sm text-neutral-300">Auto-apply AI diffs (skip manual review)</span>
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="h-4 w-4 accent-brand"
            checked={preferences.autoStartDevServer}
            onChange={(event) => setPreference('autoStartDevServer', event.target.checked)}
          />
          <span className="text-sm text-neutral-300">Auto-start dev server after project creation</span>
        </label>
      </div>
    </PanelShell>
  );
}

export default PreferencesPanel;
