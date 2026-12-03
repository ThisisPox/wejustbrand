import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reusable GSAP Shine Sweep + 1.03 Hover Scale for CTA buttons & links.
 * - Desktop: white gleam sweeps left-to-right on hover + scales to 1.03
 * - Mobile / touch: white gleam plays once when button scrolls into view
 */
export const ShineCta: React.FC<{
  children: React.ReactElement<{ className?: string; children?: React.ReactNode }>;
  className?: string;
  lightSurface?: boolean;
}> = ({ children, className = 'inline-block', lightSurface = false }) => {
  const hostRef = useRef<HTMLSpanElement | null>(null);
  const shineRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const shine = shineRef.current;
    if (!host || !shine || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    gsap.set(shine, { xPercent: -140, opacity: 0 });

    const playShine = () => {
      gsap.fromTo(
        shine,
        { xPercent: -140, opacity: 1 },
        {
          xPercent: 150,
          opacity: 1,
          duration: 0.62,
          ease: 'power2.inOut',
          force3D: true,
          overwrite: 'auto',
        }
      );
    };

    const ctx = gsap.context(() => {
      if (isFinePointer) {
        const onEnter = () => {
          gsap.to(host, {
            scale: 1.03,
            duration: 0.22,
            ease: 'power2.out',
            force3D: true,
            overwrite: 'auto',
          });
          playShine();
        };
        const onLeave = () => {
          gsap.to(host, {
            scale: 1,
            duration: 0.25,
            ease: 'power2.out',
            force3D: true,
            overwrite: 'auto',
          });
        };

        host.addEventListener('pointerenter', onEnter);
        host.addEventListener('pointerleave', onLeave);

        return () => {
          host.removeEventListener('pointerenter', onEnter);
          host.removeEventListener('pointerleave', onLeave);
        };
      } else {
        ScrollTrigger.create({
          trigger: host,
          start: 'top 92%',
          once: true,
          onEnter: playShine,
        });
      }
    }, hostRef);

    return () => ctx.revert();
  }, []);

  const childProps = children.props;
  const enhancedChild = React.cloneElement(children, {
    className: `${childProps.className ?? ''} relative overflow-hidden`.trim(),
    children: (
      <>
        {childProps.children}
        <span
          ref={shineRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-2/5 -skew-x-12 z-20"
          style={{
            background: lightSurface
              ? 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(0,0,0,0.12) 45%, rgba(255,255,255,0.85) 55%, rgba(255,255,255,0) 100%)'
              : 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.48) 50%, rgba(255,255,255,0) 100%)',
            willChange: 'transform',
          }}
        />
      </>
    ),
  });

  return (
    <span ref={hostRef} className={className}>
      {enhancedChild}
    </span>
  );
};

/**
 * GSAP Hover Joy hook for service & portfolio cards:
 * - Desktop: lifts (y: -8), slight tilt (rotationX/Y max +/-3 deg) following mouse, shadow grows,
 *   and springs back on leave with elastic ease.
 * - Mobile: no tilt, clean lift on tap.
 */
export function useCardHoverJoy(
  cardRef: React.RefObject<HTMLElement | null>,
  options: { baseShadow?: string; hoverShadow?: string } = {}
) {
  const {
    baseShadow = '0 20px 50px rgba(0,0,0,0.8)',
    hoverShadow = '0 32px 72px rgba(0,0,0,0.95), 0 0 28px rgba(255,255,255,0.1)',
  } = options;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (isFinePointer) {
      const rotXTo = gsap.quickTo(el, 'rotationX', { duration: 0.22, ease: 'power2.out' });
      const rotYTo = gsap.quickTo(el, 'rotationY', { duration: 0.22, ease: 'power2.out' });

      const onEnter = () => {
        gsap.to(el, {
          y: -8,
          boxShadow: hoverShadow,
          duration: 0.24,
          ease: 'power2.out',
          force3D: true,
          overwrite: 'auto',
        });
      };

      const onMove = (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
        gsap.set(el, { transformPerspective: 900 });
        rotXTo(-ny * 3);
        rotYTo(nx * 3);
      };

      const onLeave = () => {
        gsap.to(el, {
          y: 0,
          rotationX: 0,
          rotationY: 0,
          boxShadow: baseShadow,
          duration: 0.72,
          ease: 'elastic.out(1, 0.5)',
          force3D: true,
          overwrite: true,
        });
      };

      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerleave', onLeave);

      return () => {
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      };
    } else {
      // Mobile: no tilt, clean lift on tap
      const onTapDown = () => {
        gsap.to(el, {
          y: -6,
          boxShadow: hoverShadow,
          duration: 0.16,
          ease: 'power2.out',
          force3D: true,
          overwrite: 'auto',
        });
      };
      const onTapUp = () => {
        gsap.to(el, {
          y: 0,
          boxShadow: baseShadow,
          duration: 0.45,
          ease: 'elastic.out(1, 0.55)',
          force3D: true,
          overwrite: 'auto',
        });
      };

      el.addEventListener('pointerdown', onTapDown, { passive: true });
      el.addEventListener('pointerup', onTapUp, { passive: true });
      el.addEventListener('pointercancel', onTapUp, { passive: true });

      return () => {
        el.removeEventListener('pointerdown', onTapDown);
        el.removeEventListener('pointerup', onTapUp);
        el.removeEventListener('pointercancel', onTapUp);
      };
    }
  }, [cardRef, baseShadow, hoverShadow]);
}
