export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const hexNormalize = (value: string): string => {
  const next = value.trim();
  if (!next.startsWith('#')) {
    return `#${next}`;
  }
  return next;
};
