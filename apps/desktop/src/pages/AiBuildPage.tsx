import { BuildPipelinePanel, DiffReviewPanel, PromptPanel } from '../features/ai';

function AiBuildPage(): JSX.Element {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <header className="space-y-2">
        <h2 className="text-heading font-semibold">AI & Build Workflow</h2>
        <p className="text-caption text-neutral-300">
          Prompt composer, diff viewer, build controls, and log streaming will converge here as we
          execute Phases 7 and 9.
        </p>
      </header>
      <PromptPanel />
      <DiffReviewPanel />
      <BuildPipelinePanel />
    </section>
  );
}

export default AiBuildPage;
