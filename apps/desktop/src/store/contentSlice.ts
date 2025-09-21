import { nanoid } from 'nanoid';
import { StateCreator } from 'zustand';

import type {
  AppState,
  AssetRecord,
  AssetStatus,
  ContentData,
  ContentSlice,
  ContentSliceState,
  NewAssetPayload
} from './types';

const MAX_ASSETS = 20;

const createInitialContentData = (): ContentData => ({
  dataPath: null,
  schemaId: null,
  validationErrors: [],
  lastImportedAt: null
});

const createInitialState = (): ContentSliceState => ({
  content: createInitialContentData(),
  assets: []
});

export const createContentSlice: StateCreator<AppState, [], [], ContentSlice> = (set) => ({
  contentState: createInitialState(),
  setContentData: (payload: Partial<ContentData>) =>
    set((state) => ({
      contentState: {
        ...state.contentState,
        content: {
          ...state.contentState.content,
          ...payload,
          lastImportedAt: payload.lastImportedAt
            ? payload.lastImportedAt
            : payload.dataPath
              ? new Date().toISOString()
              : state.contentState.content.lastImportedAt
        }
      }
    })),
  addAsset: (asset: NewAssetPayload) =>
    set((state) => {
      if (state.contentState.assets.length >= MAX_ASSETS) {
        return {};
      }

      const record: AssetRecord = {
        id: asset.id ?? nanoid(),
        status: asset.status ?? 'pending',
        fileName: asset.fileName,
        absolutePath: asset.absolutePath,
        type: asset.type,
        sizeBytes: asset.sizeBytes,
        altText: asset.altText
      };

      return {
        contentState: {
          ...state.contentState,
          assets: [record, ...state.contentState.assets]
        }
      };
    }),
  updateAssetStatus: (id: string, status: AssetStatus, details?: Partial<AssetRecord>) =>
    set((state) => ({
      contentState: {
        ...state.contentState,
        assets: state.contentState.assets.map((assetRecord) =>
          assetRecord.id === id
            ? {
                ...assetRecord,
                ...details,
                status
              }
            : assetRecord
        )
      }
    })),
  removeAsset: (id: string) =>
    set((state) => ({
      contentState: {
        ...state.contentState,
        assets: state.contentState.assets.filter((assetRecord) => assetRecord.id !== id)
      }
    })),
  resetContent: () =>
    set(() => ({
      contentState: createInitialState()
    }))
});
