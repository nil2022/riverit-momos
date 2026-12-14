export const STORY_CANVAS_WIDTH = 960;
export const STORY_CANVAS_HEIGHT = 540;

export const TOTAL_FRAMES = 378;
export const STORY_START_FRAME = 29; // Zero-based index for 030.webp
export const STORY_END_FRAME = TOTAL_FRAMES - 1; // 377 (378.webp)
export const STORY_INITIAL_POSTER = '/assets/frames/030.webp';

export const FRAME_LOADER_WORKERS = 6;
export const FRAME_OBSERVER_ROOT_MARGIN = '700px';

export const STORY_FILM_PROGRESS_END = 0.9;

export const SCROLL_INERTIA = {
  baseResponse: 0.22,
  gapDivisor: 2500,
  maxExtraResponse: 0.14,
  maxDeltaSeconds: 0.05,
  snapThresholdPx: 0.1,
} as const;

export const CAPTION_TIMING = {
  chapter1FadeOutStart: 132,
  chapter2FadeInStart: 150,
  chapter2FadeOutStart: 282,
  chapter3FadeInStart: 300,
  fadeSpanFrames: 18,
  translateYPx: 10,
} as const;

export const MOMO_FLIGHT = {
  sourceX: 563,
  sourceY: 291,
  sourceWidth: 226,
  targetAnchorXRatio: 0.33,
  targetAnchorYRatio: 0.68,
  targetWidthRatio: 0.27,
  minDurationViewportRatio: 0.75,
  landingLeadViewportRatio: 0.72,
  swapPhaseEnd: 0.06,
  copyFadeEnd: 0.2,
  arcHeightViewportRatio: 0.13,
  maxRotationDeg: -3,
} as const;

export function getFrameSrc(zeroBasedIndex: number): string {
  const frameNumber = String(zeroBasedIndex + 1).padStart(3, '0');
  return `/assets/frames/${frameNumber}.webp`;
}

export function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

export function smoothstep(value: number): number {
  const x = clamp(value, 0, 1);
  return x * x * (3 - 2 * x);
}
