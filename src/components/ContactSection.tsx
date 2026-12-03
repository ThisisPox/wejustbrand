import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import { WjbImageLogo } from './WjbLogo';
import { BounceDrop, BOUNCY_BUTTON_MOTION, BOUNCY_TAP_MOTION } from './BounceMotion';
import { MagneticButton } from './MagneticButton';
import { ShineCta } from './GsapInteractive';

interface ContactSectionProps {
  onReplayIntro: () => void;
}

const WHATSAPP_URL =
  'https://wa.me/27678541485?text=Hi%20WE%20JUST%20BRAND%2C%20I%20want%20to%20enquire';

export const ContactSection: React.FC<ContactSectionProps> = ({ onReplayIntro }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  return (
    <section
      id="contact"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="stage-perspective relative w-full pt-28 pb-14 sm:pt-36 sm:pb-16 px-5 sm:px-8 bg-transparent border-t border-white/10 overflow-hidden"
    >
      {/* 3D Perspective Stage Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[340px] rounded-full bg-[#E60000]/12 blur-[110px]"
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div
          className="preserve-3d transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* 1. Title bounces in first */}
          <BounceDrop
            delay={0}
            dropHeight={105}
            idleClassName="levitate-1"
            style={{ transform: 'translateZ(36px)' }}
          >
            <p className="text-xs font-display font-bold uppercase tracking-[0.32em] text-[#E60000]">
              Direct Contact
            </p>
            <h2
              className="mt-4 font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white text-balance"
              style={{
                textShadow: '0 24px 50px rgba(0,0,0,0.95)',
              }}
            >
              Let&apos;s Build Your Brand
            </h2>
          </BounceDrop>

          {/* 2. Phone line text bounces in next */}
          <BounceDrop
            delay={0.22}
            dropHeight={85}
            idleClassName="levitate-2"
            style={{ transform: 'translateZ(20px)' }}
          >
            <p className="mt-5 text-sm sm:text-base text-white/65 tracking-wide">
              WhatsApp Direct Line:{' '}
              <span className="text-white font-semibold">+27 67 854 1485</span>
              {' · '}
              <a
                href="mailto:teamwejustbrand@gmail.com"
                className="text-white font-semibold hover:text-[#E60000] transition-colors break-all"
              >
                teamwejustbrand@gmail.com
              </a>
            </p>
          </BounceDrop>

          {/* 3. Big Red Centered WhatsApp Button bounces in + bounces on hover/tap */}
          <BounceDrop
            delay={0.38}
            dropHeight={95}
            idleClassName="levitate-2"
            className="mt-10 flex justify-center"
            style={{ transform: 'translateZ(52px)' }}
          >
            <MagneticButton>
              <ShineCta>
                <motion.a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...BOUNCY_TAP_MOTION}
                  className="max-w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#E60000] px-6 py-4 sm:px-12 sm:py-6 text-xs sm:text-lg font-display font-black uppercase tracking-wider text-white text-center"
                  style={{
                    boxShadow:
                      '0 26px 65px rgba(230, 0, 0, 0.45), 0 12px 28px rgba(0, 0, 0, 0.9)',
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-6 h-6 sm:w-7 sm:h-7 fill-current shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344c1.469.797 3.125 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                  </svg>
                  <span>Enquire on WhatsApp - +27 67 854 1485</span>
                </motion.a>
              </ShineCta>
            </MagneticButton>
          </BounceDrop>
        </div>

        {/* Quiet Minimal Footer with Number */}
        <BounceDrop
          delay={0.48}
          dropHeight={60}
          idleClassName="float-3d-subtle"
          className="mt-28 pt-8 border-t border-white/10"
        >
          <footer className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <div className="flex items-center">
              <WjbImageLogo className="h-10 w-auto shrink-0" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 tracking-wider uppercase text-center">
              <span>MARKETING • GRAPHIC DESIGN • BRANDING</span>
              <span aria-hidden="true">·</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-[#E60000] transition-colors font-semibold"
              >
                +27 67 854 1485
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:teamwejustbrand@gmail.com"
                className="text-white/80 hover:text-[#E60000] transition-colors font-semibold lowercase"
              >
                teamwejustbrand@gmail.com
              </a>
            </div>

            <motion.button
              type="button"
              onClick={onReplayIntro}
              {...BOUNCY_BUTTON_MOTION}
              className="inline-flex items-center gap-1.5 text-white/65 hover:text-[#E60000] transition-colors uppercase tracking-wider font-display font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Intro ↻</span>
            </motion.button>
          </footer>
        </BounceDrop>
      </div>
    </section>
  );
};
