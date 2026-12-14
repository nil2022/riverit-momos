'use client';

interface FlyingMomoProps {
  flyingRef: React.RefObject<HTMLDivElement | null>;
}

export function FlyingMomo({ flyingRef }: FlyingMomoProps) {
  return (
    <div id="flying-momo" aria-hidden="true" ref={flyingRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pickup-food" src="/assets/pickup-momo.webp" alt="" />
    </div>
  );
}
