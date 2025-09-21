import { AnimationCatalogPanel, SelectedAnimationsPanel } from '../features/animations';

function AnimationsPage(): JSX.Element {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="space-y-2">
        <h2 className="text-heading font-semibold">Animations Catalog</h2>
        <p className="text-caption text-neutral-300">
          Users will browse curated animation presets, adjust intensity, and preview motion clips on
          this screen during Phase 6.
        </p>
      </header>
      <AnimationCatalogPanel />
      <SelectedAnimationsPanel />
    </section>
  );
}

export default AnimationsPage;
