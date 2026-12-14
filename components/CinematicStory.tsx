'use client';

import { STORY_CANVAS_HEIGHT, STORY_CANVAS_WIDTH } from '@/lib/animation-config';
import { StoryCaptions } from './StoryCaptions';

interface CinematicStoryProps {
  storyRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  cleanSteamerRef: React.RefObject<HTMLImageElement | null>;
  storyCopyRef: React.RefObject<HTMLDivElement | null>;
  panelRefs: React.RefObject<(HTMLDivElement | null)[]>;
}

export function CinematicStory({
  storyRef,
  stageRef,
  canvasRef,
  cleanSteamerRef,
  storyCopyRef,
  panelRefs,
}: CinematicStoryProps) {
  return (
    <section id="story" className="story" ref={storyRef}>
      <div className="stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          id="film"
          width={STORY_CANVAS_WIDTH}
          height={STORY_CANVAS_HEIGHT}
          aria-label="Scroll-driven film of fresh vegetables becoming filling and being folded, steamed in bamboo and served with chopsticks"
        />
        <div className="shade" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={cleanSteamerRef}
          className="board-clean"
          src="/assets/steamer-clean.webp"
          alt=""
          aria-hidden="true"
        />
        <StoryCaptions storyCopyRef={storyCopyRef} panelRefs={panelRefs} />
      </div>
    </section>
  );
}
