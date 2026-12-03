import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { RedCircleLogo, WjbImageLogo } from './WjbLogo';
import { BOUNCY_TAP_MOTION } from './BounceMotion';
import { MagneticButton } from './MagneticButton';
import { ShineCta } from './GsapInteractive';

interface OutroSectionProps {
  onReplayIntro: () => void;
}

type OutroPhase =
  | 'idle'
  | 'drop-slogan'
  | 'drop-brand'
  | 'drop-wjb'
  | 'circle-bounce-1'
  | 'blackout'
  | 'endcard';

export const OutroSection: React.FC<OutroSectionProps> = ({ onReplayIntro }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.45 });

  const [outroRunKey, setOutroRunKey] = useState(0);
  const [phase, setPhase] = useState<OutroPhase>('idle');

  const [ballState, setBallState] = useState({
    active: false,
    x: 0,
    y: 0,
    scale: 1,
    scaleX: 1,
    scaleY: 1,
    opacity: 1,
    showCutouts: true,
  });

  useEffect(() => {
    if (!inView && outroRunKey === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setPhase('endcard');
      return;
    }

    let rafId = 0;
    const timers: number[] = [];

    setPhase('idle');
    setBallState((s) => ({ ...s, active: false }));

    // 1. Reverse order: Slogan first, then WE JUST BRAND, then W j B, leaving only red circle
    timers.push(window.setTimeout(() => setPhase('drop-slogan'), 450));
    timers.push(window.setTimeout(() => setPhase('drop-brand'), 850));
    timers.push(window.setTimeout(() => setPhase('drop-wjb'), 1250));

    // 2. Red circle bounces off, bounces on floor 2-3 times, bounces back on, bounces off & shrinks
    timers.push(
      window.setTimeout(() => {
        setPhase('circle-bounce-1');
        const start = performance.now();

        const animateCircle = (now: number) => {
          const t = (now - start) / 1000;

          const floorY = 148;
          const homeX = 24; // aligned above lowercase j dot (56.5385% of ~380px)
          const homeY = -66;

          if (t < 0.42) {
            const p = t / 0.42;
            const arcLift = Math.sin(p * Math.PI) * 38;
            const x = homeX - 74 * p;
            const y = homeY + (floorY - homeY) * (p * p) - arcLift * (1 - p);
            const sx = p > 0.85 ? 1 + 0.24 * ((p - 0.85) / 0.15) : 1;
            const sy = p > 0.85 ? 1 - 0.2 * ((p - 0.85) / 0.15) : 1;
            setBallState({
              active: true,
              x,
              y,
              scale: 1,
              scaleX: sx,
              scaleY: sy,
              opacity: 1,
              showCutouts: true,
            });
          } else if (t < 0.8) {
            const p = (t - 0.42) / 0.38;
            const arc = 4 * p * (1 - p);
            const x = -50 - 55 * p;
            const y = floorY - 96 * arc;
            let sx = 1;
            let sy = 1;
            if (p < 0.15) {
              sx = 1 + 0.25 * (1 - p / 0.15);
              sy = 1 - 0.22 * (1 - p / 0.15);
            } else if (p > 0.86) {
              sx = 1 + 0.2 * ((p - 0.86) / 0.14);
              sy = 1 - 0.18 * ((p - 0.86) / 0.14);
            }
            setBallState({
              active: true,
              x,
              y,
              scale: 1,
              scaleX: sx,
              scaleY: sy,
              opacity: 1,
              showCutouts: false,
            });
          } else if (t < 1.12) {
            const p = (t - 0.8) / 0.32;
            const arc = 4 * p * (1 - p);
            const x = -105 + 48 * p;
            const y = floorY - 54 * arc;
            let sx = 1;
            let sy = 1;
            if (p < 0.16) {
              sx = 1 + 0.2 * (1 - p / 0.16);
              sy = 1 - 0.18 * (1 - p / 0.16);
            } else if (p > 0.86) {
              sx = 1 + 0.16 * ((p - 0.86) / 0.14);
              sy = 1 - 0.14 * ((p - 0.86) / 0.14);
            }
            setBallState({
              active: true,
              x,
              y,
              scale: 1,
              scaleX: sx,
              scaleY: sy,
              opacity: 1,
              showCutouts: false,
            });
          } else if (t < 1.62) {
            const p = (t - 1.12) / 0.5;
            const eased = 1 - Math.pow(1 - p, 3);
            const jumpArc = Math.sin(p * Math.PI) * 84;
            const x = -57 + (homeX - -57) * eased;
            const y = floorY + (homeY - floorY) * eased - jumpArc;
            let sx = 1;
            let sy = 1;
            if (p > 0.84) {
              const wob = Math.sin(((p - 0.84) / 0.16) * Math.PI);
              sx = 1 + 0.22 * wob;
              sy = 1 - 0.18 * wob;
            }
            setBallState({
              active: true,
              x,
              y,
              scale: 1,
              scaleX: sx,
              scaleY: sy,
              opacity: 1,
              showCutouts: p > 0.7,
            });
          } else if (t < 1.82) {
            setBallState({
              active: true,
              x: homeX,
              y: homeY,
              scale: 1,
              scaleX: 1,
              scaleY: 1,
              opacity: 1,
              showCutouts: true,
            });
          } else if (t < 3.25) {
            const p = (t - 1.82) / 1.43;
            const sub = p * 3;
            const bounceIdx = Math.min(2, Math.floor(sub));
            const localP = sub - bounceIdx;
            const peakHeights = [105, 62, 32];
            const arc = 4 * localP * (1 - localP);
            const baseFloor = homeY + (floorY - homeY) * Math.min(1, p * 1.6);
            const y = baseFloor - peakHeights[bounceIdx] * arc;
            const x = homeX + p * 190;
            const shrinkScale = Math.max(0, 1 - Math.pow(p, 1.1));
            const fadeOpacity = p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.28) : 1;
            const squash = localP > 0.85 || localP < 0.12 ? 0.16 : 0;

            setBallState({
              active: true,
              x,
              y,
              scale: shrinkScale,
              scaleX: 1 + squash,
              scaleY: 1 - squash * 0.85,
              opacity: fadeOpacity,
              showCutouts: false,
            });
          } else {
            setBallState((s) => ({ ...s, active: false, opacity: 0 }));
            setPhase('blackout');
            return;
          }

          rafId = requestAnimationFrame(animateCircle);
        };

        rafId = requestAnimationFrame(animateCircle);
      }, 1720)
    );

    timers.push(window.setTimeout(() => setPhase('endcard'), 5450));

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [inView, outroRunKey]);

  const sloganGone =
    phase === 'drop-slogan' ||
    phase === 'drop-brand' ||
    phase === 'drop-wjb' ||
    phase === 'circle-bounce-1' ||
    phase === 'blackout' ||
    phase === 'endcard';

  const brandGone =
    phase === 'drop-brand' ||
    phase === 'drop-wjb' ||
    phase === 'circle-bounce-1' ||
    phase === 'blackout' ||
    phase === 'endcard';

  const wjbGone =
    phase === 'drop-wjb' ||
    phase === 'circle-bounce-1' ||
    phase === 'blackout' ||
    phase === 'endcard';

  const circleReplacedByBall =
    phase === 'circle-bounce-1' || phase === 'blackout' || phase === 'endcard';

  return (
    <section
      ref={sectionRef}
      id="outro"
      className="stage-perspective relative min-h-[85svh] w-full bg-transparent border-t border-white/10 flex flex-col items-center justify-center px-4 sm:px-6 py-24 overflow-hidden"
    >
      {/* Active Reverse-Intro Stage */}
      {phase !== 'blackout' && phase !== 'endcard' && (
        <div className="preserve-3d relative flex flex-col items-center text-center max-w-4xl mx-auto">
          {ballState.active && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-30"
              style={{
                width: '62px',
                height: '62px',
                opacity: ballState.opacity,
                transform: `translate(-50%, -50%) translate3d(${ballState.x}px, ${ballState.y}px, 0) scale(${
                  ballState.scale * ballState.scaleX
                }, ${ballState.scale * ballState.scaleY})`,
                willChange: 'transform, opacity',
              }}
            >
              {ballState.showCutouts ? (
                <RedCircleLogo className="w-full h-full" showCutouts={true} />
              ) : (
                <div
                  className="w-[80%] h-[80%] m-[10%] rounded-full bg-[#E60000]"
                  style={{ boxShadow: '0 20px 50px rgba(230,0,0,0.45)' }}
                />
              )}
            </div>
          )}

          {/* Official W j B vector lockup matching attached logo */}
          <div className="relative w-[240px] sm:w-[320px] md:w-[380px] aspect-[520/220]">
            {/* Red Circle above lowercase j */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: '56.5385%',
                top: '18.1818%',
                width: '16.346%',
                height: '38.636%',
                opacity: circleReplacedByBall ? 0 : 1,
              }}
            >
              <RedCircleLogo className="w-full h-full" showCutouts={true} />
            </div>

            <motion.svg
              viewBox="0 0 520 220"
              className="w-full h-full overflow-visible"
              animate={
                wjbGone
                  ? {
                      y: [0, -24, 150],
                      scaleX: [1, 0.94, 1.15],
                      scaleY: [1, 1.08, 0.72],
                      opacity: [1, 1, 0],
                    }
                  : { y: 0, scaleX: 1, scaleY: 1, opacity: 1 }
              }
              transition={{ duration: 0.48, ease: 'easeInOut' }}
              aria-label="WJB"
              role="img"
            >
              <path
                d="M10,36 L44,36 L72,150 L95,36 L121,36 L144,150 L172,36 L206,36 L162,198 L129,198 L108,106 L87,198 L54,198 Z"
                fill="#FFFFFF"
              />
              <path
                d="M276,82 Q294,91 312,82 L312,154 C312,188 292,206 258,206 C240,206 226,200 218,191 L235,168 C243,175 250,178 258,178 C271,178 276,169 276,154 Z"
                fill="#FFFFFF"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M368,36 L450,36 C479,36 497,50 497,75 C497,91 488,103 473,109 C492,115 504,130 504,151 C504,180 482,198 448,198 L368,198 Z M400,62 L400,99 L444,99 C458,99 466,92 466,80 C466,68 458,62 444,62 Z M400,124 L400,172 L448,172 C464,172 473,164 473,148 C473,132 464,124 448,124 Z"
                fill="#FFFFFF"
              />
            </motion.svg>
          </div>

          <motion.p
            animate={
              brandGone
                ? {
                    y: [0, -20, 120],
                    scaleX: [1, 0.94, 1.15],
                    scaleY: [1, 1.06, 0.78],
                    opacity: [1, 1, 0],
                  }
                : { y: 0, scaleX: 1, scaleY: 1, opacity: 1 }
            }
            transition={{ duration: 0.44, ease: 'easeInOut' }}
            className="mt-5 font-display font-black text-white text-lg sm:text-2xl md:text-3xl tracking-[0.32em] uppercase pl-[0.32em]"
          >
            WE JUST BRAND
          </motion.p>

          <motion.div
            animate={
              sloganGone
                ? {
                    y: [0, -18, 110],
                    scaleX: [1, 0.94, 1.14],
                    scaleY: [1, 1.06, 0.78],
                    opacity: [1, 1, 0],
                  }
                : { y: 0, scaleX: 1, scaleY: 1, opacity: 1 }
            }
            transition={{ duration: 0.42, ease: 'easeInOut' }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="mx-auto mt-3 mb-2.5 h-px w-[80%] bg-white/35" />
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.24em] text-[#8E8E93] uppercase">
              MARKETING • GRAPHIC DESIGN • BRANDING
            </p>
          </motion.div>
        </div>
      )}

      {/* Final End Card: Official Logo Image fades back in slowly */}
      {phase === 'endcard' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="preserve-3d flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          <div className="float-3d-subtle preserve-3d">
            <WjbImageLogo className="w-[260px] sm:w-[340px] md:w-[400px] h-auto" />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <ShineCta>
                <motion.button
                  type="button"
                  onClick={onReplayIntro}
                  {...BOUNCY_TAP_MOTION}
                  className="inline-flex items-center justify-center rounded-full bg-[#E60000] px-8 py-4 text-sm font-display font-bold uppercase tracking-wider text-white cursor-pointer whitespace-nowrap shrink-0"
                  style={{ boxShadow: '0 20px 45px rgba(230, 0, 0, 0.42)' }}
                >
                  Replay Intro ↻
                </motion.button>
              </ShineCta>
            </MagneticButton>

            <MagneticButton>
              <ShineCta>
                <motion.button
                  type="button"
                  onClick={() => setOutroRunKey((k) => k + 1)}
                  {...BOUNCY_TAP_MOTION}
                  className="inline-flex items-center justify-center rounded-full bg-black border border-white/25 hover:border-[#E60000] px-7 py-4 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white/85 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Replay Outro ↻
                </motion.button>
              </ShineCta>
            </MagneticButton>
          </div>
        </motion.div>
      )}
    </section>
  );
};
