'use client';

import { useEffect, useRef } from 'react';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;
    let heroVisible = true;

    const tryPlay = () => {
      video.play().catch(() => {});
    };

    if (reduced) {
      video.autoplay = false;
      video.pause();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
        if (!heroVisible) {
          video.pause();
        } else if (!reduced && !document.hidden) {
          tryPlay();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(video);

    const onVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (heroVisible && !reduced) {
        tryPlay();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) {
        video.autoplay = false;
        video.pause();
      } else if (heroVisible && !document.hidden) {
        tryPlay();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <section className="hero">
      <div className="eyebrow">FRESHLY FOLDED. HAPPILY DEVOURED.</div>
      <h1>
        Little folds.
        <br />
        <em>Big feelings.</em>
      </h1>
      <p>
        Good ingredients. A little craft.
        <br />
        A whole lot of “just one more.”
      </p>
      <a className="button" href="#menu">
        Find your favourite
      </a>
      <div className="hero-image">
        <video
          ref={videoRef}
          id="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/hero-poster.webp"
          aria-label="Grated vegetables falling into a ceramic bowl"
        >
          <source src="/assets/hero-falling.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="hero-bottom">
        <span>VEG &amp; NON-VEG · STEAMED &amp; SPICY</span>
        <a href="#story">Scroll for the good stuff ↓</a>
      </div>
    </section>
  );
}
