'use client';

import { Fragment, useEffect, useRef } from 'react';

const STRIP_KEYWORDS = [
  'RIVERIT KITCHEN',
  'FRESH FILLINGS',
  'HAPPY LITTLE FOLDS',
  'BIG FLAVOUR',
  'STEAMED TO ORDER',
  'HAND-PLEATED DAILY',
  'CRISPY & GOLDEN',
  'BOLD CHILLI DIP',
  'WARM COMFORT',
];

// Soft-cap scroll speed so fast mobile swipes or trackpad flicks stay smooth and readable
const MAX_SPEED_PX_PER_SEC = 260;
const VELOCITY_SCALE = 0.22;
const VELOCITY_ATTACK = 0.14;
const VELOCITY_DECAY = 0.34;

export function BrandStrip() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;
    let loopWidth = group.offsetWidth || 1;
    let lastScrollY = window.scrollY;
    let previousTime = 0;
    let velocity = 0;
    let offset = 0;
    let rafId = 0;

    const resizeObserver = new ResizeObserver(() => {
      loopWidth = group.offsetWidth || 1;
    });
    resizeObserver.observe(group);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) {
        velocity = 0;
        offset = 0;
        track.style.transform = 'translate3d(0, 0, 0)';
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    const tick = (time: number) => {
      const dt = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 1 / 60;
      previousTime = time;

      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (!reduced) {
        const rawSpeed = (scrollDelta / Math.max(dt, 0.008)) * VELOCITY_SCALE;
        // Hyperbolic tangent soft-caps intense mobile swipes without an abrupt clamp
        const targetVelocity =
          MAX_SPEED_PX_PER_SEC * Math.tanh(rawSpeed / MAX_SPEED_PX_PER_SEC);

        const tau = Math.abs(targetVelocity) > Math.abs(velocity) ? VELOCITY_ATTACK : VELOCITY_DECAY;
        velocity += (targetVelocity - velocity) * (1 - Math.exp(-dt / tau));

        if (Math.abs(velocity) < 0.2 && scrollDelta === 0) {
          velocity = 0;
        }

        offset = ((offset + velocity * dt) % loopWidth + loopWidth) % loopWidth;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  const renderGroup = (hidden: boolean) => (
    <div
      className="ticker-group"
      ref={hidden ? undefined : groupRef}
      aria-hidden={hidden ? 'true' : undefined}
    >
      {STRIP_KEYWORDS.map((label) => (
        <Fragment key={`${hidden ? 'clone' : 'main'}-${label}`}>
          <span>{label}</span>
          <i aria-hidden="true">✳</i>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div className="ticker">
      <div className="ticker-track" ref={trackRef}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
