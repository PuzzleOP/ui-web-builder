import { DevServerStatusPanel, PreviewFramePanel } from '../features/preview';

function PreviewPage(): JSX.Element {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="space-y-2">
        <h2 className="text-heading font-semibold">Live Preview</h2>
        <p className="text-caption text-neutral-300">
          The embedded webview and reload controls will surface in this area once the dev server
          pipeline is implemented (Phase 8).
        </p>
      </header>
      <PreviewFramePanel />
      <DevServerStatusPanel />
    </section>
  );
}

export default PreviewPage;
