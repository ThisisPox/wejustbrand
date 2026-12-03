import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { motion } from 'motion/react';
import { RedCircleLogo, WJB_FULL_HEADLINE_LOGO } from './WjbLogo';
import { BOUNCY_TAP_MOTION } from './BounceMotion';
import { MagneticButton } from './MagneticButton';
import { ShineCta } from './GsapInteractive';

gsap.registerPlugin(Draggable, InertiaPlugin);

interface HeroSectionProps {
  introKey: number;
  onIntroComplete: () => void;
  onExploreClick: () => void;
}

type BallStyle = {
  x: number;
  y: number;
  size: number;
  scaleX: number;
  scaleY: number;
  visible: boolean;
  showCutouts: boolean;
};

const easeInQuad = (t: number) => t * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const HeroSection: React.FC<HeroSectionProps> = ({
  introKey,
  onIntroComplete,
  onExploreClick,
}) => {
  const circleTargetRef = useRef<HTMLDivElement | null>(null);
  const heroTextGroupRef = useRef<HTMLDivElement | null>(null);
  const dragCardRef = useRef<HTMLDivElement | null>(null);
  const gsapPlayedForKeyRef = useRef<number>(-1);
  const [revealStep, setRevealStep] = useState<number>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [ball, setBall] = useState<BallStyle>({
    x: 0,
    y: -100,
    size: 26,
    scaleX: 1,
    scaleY: 1,
    visible: false,
    showCutouts: false,
  });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setBall((prev) => ({ ...prev, visible: false }));
      setRevealStep(5);
      onIntroComplete();
      return;
    }

    gsapPlayedForKeyRef.current = -1;
    setRevealStep(0);
    let rafId = 0;
    let step1Done = false;
    let step2Done = false;
    let step3Done = false;
    let step4Done = false;
    let step5Done = false;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const floorY = vh * 0.78;
      const baseSize = vw < 640 ? 22 : 28;

      const targetRect = circleTargetRef.current?.getBoundingClientRect();
      const targetCx = targetRect ? targetRect.left + targetRect.width / 2 : vw / 2;
      const targetCy = targetRect ? targetRect.top + targetRect.height / 2 : vh * 0.36;
      const targetCircleDiameter = targetRect ? targetRect.width * 0.8 : 48;

      if (elapsed < 0.3) {
        const p = elapsed / 0.3;
        const y = -40 + (floorY + 40) * easeInQuad(p);
        const stretchY = 1 + 0.14 * p;
        const stretchX = 1 / Math.sqrt(stretchY);
        setBall({
          x: vw / 2,
          y,
          size: baseSize,
          scaleX: stretchX,
          scaleY: stretchY,
          visible: true,
          showCutouts: false,
        });
      } else if (elapsed < 0.64) {
        const p = (elapsed - 0.3) / 0.34;
        const peak = vh * 0.42;
        const arc = 4 * p * (1 - p);
        const y = floorY - peak * arc;
        let sx = 1;
        let sy = 1;
        if (p < 0.14) {
          const imp = 1 - p / 0.14;
          sx = 1 + 0.32 * imp;
          sy = 1 - 0.28 * imp;
        } else if (p > 0.88) {
          const imp = (p - 0.88) / 0.12;
          sx = 1 + 0.22 * imp;
          sy = 1 - 0.2 * imp;
        }
        setBall({
          x: vw / 2,
          y,
          size: baseSize,
          scaleX: sx,
          scaleY: sy,
          visible: true,
          showCutouts: false,
        });
      } else if (elapsed < 0.92) {
        const p = (elapsed - 0.64) / 0.28;
        const peak = vh * 0.21;
        const arc = 4 * p * (1 - p);
        const y = floorY - peak * arc;
        let sx = 1;
        let sy = 1;
        if (p < 0.14) {
          const imp = 1 - p / 0.14;
          sx = 1 + 0.22 * imp;
          sy = 1 - 0.2 * imp;
        } else if (p > 0.88) {
          const imp = (p - 0.88) / 0.12;
          sx = 1 + 0.16 * imp;
          sy = 1 - 0.14 * imp;
        }
        setBall({
          x: vw / 2,
          y,
          size: baseSize,
          scaleX: sx,
          scaleY: sy,
          visible: true,
          showCutouts: false,
        });
      } else if (elapsed < 1.15) {
        const p = (elapsed - 0.92) / 0.23;
        const peak = vh * 0.095;
        const arc = 4 * p * (1 - p);
        const y = floorY - peak * arc;
        let sx = 1;
        let sy = 1;
        if (p < 0.18) {
          const imp = 1 - p / 0.18;
          sx = 1 + 0.16 * imp;
          sy = 1 - 0.14 * imp;
        }
        setBall({
          x: vw / 2,
          y,
          size: baseSize,
          scaleX: sx,
          scaleY: sy,
          visible: true,
          showCutouts: false,
        });
      } else if (elapsed < 1.72) {
        const p = (elapsed - 1.15) / 0.57;
        const eased = easeOutCubic(p);
        const maxCameraDiameter = Math.min(vw, vh) * 0.9;
        const size = baseSize + (maxCameraDiameter - baseSize) * easeInOutCubic(p);
        const y = floorY + (vh * 0.5 - floorY) * eased;
        setBall({
          x: vw / 2,
          y,
          size,
          scaleX: 1,
          scaleY: 1,
          visible: true,
          showCutouts: false,
        });
      } else if (elapsed < 2.22) {
        const p = (elapsed - 1.72) / 0.5;
        const maxCameraDiameter = Math.min(vw, vh) * 0.9;
        const size =
          maxCameraDiameter + (targetCircleDiameter - maxCameraDiameter) * easeOutCubic(p);

        const startX = vw / 2;
        const startY = vh * 0.5;
        const x = startX + (targetCx - startX) * easeInOutCubic(p);
        const jumpLift = Math.sin(p * Math.PI) * Math.min(vh * 0.14, 96);
        const y = startY + (targetCy - startY) * easeOutCubic(p) - jumpLift;

        let sx = 1;
        let sy = 1;
        if (p > 0.88) {
          const landP = (p - 0.88) / 0.12;
          const wobble = Math.sin(landP * Math.PI);
          sx = 1 + 0.12 * wobble;
          sy = 1 - 0.1 * wobble;
        }

        setBall({
          x,
          y,
          size,
          scaleX: sx,
          scaleY: sy,
          visible: true,
          showCutouts: p > 0.72,
        });
      } else {
        if (!step1Done) {
          step1Done = true;
          setRevealStep(1);
          setBall((prev) => ({ ...prev, visible: false }));
        }
        if (elapsed >= 2.24 && !step2Done) {
          step2Done = true;
          setRevealStep(2);
        }
        if (elapsed >= 2.46 && !step3Done) {
          step3Done = true;
          setRevealStep(3);
        }
        if (elapsed >= 2.68 && !step4Done) {
          step4Done = true;
          setRevealStep(4);
        }
        if (elapsed >= 2.88 && !step5Done) {
          step5Done = true;
          setRevealStep(5);
          onIntroComplete();
        }
      }

      if (elapsed < 3.05) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [introKey, onIntroComplete]);

  // GSAP Staggered Slide-Up Reveal for Hero text, subtitle & CTA
  useEffect(() => {
    const group = heroTextGroupRef.current;
    if (!group) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targets = group.querySelectorAll<HTMLElement>('.hero-gsap-stagger');
    if (targets.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    if (revealStep < 3) {
      gsap.set(targets, { opacity: 0, y: 42 });
      return;
    }

    if (gsapPlayedForKeyRef.current === introKey) return;
    gsapPlayedForKeyRef.current = introKey;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.14,
          ease: 'power3.out',
          force3D: true,
          clearProps: 'transform',
        }
      );
    }, heroTextGroupRef);

    return () => ctx.revert();
  }, [revealStep, introKey]);

  // ONE TOSS CARD: "Drag Me" — draggable, spinnable, tossable card that bounces back to place
  useEffect(() => {
    const card = dragCardRef.current;
    if (!card || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    InertiaPlugin.track(card, 'x,y');
    let rot = 0;

    const instances = Draggable.create(card, {
      type: 'x,y',
      inertia: true,
      onPress() {
        gsap.killTweensOf(card);
        gsap.to(card, { scale: 1.07, duration: 0.16, ease: 'power2.out', force3D: true });
      },
      onDrag() {
        rot += this.deltaX * 0.9 - this.deltaY * 0.3;
        gsap.set(card, { rotation: rot, force3D: true });
      },
      onRelease() {
        const vx = gsap.utils.clamp(-1400, 1400, InertiaPlugin.getVelocity(card, 'x') || 0);
        const vy = gsap.utils.clamp(-1400, 1400, InertiaPlugin.getVelocity(card, 'y') || 0);
        const speed = Math.hypot(vx, vy);

        if (speed > 95) {
          const throwX = gsap.utils.clamp(-240, 240, vx * 0.16);
          const throwY = gsap.utils.clamp(-180, 180, vy * 0.16);
          const spinAdd = (vx * 0.22 - vy * 0.08);
          rot += spinAdd;

          gsap
            .timeline({ overwrite: true })
            .to(card, {
              x: `+=${throwX}`,
              y: `+=${throwY}`,
              rotation: rot,
              scale: 1.04,
              duration: 0.28,
              ease: 'power2.out',
              force3D: true,
            })
            .to(card, {
              x: 0,
              y: 0,
              rotation: Math.round(rot / 360) * 360,
              scale: 1,
              duration: 0.95,
              ease: 'bounce.out',
              force3D: true,
              onComplete: () => {
                rot = 0;
                gsap.set(card, { rotation: 0 });
              },
            });
        } else {
          gsap.to(card, {
            x: 0,
            y: 0,
            rotation: Math.round(rot / 360) * 360,
            scale: 1,
            duration: 0.85,
            ease: 'bounce.out',
            force3D: true,
            overwrite: true,
            onComplete: () => {
              rot = 0;
              gsap.set(card, { rotation: 0 });
            },
          });
        }
      },
    });

    return () => {
      InertiaPlugin.untrack(card);
      instances.forEach((d) => d.kill());
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (revealStep < 5) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 14, ry: nx * 16 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="stage-perspective relative min-h-screen w-full bg-transparent flex flex-col items-center justify-center px-6 pt-16 pb-12 overflow-hidden"
    >
      {/* Subtle 3D Depth Stage Floor Horizon after intro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] transition-opacity duration-1000"
        style={{ opacity: revealStep >= 2 ? 1 : 0 }}
      >
        <div
          className="stage-floor-plane mx-auto w-[140%] -ml-[20%] h-full"
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(230,0,0,0.14) 0%, rgba(0,0,0,0) 65%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 90px), repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 90px)',
          }}
        />
      </div>

      {/* Flying Red Ball during 0s - 2.22s Intro */}
      {ball.visible && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 pointer-events-none z-50"
          style={{
            width: `${ball.size}px`,
            height: `${ball.size}px`,
            transform: `translate3d(${ball.x - ball.size / 2}px, ${
              ball.y - ball.size / 2
            }px, 0) scale(${ball.scaleX}, ${ball.scaleY})`,
            willChange: 'transform',
          }}
        >
          {ball.showCutouts ? (
            <div className="w-[125%] h-[125%] -ml-[12.5%] -mt-[12.5%]">
              <RedCircleLogo className="w-full h-full" showCutouts={true} />
            </div>
          ) : (
            <div
              className="w-full h-full rounded-full bg-[#E60000]"
              style={{
                boxShadow: '0 24px 60px rgba(230,0,0,0.45)',
              }}
            />
          )}
        </div>
      )}

      {/* 3D Parallax Hero Stage Center */}
      <div
        className="preserve-3d relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Full Official WJB Logo Headline — displays after intro ball animation */}
        <div
          className={`relative w-[320px] sm:w-[490px] md:w-[600px] aspect-[700/480] mx-auto select-none ${
            revealStep >= 5 ? 'float-3d-subtle' : ''
          }`}
        >
          {/* Red circle target marker aligned pixel-perfectly with the red dot in the full logo */}
          <div
            ref={circleTargetRef}
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 z-10"
            style={{
              left: '56.9286%',
              top: '13.125%',
              width: '16.7857%',
              height: '24.4792%',
              opacity: revealStep === 1 ? 1 : 0,
            }}
          >
            <RedCircleLogo className="w-full h-full" showCutouts={true} />
          </div>

          {/* Full Logo Display revealed seamlessly from the landed ball */}
          <motion.div
            initial={false}
            animate={
              revealStep >= 2
                ? {
                    opacity: 1,
                    scale: [0.92, 1.02, 1],
                  }
                : { opacity: 0, scale: 0.92 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-full overflow-hidden mix-blend-lighten"
            style={{ transformOrigin: '56.9286% 13.125%' }}
          >
            <img
              src={WJB_FULL_HEADLINE_LOGO}
              alt="WJB — WE JUST BRAND: Marketing, Graphic Design, Branding"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="sync"
              draggable={false}
              className="absolute brightness-105 contrast-125 pointer-events-none select-none"
              style={{
                width: '154.2857%',
                height: '225%',
                maxWidth: 'none',
                maxHeight: 'none',
                left: '-25.2143%',
                top: '-72.9167%',
              }}
            />
          </motion.div>

          <h1 className="sr-only">
            WE JUST BRAND — Marketing, Graphic Design, Branding
          </h1>
        </div>

        <div ref={heroTextGroupRef} className="preserve-3d w-full flex flex-col items-center">
          {/* Step 5: Red pill button "Explore ↓" — GSAP Staggered Slide-Up + Shine + Magnetic Hover */}
          <div
            className="hero-gsap-stagger mt-8 sm:mt-10"
            style={{ opacity: 0, transform: 'translateZ(50px)' }}
          >
            <div className={revealStep >= 5 ? 'levitate-1' : ''}>
              <MagneticButton>
                <ShineCta>
                  <motion.button
                    type="button"
                    onClick={onExploreClick}
                    {...BOUNCY_TAP_MOTION}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E60000] px-9 py-4 text-sm sm:text-base font-display font-bold tracking-wider uppercase text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60000] cursor-pointer whitespace-nowrap shrink-0"
                    style={{
                      boxShadow: '0 20px 45px rgba(230, 0, 0, 0.45)',
                    }}
                  >
                    Explore ↓
                  </motion.button>
                </ShineCta>
              </MagneticButton>
            </div>
          </div>

          {/* ONE TOSSABLE CARD: Small interactive "Drag Me" card in hero */}
          <div
            className="hero-gsap-stagger mt-6 sm:mt-7"
            style={{ opacity: 0, transform: 'translateZ(38px)' }}
          >
            <div
              ref={dragCardRef}
              className="interactive-surface inline-flex items-center gap-2.5 rounded-2xl bg-[#080808] border border-white/25 hover:border-[#E60000] px-4 py-2.5 text-[11px] font-display font-bold uppercase tracking-[0.22em] text-white/90 shadow-[0_14px_34px_rgba(0,0,0,0.85)] cursor-grab active:cursor-grabbing select-none touch-none transition-colors"
              style={{ willChange: 'transform' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#E60000] shrink-0" aria-hidden="true" />
              <span>Drag Me</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
