import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RedCircleLogo, WjbHeroLockup } from './WjbLogo';
import { BALL_BOUNCE_TIMES, BOUNCY_BUTTON_MOTION } from './BounceMotion';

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
      className="stage-perspective relative min-h-screen w-full bg-black flex flex-col items-center justify-center px-6 pt-16 pb-12 overflow-hidden"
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
        {/* Layered 3D depth on WJB Logo — idle floating after reveal */}
        <div
          className={`preserve-3d ${revealStep >= 5 ? 'float-3d-subtle' : ''}`}
          style={{
            transform: 'translateZ(40px)',
            filter: 'drop-shadow(0 28px 36px rgba(0, 0, 0, 0.95))',
          }}
        >
          <WjbHeroLockup
            circleTargetRef={circleTargetRef}
            showCircle={revealStep >= 1}
            showLetters={revealStep >= 2}
          />
        </div>

        {/* Step 3: WE JUST BRAND — Ball Drop + Squash-and-Stretch Reveal + Weightless Idle */}
        <motion.div
          initial={false}
          animate={
            revealStep >= 3
              ? {
                  opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
                  y: [-90, 0, -34, 0, -14, 0, -5, 0, 0],
                  scaleX: [0.92, 1.16, 0.95, 1.09, 0.97, 1.04, 0.99, 1.01, 1],
                  scaleY: [1.1, 0.8, 1.05, 0.89, 1.03, 0.95, 1.01, 0.98, 1],
                }
              : { opacity: 0, y: -90, scaleX: 0.92, scaleY: 1.1 }
          }
          transition={{ duration: 0.95, times: BALL_BOUNCE_TIMES, ease: 'easeInOut' }}
          style={{ transform: 'translateZ(24px)', transformOrigin: '50% 100%' }}
        >
          <h1
            className={`mt-5 sm:mt-6 font-display font-black text-white text-xl sm:text-3xl md:text-4xl tracking-[0.28em] sm:tracking-[0.36em] uppercase pl-[0.28em] sm:pl-[0.36em] ${
              revealStep >= 5 ? 'levitate-1' : ''
            }`}
          >
            WE JUST BRAND
          </h1>
        </motion.div>

        {/* Step 4: Thin divider + MARKETING • GRAPHIC DESIGN • BRANDING — Ball Drop + Squash-and-Stretch */}
        <motion.div
          initial={false}
          animate={
            revealStep >= 4
              ? {
                  opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
                  y: [-75, 0, -28, 0, -11, 0, -4, 0, 0],
                  scaleX: [0.92, 1.14, 0.96, 1.08, 0.98, 1.03, 0.99, 1.01, 1],
                  scaleY: [1.1, 0.82, 1.04, 0.9, 1.02, 0.96, 1.01, 0.99, 1],
                }
              : { opacity: 0, y: -75, scaleX: 0.92, scaleY: 1.1 }
          }
          transition={{ duration: 0.92, times: BALL_BOUNCE_TIMES, ease: 'easeInOut' }}
          style={{ transform: 'translateZ(16px)', transformOrigin: '50% 100%' }}
          className="w-full max-w-md mx-auto"
        >
          <div className={revealStep >= 5 ? 'levitate-2' : ''}>
            <div className="mx-auto mt-3.5 mb-3 h-px w-[82%] bg-white/35" />
            <p className="text-[11px] sm:text-xs md:text-sm font-medium tracking-[0.2em] sm:tracking-[0.26em] text-[#8E8E93] uppercase">
              MARKETING • GRAPHIC DESIGN • BRANDING
            </p>
          </div>
        </motion.div>

        {/* Step 5: Red pill button "Explore ↓" — Ball Drop + Squash-and-Stretch + Bouncy Hover/Tap */}
        <motion.div
          initial={false}
          animate={
            revealStep >= 5
              ? {
                  opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
                  y: [-85, 0, -32, 0, -12, 0, -4, 0, 0],
                  scaleX: [0.9, 1.18, 0.94, 1.1, 0.97, 1.04, 0.99, 1.01, 1],
                  scaleY: [1.12, 0.78, 1.06, 0.88, 1.03, 0.94, 1.01, 0.98, 1],
                }
              : { opacity: 0, y: -85, scaleX: 0.9, scaleY: 1.12 }
          }
          transition={{ duration: 0.95, times: BALL_BOUNCE_TIMES, ease: 'easeInOut' }}
          style={{ transform: 'translateZ(50px)', transformOrigin: '50% 100%' }}
          className="mt-9 sm:mt-11"
        >
          <div className={revealStep >= 5 ? 'levitate-1' : ''}>
            <motion.button
              type="button"
              onClick={onExploreClick}
              {...BOUNCY_BUTTON_MOTION}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E60000] px-9 py-4 text-sm sm:text-base font-display font-bold tracking-wider uppercase text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60000] cursor-pointer whitespace-nowrap shrink-0"
              style={{
                boxShadow: '0 20px 45px rgba(230, 0, 0, 0.45)',
              }}
            >
              Explore ↓
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
