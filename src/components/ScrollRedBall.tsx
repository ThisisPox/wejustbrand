import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';

gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);

interface ScrollRedBallProps {
  introDone: boolean;
  introKey: number;
}

export const ScrollRedBall: React.FC<ScrollRedBallProps> = ({ introDone, introKey }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const introLayerRef = useRef<HTMLDivElement | null>(null);
  const scrollLayerRef = useRef<HTMLDivElement | null>(null);
  const bounceLayerRef = useRef<HTMLDivElement | null>(null);
  const outroLayerRef = useRef<HTMLDivElement | null>(null);
  const stretchLayerRef = useRef<HTMLDivElement | null>(null);
  const dragBallRef = useRef<HTMLDivElement | null>(null);
  const spinVisualRef = useRef<HTMLDivElement | null>(null);

  const inOutroRef = useRef(false);
  const isPlaygroundActiveRef = useRef(false);
  const introPlayedKeyRef = useRef<number>(-1);

  // Set up ScrollTrigger scrub, scroll velocity stretch, stop-scroll squeeze/stretch bounce, and outro scale 1.3 landing
  useEffect(() => {
    const scrollLayer = scrollLayerRef.current;
    const bounceLayer = bounceLayerRef.current;
    const outroLayer = outroLayerRef.current;
    const stretchLayer = stretchLayerRef.current;
    const introLayer = introLayerRef.current;
    const container = containerRef.current;
    if (
      !scrollLayer ||
      !bounceLayer ||
      !outroLayer ||
      !stretchLayer ||
      !introLayer ||
      !container ||
      typeof window === 'undefined'
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set(container, { opacity: 0.18 });
      return;
    }

    let stopTimer: number | null = null;
    let lastDir = 1;
    let lastScrollY = window.scrollY;

    const scaleXTo = gsap.quickTo(stretchLayer, 'scaleX', { duration: 0.18, ease: 'power2.out' });
    const scaleYTo = gsap.quickTo(stretchLayer, 'scaleY', { duration: 0.18, ease: 'power2.out' });

    const ctx = gsap.context(() => {
      // 1 & 2. FALLING & GOING UP: Scrubbed Y tied to full website height (down -> down, up -> up)
      gsap.fromTo(
        scrollLayer,
        { y: 0 },
        {
          y: () => Math.round(window.innerHeight * 0.68),
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.18,
            invalidateOnRefresh: true,
          },
        }
      );

      // 3. SCROLL VELOCITY STRETCH + STOPPING SQUEEZE/STRETCH BOUNCES
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const currentY = window.scrollY;
          if (Math.abs(currentY - lastScrollY) < 1) return;
          lastScrollY = currentY;
          lastDir = self.direction;

          // Skip scroll bounce/opacity override while user is actively playing with the ball
          if (isPlaygroundActiveRef.current) return;

          // Ensure ball is visible at 0.18 immediately if user starts scrolling
          gsap.set(container, { opacity: 0.18 });

          // Real-time volume-preserving stretch while moving fast vertically
          const speed = Math.min(1, Math.abs(self.getVelocity()) / 2200);
          const sy = 1 + speed * 0.34;
          const sx = 1 / Math.sqrt(sy);
          scaleXTo(sx);
          scaleYTo(sy);

          if (stopTimer !== null) {
            window.clearTimeout(stopTimer);
          }

          gsap.to(bounceLayer, {
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.12,
            overwrite: true,
            force3D: true,
          });

          if (inOutroRef.current) return;

          stopTimer = window.setTimeout(() => {
            if (inOutroRef.current || isPlaygroundActiveRef.current) return;
            scaleXTo(1);
            scaleYTo(1);

            const dirSign = lastDir >= 0 ? -1 : 1;
            gsap
              .timeline({ overwrite: true })
              .to(bounceLayer, {
                y: 0,
                scaleX: 1.32,
                scaleY: 0.72,
                duration: 0.11,
                ease: 'power2.out',
                force3D: true,
              })
              .to(bounceLayer, {
                y: dirSign * 54,
                scaleX: 0.84,
                scaleY: 1.22,
                duration: 0.22,
                ease: 'power2.out',
                force3D: true,
              })
              .to(bounceLayer, {
                y: 0,
                scaleX: 1.22,
                scaleY: 0.8,
                duration: 0.18,
                ease: 'power2.in',
                force3D: true,
              })
              .to(bounceLayer, {
                y: dirSign * 24,
                scaleX: 0.9,
                scaleY: 1.12,
                duration: 0.17,
                ease: 'power2.out',
                force3D: true,
              })
              .to(bounceLayer, {
                y: 0,
                scaleX: 1.12,
                scaleY: 0.9,
                duration: 0.14,
                ease: 'power2.in',
                force3D: true,
              })
              .to(bounceLayer, {
                y: dirSign * 8,
                scaleX: 0.96,
                scaleY: 1.05,
                duration: 0.12,
                ease: 'power2.out',
                force3D: true,
              })
              .to(bounceLayer, {
                y: 0,
                scaleX: 1,
                scaleY: 1,
                duration: 0.16,
                ease: 'bounce.out',
                force3D: true,
              });
          }, 130);
        },
      });

      // 4. FOOTER LANDING: Bounce + heavy landing squeeze, settle at scale 1.3; shrink back to 1 when scrolling up
      ScrollTrigger.create({
        trigger: '#outro',
        start: 'top 78%',
        onEnter: () => {
          inOutroRef.current = true;
          if (stopTimer !== null) {
            window.clearTimeout(stopTimer);
            stopTimer = null;
          }
          scaleXTo(1);
          scaleYTo(1);
          gsap.killTweensOf(bounceLayer);
          gsap.set(bounceLayer, { y: 0, scaleX: 1, scaleY: 1 });
          gsap
            .timeline({ overwrite: true })
            .fromTo(
              outroLayer,
              { y: -38, scaleX: 0.86, scaleY: 1.18 },
              {
                y: 12,
                scaleX: 1.62,
                scaleY: 0.96,
                duration: 0.28,
                ease: 'power2.in',
                force3D: true,
              }
            )
            .to(outroLayer, {
              y: -8,
              scaleX: 1.18,
              scaleY: 1.42,
              duration: 0.22,
              ease: 'power2.out',
              force3D: true,
            })
            .to(outroLayer, {
              y: 12,
              scaleX: 1.38,
              scaleY: 1.22,
              duration: 0.18,
              ease: 'power2.in',
              force3D: true,
            })
            .to(outroLayer, {
              y: 12,
              scaleX: 1.3,
              scaleY: 1.3,
              duration: 0.35,
              ease: 'bounce.out',
              force3D: true,
            });
        },
        onLeaveBack: () => {
          inOutroRef.current = false;
          gsap.to(outroLayer, {
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.35,
            ease: 'power2.out',
            overwrite: true,
            force3D: true,
          });
        },
      });
    }, containerRef);

    return () => {
      if (stopTimer !== null) window.clearTimeout(stopTimer);
      ctx.revert();
    };
  }, [introKey]);

  // 5. PLAYGROUND: Draggable, spinnable, tossable red ball with screen-edge physics bounces & bounce.out return
  useEffect(() => {
    const ballEl = dragBallRef.current;
    const spinEl = spinVisualRef.current;
    const container = containerRef.current;
    const outroLayer = outroLayerRef.current;
    if (!ballEl || !spinEl || !container || !outroLayer || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    InertiaPlugin.track(ballEl, 'x,y');

    let currentRot = 0;
    let tickerFn: (() => void) | null = null;
    let settleTween: gsap.core.Tween | null = null;

    const stopTicker = () => {
      if (tickerFn) {
        gsap.ticker.remove(tickerFn);
        tickerFn = null;
      }
    };

    const settleBackHome = () => {
      stopTicker();
      settleTween = gsap.to(ballEl, {
        x: 0,
        y: 0,
        duration: 0.95,
        ease: 'bounce.out',
        force3D: true,
        overwrite: true,
        onComplete: () => {
          isPlaygroundActiveRef.current = false;
          gsap.to(container, { opacity: 0.18, duration: 0.35, ease: 'power2.out' });
        },
      });
      gsap.to(spinEl, {
        scaleX: 1,
        scaleY: 1,
        rotation: Math.round(currentRot / 360) * 360,
        duration: 0.75,
        ease: 'elastic.out(1, 0.5)',
        force3D: true,
        overwrite: 'auto',
      });
    };

    const instances = Draggable.create(ballEl, {
      type: 'x,y',
      allowEventDefault: false,
      onPress() {
        stopTicker();
        if (settleTween) {
          settleTween.kill();
          settleTween = null;
        }
        gsap.killTweensOf(ballEl);
        isPlaygroundActiveRef.current = true;
        gsap.to(container, { opacity: 0.42, duration: 0.16, ease: 'power2.out' });
        gsap.to(spinEl, { scaleX: 1.08, scaleY: 0.94, duration: 0.14, ease: 'power2.out' });
      },
      onDrag() {
        currentRot += this.deltaX * 0.9 - this.deltaY * 0.35;
        gsap.set(spinEl, { rotation: currentRot, force3D: true });
      },
      onRelease() {
        let vx = InertiaPlugin.getVelocity(ballEl, 'x') || 0;
        let vy = InertiaPlugin.getVelocity(ballEl, 'y') || 0;
        let vRot = vx * 0.45 - vy * 0.18;

        // If gentle drop without strong toss, bounce right back into place
        if (Math.hypot(vx, vy) < 110) {
          settleBackHome();
          return;
        }

        // Clamp explosive velocities for mobile comfort
        vx = gsap.utils.clamp(-2400, 2400, vx);
        vy = gsap.utils.clamp(-2400, 2400, vy);

        // Compute home offset relative to viewport so we can bounce cleanly off all 4 screen edges
        const x = Number(gsap.getProperty(ballEl, 'x')) || 0;
        const y = Number(gsap.getProperty(ballEl, 'y')) || 0;
        const curRect = ballEl.getBoundingClientRect();
        const homeLeft = curRect.left - x;
        const homeTop = curRect.top - y;
        const ballW = curRect.width;
        const ballH = curRect.height;

        let posX = x;
        let posY = y;
        let elapsed = 0;

        stopTicker();
        tickerFn = () => {
          const dt = Math.min(0.032, gsap.ticker.deltaRatio(60) / 60);
          elapsed += dt;

          posX += vx * dt;
          posY += vy * dt;
          currentRot += vRot * dt;

          // Smooth air resistance
          const damping = Math.pow(0.982, gsap.ticker.deltaRatio(60));
          vx *= damping;
          vy *= damping;
          vRot *= damping;

          const minX = -homeLeft;
          const maxX = window.innerWidth - ballW - homeLeft;
          const minY = -homeTop;
          const maxY = window.innerHeight - ballH - homeTop;

          // Left / Right screen edge collision + squeeze
          if (posX <= minX) {
            posX = minX;
            vx = Math.abs(vx) * 0.78;
            vRot = -vRot * 0.8;
            gsap.fromTo(
              spinEl,
              { scaleX: 0.72, scaleY: 1.3 },
              { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }
            );
          } else if (posX >= maxX) {
            posX = maxX;
            vx = -Math.abs(vx) * 0.78;
            vRot = -vRot * 0.8;
            gsap.fromTo(
              spinEl,
              { scaleX: 0.72, scaleY: 1.3 },
              { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }
            );
          }

          // Top / Bottom screen edge collision + squeeze
          if (posY <= minY) {
            posY = minY;
            vy = Math.abs(vy) * 0.78;
            gsap.fromTo(
              spinEl,
              { scaleX: 1.3, scaleY: 0.72 },
              { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }
            );
          } else if (posY >= maxY) {
            posY = maxY;
            vy = -Math.abs(vy) * 0.78;
            gsap.fromTo(
              spinEl,
              { scaleX: 1.3, scaleY: 0.72 },
              { scaleX: 1, scaleY: 1, duration: 0.35, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' }
            );
          }

          gsap.set(ballEl, { x: posX, y: posY, force3D: true });
          gsap.set(spinEl, { rotation: currentRot, force3D: true });

          if (Math.hypot(vx, vy) < 55 || elapsed > 1.7) {
            settleBackHome();
          }
        };

        gsap.ticker.add(tickerFn);
      },
    });

    return () => {
      stopTicker();
      if (settleTween) settleTween.kill();
      InertiaPlugin.untrack(ballEl);
      instances.forEach((d) => d.kill());
    };
  }, [introKey]);

  // Intro drop with vertical stretch & floor impact squeeze after hero text reveals
  useEffect(() => {
    const introLayer = introLayerRef.current;
    const container = containerRef.current;
    if (!introLayer || !container || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      gsap.set(container, { opacity: 0.18 });
      gsap.set(introLayer, { y: 0, scaleX: 1, scaleY: 1 });
      return;
    }

    if (!introDone) {
      introPlayedKeyRef.current = -1;
      if (window.scrollY < 10) {
        gsap.set(container, { opacity: 0 });
        gsap.set(introLayer, {
          y: -Math.round(window.innerHeight * 0.45),
          scaleX: 0.82,
          scaleY: 1.24,
        });
      }
      return;
    }

    if (introPlayedKeyRef.current === introKey) return;
    introPlayedKeyRef.current = introKey;

    if (window.scrollY > 10) {
      gsap.set(container, { opacity: 0.18 });
      gsap.set(introLayer, { y: 0, scaleX: 1, scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(container, {
        opacity: 0.18,
        duration: 0.3,
        delay: 0.2,
        ease: 'power2.out',
      });
      gsap
        .timeline({ delay: 0.2 })
        .fromTo(
          introLayer,
          { y: -Math.round(window.innerHeight * 0.45), scaleX: 0.8, scaleY: 1.26 },
          { y: 0, scaleX: 1.32, scaleY: 0.72, duration: 0.36, ease: 'power2.in', force3D: true }
        )
        .to(introLayer, {
          y: -52,
          scaleX: 0.86,
          scaleY: 1.18,
          duration: 0.22,
          ease: 'power2.out',
          force3D: true,
        })
        .to(introLayer, {
          y: 0,
          scaleX: 1.18,
          scaleY: 0.84,
          duration: 0.18,
          ease: 'power2.in',
          force3D: true,
        })
        .to(introLayer, {
          y: -18,
          scaleX: 0.94,
          scaleY: 1.07,
          duration: 0.14,
          ease: 'power2.out',
          force3D: true,
        })
        .to(introLayer, {
          y: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.22,
          ease: 'bounce.out',
          force3D: true,
        });
    }, containerRef);

    return () => ctx.revert();
  }, [introDone, introKey]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex justify-center select-none"
      style={{ opacity: 0 }}
    >
      <div className="pt-[8vh] sm:pt-[10vh]">
        <div ref={introLayerRef} style={{ transformOrigin: '50% 100%', willChange: 'transform' }}>
          <div ref={scrollLayerRef} style={{ willChange: 'transform' }}>
            <div ref={bounceLayerRef} style={{ transformOrigin: '50% 100%', willChange: 'transform' }}>
              <div ref={outroLayerRef} style={{ transformOrigin: '50% 100%', willChange: 'transform' }}>
                <div ref={stretchLayerRef} style={{ transformOrigin: '50% 50%', willChange: 'transform' }}>
                  {/* pointer-events-auto ONLY on the ball itself so it can be dragged/tossed from open spaces without blocking text */}
                  <div
                    ref={dragBallRef}
                    className="pointer-events-auto cursor-grab active:cursor-grabbing touch-none"
                    style={{ willChange: 'transform' }}
                  >
                    <div
                      ref={spinVisualRef}
                      className="relative w-22 h-22 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full bg-[#E11D2E] flex items-center justify-center"
                      style={{
                        boxShadow: '0 0 55px rgba(225, 29, 46, 0.4)',
                        willChange: 'transform',
                      }}
                    >
                      {/* Subtle inner crescent so spin motion reads clearly without altering color */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none w-[72%] h-[72%] rounded-full border-t-2 border-white/30"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
