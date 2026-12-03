import React, { useEffect, useRef } from 'react';
import gsap from '../lib/gsap';

const MARQUEE_TOKENS = ['BRANDING', 'LOGOS', 'WEBSITES'];

const MarqueeSequence: React.FC = () => (
  <div className="flex items-center shrink-0">
    {Array.from({ length: 4 }).map((_, repeatIdx) => (
      <div key={repeatIdx} className="flex items-center shrink-0">
        {MARQUEE_TOKENS.map((word) => (
          <React.Fragment key={`${repeatIdx}-${word}`}>
            <span className="font-display font-black text-xs sm:text-sm md:text-base tracking-[0.28em] text-white uppercase px-5 sm:px-8 whitespace-nowrap">
              {word}
            </span>
            <span
              aria-hidden="true"
              className="inline-block w-1.5 h-1.5 rounded-full bg-[#E60000] shrink-0"
            />
          </React.Fragment>
        ))}
      </div>
    ))}
  </div>
);

export const MarqueeStrip: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<ReturnType<typeof gsap.to> | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        duration: 24,
        ease: 'none',
        repeat: -1,
        force3D: true,
      });
    }, trackRef);

    return () => {
      ctx.revert();
      tweenRef.current = null;
    };
  }, []);

  const handleMouseEnter = () => {
    tweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    tweenRef.current?.play();
  };

  return (
    <div
      aria-label="Core Services: Branding, Logos, Websites"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-transparent border-t border-white/10 py-4 sm:py-5 overflow-hidden select-none"
    >
      {/* Subtle black edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-black to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-black to-transparent z-10"
      />

      <div
        ref={trackRef}
        className="flex w-max items-center"
        style={{ willChange: 'transform' }}
      >
        <MarqueeSequence />
        <div aria-hidden="true" className="flex items-center shrink-0">
          <MarqueeSequence />
        </div>
      </div>
    </div>
  );
};
