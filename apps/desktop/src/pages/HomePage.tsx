import {
  TemplateGalleryPanel,
  PresetLibraryPanel,
  NewProjectPanel,
  PreferencesPanel,
  RecentProjectsPanel
} from '../features/home';

function HomePage(): JSX.Element {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="space-y-2">
        <h2 className="text-heading font-semibold">Workspace Setup</h2>
        <p className="text-caption text-neutral-300">
          Browse template packs, configure defaults, manage presets, and track recent projects. Later
          phases wire these panels into the end-to-end project workflow.
        </p>
      </header>
      <TemplateGalleryPanel />
      <PresetLibraryPanel />
      <NewProjectPanel />
      <PreferencesPanel />
      <RecentProjectsPanel />
    </section>
  );
}

export default HomePage;
