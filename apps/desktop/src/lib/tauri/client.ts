export const isTauri = (): boolean => typeof window !== 'undefined' && Boolean(window.__TAURI__);

export type InvokeFn = <T>(command: string, args?: Record<string, unknown>) => Promise<T>;

export const getInvoke = (): InvokeFn | null => {
  if (!isTauri()) {
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tauri = (window as any).__TAURI__;
  return tauri?.invoke ?? null;
};
