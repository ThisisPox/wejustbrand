import React, { useRef } from 'react';
import { motion } from 'motion/react';

interface ClientLogo {
  id: number;
  name: string;
  src: string;
  imgClassName: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 1,
    name: 'TECHNA',
    src: '/assets/aistudio/IMG-20261202-WA1707_66800ec5.jpg',
    imgClassName: 'w-full h-full object-contain p-3.5',
  },
  {
    id: 2,
    name: 'Vada',
    src: '/assets/aistudio/IMG-20261202-WA2623_2e321d49.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
  {
    id: 3,
    name: 'The Taste Foodie',
    src: '/assets/aistudio/IMG-20261202-WA5570_d2ff767a.jpg',
    imgClassName: 'w-full h-full object-contain p-2.5',
  },
  {
    id: 4,
    name: 'The Klatch Show',
    src: '/assets/aistudio/IMG-20261202-WA6821_d470c718.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
  {
    id: 5,
    name: 'BOPHELO',
    src: '/assets/aistudio/IMG-20261202-WA6434_a277e949.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
  {
    id: 6,
    name: 'Game-Us',
    src: '/assets/aistudio/IMG-20261202-WA3474_4fd2c1b8.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
  {
    id: 7,
    name: 'RoomNest',
    src: '/assets/aistudio/IMG-20261202-WA3283_9b3aa08a.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
  {
    id: 8,
    name: 'BBM-GO',
    src: '/assets/aistudio/IMG-20261202-WA5255_4afa8abb.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
  {
    id: 9,
    name: 'AU Share Cup',
    src: '/assets/aistudio/IMG-20261202-WA4371_098d9c9b.jpg',
    imgClassName: 'w-full h-full object-contain p-2',
  },
  {
    id: 10,
    name: 'TasteBuds',
    src: '/assets/aistudio/IMG-20261203-WA7398_1014ea07.jpg',
    imgClassName: 'w-full h-full object-contain p-2',
  },
  {
    id: 11,
    name: 'STAY TRUE — VERUS FURAHA',
    src: '/assets/aistudio/IMG-20261203-WA9822_181f384e.jpg',
    imgClassName: 'w-full h-full object-contain p-3',
  },
];

const MarqueeLogoCard: React.FC<{ logo: ClientLogo }> = ({ logo }) => {
  return (
    <div className="group shrink-0 py-4">
      <div
        className="w-40 h-28 sm:w-52 sm:h-36 rounded-2xl bg-white border border-white/20 overflow-hidden flex items-center justify-center grayscale transition-all duration-300 ease-out group-hover:-translate-y-2 group-hover:scale-105 group-hover:shadow-[0_18px_45px_rgba(255,255,255,0.28)]"
      >
        <img
          src={logo.src}
          alt={logo.name}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          draggable={false}
          className={`pointer-events-none select-none contrast-110 ${logo.imgClassName}`}
        />
      </div>
    </div>
  );
};

export const ClientsStage: React.FC = () => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const spot = spotlightRef.current;
    if (!spot) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.opacity = '1';
    spot.style.transform = `translate3d(${x - 260}px, ${y - 260}px, 0)`;
  };

  const handleMouseLeave = () => {
    const spot = spotlightRef.current;
    if (!spot) return;
    spot.style.opacity = '0';
  };

  return (
    <section
      id="clients"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full bg-black py-24 sm:py-28 overflow-hidden border-t border-white/10"
    >
      {/* Mouse-Following Soft White Spotlight (GPU transform only, Clients section only) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-0 left-0 w-[520px] h-[520px] rounded-full opacity-0 transition-opacity duration-300 z-0"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 36%, rgba(0,0,0,0) 70%)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Smooth Scroll Fade-Up Container */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <div className="text-center px-5 mb-12 sm:mb-14">
          <p className="text-xs font-display font-bold uppercase tracking-[0.32em] text-white/55">
            Featured Partners
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl tracking-[0.14em] text-white uppercase">
            OUR CLIENTS
          </h2>
        </div>

        {/* Seamless Infinite Left-to-Right Marquee (Pause on Hover, Zero Gaps) */}
        <div className="marquee-wrapper relative w-full overflow-hidden">
          {/* Soft black edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-black to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-black to-transparent z-20"
          />

          <div className="marquee-ltr-track">
            {/* Track Half A */}
            <div className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0">
              {CLIENT_LOGOS.map((logo) => (
                <MarqueeLogoCard key={`a-${logo.id}`} logo={logo} />
              ))}
            </div>

            {/* Track Half B (identical clone for seamless infinite left-to-right loop) */}
            <div className="flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 shrink-0" aria-hidden="true">
              {CLIENT_LOGOS.map((logo) => (
                <MarqueeLogoCard key={`b-${logo.id}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
