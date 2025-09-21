import { useState } from 'react';

import PanelShell from '../../components/PanelShell';
import { Form } from '../../components/forms';
import { useZodForm } from '../../lib/forms';
import { ensureTemplate } from '../../lib/tauri/templates';
import { projectInitSchema, type ProjectInitValues } from '../../lib/validation';
import { useAppStore } from '../../store';

function NewProjectPanel(): JSX.Element {
  const project = useAppStore((state) => state.project);
  const initializeProject = useAppStore((state) => state.initializeProject);
  const setProjectMetadata = useAppStore((state) => state.setProjectMetadata);

  const [status, setStatus] = useState<'idle' | 'working' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const form = useZodForm(projectInitSchema, {
    defaultValues: {
      projectName: project.projectName,
      workspacePath: project.workspacePath ?? ''
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = form;

  const templateSelected = Boolean(project.templateId);

  const onSubmit = async (values: ProjectInitValues) => {
    if (!project.templateId) {
      setStatus('error');
      setMessage('Select a template before creating a project.');
      return;
    }

    setStatus('working');
    setMessage(null);

    const result = await ensureTemplate({ templateId: project.templateId });

    if (!result) {
      setStatus('error');
      setMessage('Template verification failed. Check metadata or template paths.');
      return;
    }

    setProjectMetadata({
      projectName: values.projectName,
      workspacePath: values.workspacePath,
      templateName: result.name ?? project.templateName,
      templatePath: result.path,
      templateMetaPath: result.metaPath,
      templateTags: result.tags
    });

    initializeProject({
      projectName: values.projectName,
      workspacePath: values.workspacePath
    });

    setStatus('success');
    setMessage('Project initialized. Proceed to presets or AI workflow.');
  };

  return (
    <PanelShell
      title="Project Initialization"
      description="Name your project, choose a workspace directory, and verify the selected template exists."
      footer="Task 21 wires template selection into project metadata. Future tasks will copy template files and open folder dialogs."
    >
      <div className="grid gap-4">
        <div className="rounded-md border border-border bg-background/50 p-4 text-sm text-neutral-200">
          <p>
            <span className="font-semibold text-neutral-100">Selected template:</span>{' '}
            {project.templateId ? (
              <span>
                {project.templateName ?? project.templateId}{' '}
                <span className="text-xs text-neutral-400">({project.templateId})</span>
              </span>
            ) : (
              <span className="text-neutral-400">None selected</span>
            )}
          </p>
          {project.templateTags.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2 text-[11px] uppercase tracking-wide text-neutral-400">
              {project.templateTags.map((tag) => (
                <span key={tag} className="rounded-full border border-border px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <Form form={form} onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
          <label className="flex flex-col gap-1 text-sm text-neutral-200">
            Project name
            <input
              type="text"
              placeholder="e.g. aurora-cafe"
              className="rounded-md border border-border bg-background/70 px-3 py-2 text-sm text-neutral-100 focus:border-brand focus:outline-none"
              {...register('projectName')}
            />
            {errors.projectName ? (
              <span className="text-xs text-amber-400">{errors.projectName.message}</span>
            ) : null}
          </label>

          <label className="flex flex-col gap-1 text-sm text-neutral-200">
            Workspace path
            <input
              type="text"
              placeholder="/Users/me/sites/aurora-cafe"
              className="rounded-md border border-border bg-background/70 px-3 py-2 text-sm text-neutral-100 focus:border-brand focus:outline-none"
              {...register('workspacePath')}
            />
            {errors.workspacePath ? (
              <span className="text-xs text-amber-400">{errors.workspacePath.message}</span>
            ) : null}
            <span className="text-xs text-neutral-500">Directory will be created during template bootstrap.</span>
          </label>

          <div className="flex items-center justify-end gap-3">
            <button
              type="submit"
              className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground disabled:opacity-50"
              disabled={!templateSelected || !isValid || status === 'working'}
            >
              {status === 'working' ? 'Verifying...' : 'Create project'}
            </button>
          </div>
        </Form>

        {message ? (
          <div
            className={`rounded-md border px-3 py-2 text-xs ${
              status === 'success'
                ? 'border-emerald-500 text-emerald-400'
                : status === 'error'
                  ? 'border-amber-500 text-amber-400'
                  : 'border-border text-neutral-300'
            }`}
          >
            {message}
          </div>
        ) : null}
      </div>
    </PanelShell>
  );
}

export default NewProjectPanel;
