'use client';

import { useEffect } from 'react';
import {
  CAPTION_TIMING,
  clamp,
  MOMO_FLIGHT,
  SCROLL_INERTIA,
  smoothstep,
  STORY_CANVAS_HEIGHT,
  STORY_CANVAS_WIDTH,
  STORY_END_FRAME,
  STORY_FILM_PROGRESS_END,
  STORY_START_FRAME,
} from '@/lib/animation-config';

interface UseCinematicTimelineParams {
  storyRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  cleanSteamerRef: React.RefObject<HTMLImageElement | null>;
  storyCopyRef: React.RefObject<HTMLDivElement | null>;
  panelRefs: React.RefObject<(HTMLDivElement | null)[]>;
  flyingRef: React.RefObject<HTMLDivElement | null>;
  drawFrame: (frameIndex: number) => void;
}

export function useCinematicTimeline({
  storyRef,
  stageRef,
  canvasRef,
  cleanSteamerRef,
  storyCopyRef,
  panelRefs,
  flyingRef,
  drawFrame,
}: UseCinematicTimelineParams) {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;
    let visualY = window.scrollY;
    let previousTime = 0;
    let rafId = 0;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const updateTimeline = (time: number) => {
      const story = storyRef.current;
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      const cleanSteamer = cleanSteamerRef.current;
      const storyCopy = storyCopyRef.current;
      const flying = flyingRef.current;

      if (!story || !stage || !canvas || !cleanSteamer || !storyCopy || !flying) {
        rafId = requestAnimationFrame(updateTimeline);
        return;
      }

      const dt = previousTime
        ? Math.min((time - previousTime) / 1000, SCROLL_INERTIA.maxDeltaSeconds)
        : 1 / 60;
      previousTime = time;

      const currentScrollY = window.scrollY;
      const gap = currentScrollY - visualY;
      const response =
        SCROLL_INERTIA.baseResponse +
        Math.min(Math.abs(gap) / SCROLL_INERTIA.gapDivisor, SCROLL_INERTIA.maxExtraResponse);

      visualY = reduced ? currentScrollY : visualY + gap * (1 - Math.exp(-dt / response));
      if (Math.abs(currentScrollY - visualY) < SCROLL_INERTIA.snapThresholdPx) {
        visualY = currentScrollY;
      }

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.offsetHeight : 88;
      const viewportHeight = window.innerHeight;
      const range = Math.max(1, story.offsetHeight - (viewportHeight - headerHeight));

      // Begin advancing story frames as soon as #story enters the viewport below the red strip,
      // while keeping the film end aligned with the flying-momo departure at 90% of sticky range.
      const enterStart = Math.max(0, story.offsetTop - viewportHeight + 120);
      const filmEnd = story.offsetTop - headerHeight + range * STORY_FILM_PROGRESS_END;
      const filmProgress = clamp((visualY - enterStart) / Math.max(1, filmEnd - enterStart), 0, 1);

      const framePosition = reduced
        ? STORY_START_FRAME
        : STORY_START_FRAME + filmProgress * (STORY_END_FRAME - STORY_START_FRAME);

      drawFrame(Math.round(framePosition));

      // Update caption panels
      const weights = [
        1 -
          smoothstep(
            (framePosition - CAPTION_TIMING.chapter1FadeOutStart) / CAPTION_TIMING.fadeSpanFrames
          ),
        smoothstep(
          (framePosition - CAPTION_TIMING.chapter2FadeInStart) / CAPTION_TIMING.fadeSpanFrames
        ) *
          (1 -
            smoothstep(
              (framePosition - CAPTION_TIMING.chapter2FadeOutStart) / CAPTION_TIMING.fadeSpanFrames
            )),
        smoothstep(
          (framePosition - CAPTION_TIMING.chapter3FadeInStart) / CAPTION_TIMING.fadeSpanFrames
        ),
      ];

      const panels = panelRefs.current;
      for (let i = 0; i < panels.length; i++) {
        const panel = panels[i];
        if (!panel) continue;
        const opacity = reduced ? (i === 0 ? 1 : 0) : weights[i];
        panel.style.opacity = String(opacity);
        panel.style.transform = reduced
          ? 'none'
          : `translateY(${(1 - opacity) * CAPTION_TIMING.translateYPx}px)`;
        panel.setAttribute('aria-hidden', opacity < 0.5 ? 'true' : 'false');
      }

      // Update flying momo to plate handoff
      const productEl = document.querySelector<HTMLElement>('[data-product="0"]');
      const cardArt = productEl?.querySelector<HTMLElement>('.food-art') ?? null;
      const landedMomo = document.querySelector<HTMLElement>('.landed-momo');
      const pickupFood = flying.querySelector<HTMLElement>('.pickup-food');

      if (!cardArt || reduced) {
        flying.style.opacity = '0';
        cleanSteamer.style.opacity = '0';
        canvas.style.opacity = '1';
        storyCopy.style.opacity = '1';
        if (landedMomo) {
          landedMomo.style.opacity = reduced ? '1' : '0';
        }
        if (productEl) {
          productEl.classList.remove('in-flight');
        }
      } else {
        const stageRect = stage.getBoundingClientRect();
        const scale = Math.max(
          stageRect.width / STORY_CANVAS_WIDTH,
          stageRect.height / STORY_CANVAS_HEIGHT
        );
        const start =
          story.offsetTop -
          headerHeight +
          (story.offsetHeight - (viewportHeight - headerHeight)) * STORY_FILM_PROGRESS_END;

        const dest = cardArt.getBoundingClientRect();
        const destinationDocumentY =
          dest.top + currentScrollY + dest.height * MOMO_FLIGHT.targetAnchorYRatio;
        const landAt = Math.max(
          start + viewportHeight * MOMO_FLIGHT.minDurationViewportRatio,
          destinationDocumentY - viewportHeight * MOMO_FLIGHT.landingLeadViewportRatio
        );

        const flightDenom = Math.max(1, landAt - start);
        const p = clamp((visualY - start) / flightDenom, 0, 1);
        const move = clamp(
          (p - MOMO_FLIGHT.swapPhaseEnd) / (1 - MOMO_FLIGHT.swapPhaseEnd),
          0,
          1
        );
        const e = move * move * (3 - 2 * move);
        const swap = clamp(p / MOMO_FLIGHT.swapPhaseEnd, 0, 1);

        const sx =
          (stageRect.width - STORY_CANVAS_WIDTH * scale) / 2 + MOMO_FLIGHT.sourceX * scale;
        const sy =
          headerHeight +
          (stageRect.height - STORY_CANVAS_HEIGHT * scale) / 2 +
          MOMO_FLIGHT.sourceY * scale;

        const tx = dest.left + dest.width * MOMO_FLIGHT.targetAnchorXRatio;
        const ty = dest.top + dest.height * MOMO_FLIGHT.targetAnchorYRatio;
        const sourceWidth = MOMO_FLIGHT.sourceWidth * scale;
        const targetWidth = dest.width * MOMO_FLIGHT.targetWidthRatio;
        const flightWidth = sourceWidth + (targetWidth - sourceWidth) * e;

        canvas.style.opacity = String(1 - swap);
        cleanSteamer.style.opacity = String(swap);
        storyCopy.style.opacity = String(1 - clamp(p / MOMO_FLIGHT.copyFadeEnd, 0, 1));

        const arcOffset = Math.sin(move * Math.PI) * viewportHeight * MOMO_FLIGHT.arcHeightViewportRatio;
        const rotation = MOMO_FLIGHT.maxRotationDeg * Math.sin(move * Math.PI);

        flying.style.width = `${flightWidth}px`;
        flying.style.left = `${sx + (tx - sx) * e}px`;
        flying.style.top = `${sy + (ty - sy) * e - arcOffset}px`;
        flying.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
        flying.style.opacity = p > 0 && p < 1 ? String(swap) : '0';

        if (landedMomo) {
          landedMomo.style.opacity = p >= 1 ? '1' : '0';
        }
        if (pickupFood) {
          pickupFood.style.opacity = p >= 1 ? '0' : '1';
        }
        if (productEl) {
          productEl.classList.toggle('in-flight', p > 0 && p < 1);
        }
      }

      rafId = requestAnimationFrame(updateTimeline);
    };

    rafId = requestAnimationFrame(updateTimeline);

    return () => {
      cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [
    storyRef,
    stageRef,
    canvasRef,
    cleanSteamerRef,
    storyCopyRef,
    panelRefs,
    flyingRef,
    drawFrame,
  ]);
}
