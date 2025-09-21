import { StateCreator } from 'zustand';

import type { AppState, ProjectMetadata, ProjectSlice } from './types';

const createInitialProject = (): ProjectMetadata => ({
  projectName: '',
  workspacePath: null,
  templateId: null,
  templateName: null,
  templatePath: null,
  templateMetaPath: null,
  templateTags: [],
  presetId: null,
  recentlyOpened: [],
  createdAt: null
});

const MAX_RECENTS = 10;

export const createProjectSlice: StateCreator<AppState, [], [], ProjectSlice> = (set) => ({
  project: createInitialProject(),
  setProjectMetadata: (payload) =>
    set((state) => ({
      project: { ...state.project, ...payload }
    })),
  selectTemplate: ({ id, name, path, metaPath, tags }) =>
    set((state) => ({
      project: {
        ...state.project,
        templateId: id,
        templateName: name ?? state.project.templateName,
        templatePath: path,
        templateMetaPath: metaPath,
        templateTags: tags
      }
    })),
  initializeProject: ({ projectName, workspacePath }) =>
    set((state) => {
      const now = new Date();
      const entry = {
        name: projectName,
        path: workspacePath,
        lastOpenedAt: now.toISOString()
      };

      const deduped = state.project.recentlyOpened.filter((item) => item.path !== workspacePath);
      const history = [entry, ...deduped].slice(0, MAX_RECENTS);

      return {
        project: {
          ...state.project,
          projectName,
          workspacePath,
          createdAt: now.toISOString(),
          recentlyOpened: history
        }
      };
    }),
  addRecentProject: ({ name, path, openedAt = new Date() }) =>
    set((state) => {
      const deduped = state.project.recentlyOpened.filter((entry) => entry.path !== path);
      const nextHistory = [
        {
          name,
          path,
          lastOpenedAt: openedAt.toISOString()
        },
        ...deduped
      ].slice(0, MAX_RECENTS);

      return {
        project: {
          ...state.project,
          recentlyOpened: nextHistory
        }
      };
    }),
  resetProject: () =>
    set(() => ({
      project: createInitialProject()
    }))
});
