import EmptyState from '../../components/EmptyState';
import PanelShell from '../../components/PanelShell';
import { useAppStore } from '../../store';

function AssetManagerPanel(): JSX.Element {
  const assets = useAppStore((state) => state.contentState.assets);

  return (
    <PanelShell
      title="Asset Library"
      description="Manage logos and photo galleries linked to the spec. Max 20 assets per project."
      footer="Upcoming: Task 29 (media intake), Task 31 (asset management UI)."
    >
      {assets.length === 0 ? (
        <EmptyState
          title="No assets yet"
          description="Upload logos and photos to see them listed here with validation status."
        />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {assets.map((asset) => (
            <li key={asset.id} className="rounded-md border border-border bg-background/50 p-3">
              <p className="text-body font-medium text-neutral-100">{asset.fileName}</p>
              <p className="text-xs text-neutral-400">{asset.absolutePath}</p>
              <p className="text-xs text-neutral-400">Size: {(asset.sizeBytes / 1024).toFixed(1)} KB</p>
              <p className="text-xs text-neutral-400">Status: {asset.status}</p>
            </li>
          ))}
        </ul>
      )}
    </PanelShell>
  );
}

export default AssetManagerPanel;
