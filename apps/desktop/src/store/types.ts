export type ProjectMetadata = {
  projectName: string;
  workspacePath: string | null;
  templateId: string | null;
  templateName: string | null;
  templatePath: string | null;
  templateMetaPath: string | null;
  templateTags: string[];
  presetId: string | null;
  recentlyOpened: Array<{
    name: string;
    path: string;
    lastOpenedAt: string;
  }>;
  createdAt: string | null;
};

export type ColorPalette = {
  primary: string;
  secondary: string;
  accent: string;
  neutral: string;
};

export type DesignControls = {
  complexity: number;
  effectsDensity: number;
  staticness: number;
  modernity: number;
  minimalism: number;
  typographyScale: number;
  radiusScale: number;
  palette: ColorPalette;
};

export type ContentData = {
  dataPath: string | null;
  schemaId: string | null;
  validationErrors: string[];
  lastImportedAt: string | null;
};

export type AssetStatus = 'pending' | 'ready' | 'error';

export type AssetRecord = {
  id: string;
  fileName: string;
  absolutePath: string;
  type: 'logo' | 'image';
  sizeBytes: number;
  altText?: string;
  status: AssetStatus;
};

export type NewAssetPayload = Omit<AssetRecord, 'id' | 'status'> & Partial<Pick<AssetRecord, 'id' | 'status'>>;

export type ContentSliceState = {
  content: ContentData;
  assets: AssetRecord[];
};

export type AnimationSelection = {
  id: string;
  intensity: number;
  overrides?: Record<string, unknown>;
};

export type AiModelId = 'claude' | 'codex' | null;

export type AiHistoryEntry = {
  id: string;
  model: AiModelId;
  prompt: string;
  specSnapshot: Record<string, unknown> | null;
  startedAt: string;
  completedAt: string | null;
  status: 'success' | 'error' | 'cancelled';
  notes?: string;
};

export type ProjectSlice = {
  project: ProjectMetadata;
  setProjectMetadata: (payload: Partial<ProjectMetadata>) => void;
  selectTemplate: (payload: {
    id: string;
    name?: string | null;
    path: string;
    metaPath: string;
    tags: string[];
  }) => void;
  initializeProject: (payload: { projectName: string; workspacePath: string }) => void;
  addRecentProject: (project: { name: string; path: string; openedAt?: Date }) => void;
  resetProject: () => void;
};

export type DesignSlice = {
  design: DesignControls;
  setDesignControl: (
    key: keyof Omit<DesignControls, 'palette'>,
    value: number
  ) => void;
  setPaletteColor: (key: keyof ColorPalette, hex: string) => void;
  hydrateDesign: (next: DesignControls) => void;
  resetDesign: () => void;
};

export type ContentSlice = {
  contentState: ContentSliceState;
  setContentData: (payload: Partial<ContentData>) => void;
  addAsset: (asset: NewAssetPayload) => void;
  updateAssetStatus: (id: string, status: AssetStatus, details?: Partial<AssetRecord>) => void;
  removeAsset: (id: string) => void;
  resetContent: () => void;
};

export type AnimationSlice = {
  animation: {
    selected: AnimationSelection[];
    maxSelections: number;
  };
  selectAnimation: (selection: AnimationSelection) => void;
  removeAnimation: (id: string) => void;
  updateAnimationIntensity: (id: string, intensity: number) => void;
  setAnimations: (selected: AnimationSelection[]) => void;
  clearAnimations: () => void;
};

export type AiSlice = {
  ai: {
    selectedModel: AiModelId;
    promptDraft: string;
    history: AiHistoryEntry[];
  };
  setSelectedModel: (model: AiModelId) => void;
  setPromptDraft: (value: string) => void;
  logAiRun: (entry: AiHistoryEntry) => void;
  resetPrompt: () => void;
};

export type Preferences = {
  theme: 'dark' | 'light' | 'system';
  autoApplyDiffs: boolean;
  autoStartDevServer: boolean;
};

export type PreferencesSlice = {
  preferences: Preferences;
  setPreference: <K extends keyof Preferences>(key: K, value: Preferences[K]) => void;
};

export type AppState = ProjectSlice &
  DesignSlice &
  ContentSlice &
  AnimationSlice &
  AiSlice &
  PreferencesSlice;
