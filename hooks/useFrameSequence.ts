'use client';

import { useCallback, useEffect, useRef } from 'react';
import {
  FRAME_LOADER_WORKERS,
  FRAME_OBSERVER_ROOT_MARGIN,
  getFrameSrc,
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  STORY_INITIAL_POSTER,
  STORY_START_FRAME,
  TOTAL_FRAMES,
} from '@/lib/animation-config';

export function useFrameSequence(
  storyRef: React.RefObject<HTMLElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>
) {
  const framesRef = useRef<(HTMLImageElement | undefined)[]>([]);
  const currentFrameRef = useRef<number>(STORY_START_FRAME);
  const lastDrawnFrameRef = useRef<number | null>(null);
  const startedLoadingRef = useRef<boolean>(false);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      currentFrameRef.current = frameIndex;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = framesRef.current[frameIndex];
      if (img && img.complete && img.naturalWidth > 0) {
        if (lastDrawnFrameRef.current !== frameIndex) {
          ctx.drawImage(img, 0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
          lastDrawnFrameRef.current = frameIndex;
        }
      }
    },
    [canvasRef]
  );

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    const story = storyRef.current;
    if (!canvas || !story) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const poster = new Image();
    poster.onload = () => {
      if (cancelled) return;
      if (lastDrawnFrameRef.current === null) {
        ctx.drawImage(poster, 0, 0, STORY_CANVAS_WIDTH, STORY_CANVAS_HEIGHT);
      }
    };
    poster.src = STORY_INITIAL_POSTER;

    const startWorkers = () => {
      if (startedLoadingRef.current) return;
      startedLoadingRef.current = true;
      let nextIndex = STORY_START_FRAME;

      const worker = () => {
        if (cancelled || nextIndex >= TOTAL_FRAMES) return;
        const index = nextIndex++;
        const img = new Image();
        framesRef.current[index] = img;
        img.onload = () => {
          if (cancelled) return;
          if (index === Math.round(currentFrameRef.current)) {
            drawFrame(index);
          }
          worker();
        };
        img.onerror = () => {
          if (!cancelled) worker();
        };
        img.src = getFrameSrc(index);
      };

      for (let i = 0; i < FRAME_LOADER_WORKERS; i++) {
        worker();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startWorkers();
          observer.disconnect();
        }
      },
      { rootMargin: FRAME_OBSERVER_ROOT_MARGIN }
    );

    observer.observe(story);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [canvasRef, storyRef, drawFrame]);

  return { drawFrame };
}
