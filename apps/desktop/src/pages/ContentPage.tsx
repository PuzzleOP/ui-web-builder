import { AssetManagerPanel, ContentImportPanel } from '../features/content';

function ContentPage(): JSX.Element {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="space-y-2">
        <h2 className="text-heading font-semibold">Content & Assets</h2>
        <p className="text-caption text-neutral-300">
          JSON ingest, logo uploads, and photo management tooling will be implemented in Phase 5.
          These panels establish structure for upcoming workflows.
        </p>
      </header>
      <ContentImportPanel />
      <AssetManagerPanel />
    </section>
  );
}

export default ContentPage;
