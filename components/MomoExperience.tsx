'use client';

import { useRef, useState } from 'react';
import { useBag } from '@/hooks/useBag';
import { useCinematicTimeline } from '@/hooks/useCinematicTimeline';
import { useFrameSequence } from '@/hooks/useFrameSequence';
import { BagDialog } from './BagDialog';
import { CinematicStory } from './CinematicStory';
import { FlyingMomo } from './FlyingMomo';
import { Header } from './Header';
import { Hero } from './Hero';
import { MenuSection } from './MenuSection';

interface MomoExperienceProps {
  brandStrip: React.ReactNode;
  closingSection: React.ReactNode;
  footer: React.ReactNode;
}

export function MomoExperience({
  brandStrip,
  closingSection,
  footer,
}: MomoExperienceProps) {
  const [bagOpen, setBagOpen] = useState(false);
  const { cart, addItem, changeItem, totalCount, subtotal } = useBag();

  const storyRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cleanSteamerRef = useRef<HTMLImageElement | null>(null);
  const storyCopyRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flyingRef = useRef<HTMLDivElement | null>(null);

  const { drawFrame } = useFrameSequence(storyRef, canvasRef);

  useCinematicTimeline({
    storyRef,
    stageRef,
    canvasRef,
    cleanSteamerRef,
    storyCopyRef,
    panelRefs,
    flyingRef,
    drawFrame,
  });

  return (
    <>
      <Header totalCount={totalCount} onOpenBag={() => setBagOpen(true)} />
      <main>
        <Hero />
        {brandStrip}
        <CinematicStory
          storyRef={storyRef}
          stageRef={stageRef}
          canvasRef={canvasRef}
          cleanSteamerRef={cleanSteamerRef}
          storyCopyRef={storyCopyRef}
          panelRefs={panelRefs}
        />
        <MenuSection onAdd={addItem} />
        {closingSection}
      </main>
      {footer}
      <BagDialog
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        cart={cart}
        subtotal={subtotal}
        onChangeItem={changeItem}
      />
      <FlyingMomo flyingRef={flyingRef} />
    </>
  );
}
