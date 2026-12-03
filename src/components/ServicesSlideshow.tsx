import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { RedCircleLogo } from './WjbLogo';
import { BALL_BOUNCE_TIMES, BounceDrop, BOUNCY_BUTTON_MOTION, BOUNCY_TAP_MOTION } from './BounceMotion';
import { MagneticButton } from './MagneticButton';
import { ShineCta, useCardHoverJoy } from './GsapInteractive';

const WHATSAPP_URL =
  'https://wa.me/27678541485?text=Hi%20WE%20JUST%20BRAND%2C%20I%20want%20to%20enquire';

interface ServiceSlide {
  id: string;
  indexLabel: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

const SLIDES: ServiceSlide[] = [
  {
    id: 'marketing',
    indexLabel: '01 · DEPARTMENT',
    title: 'MARKETING DEPARTMENT',
    category: 'Campaign & Ad Deliverables',
    description:
      'High-velocity campaign launches, social media ads, and digital funnel assets engineered to capture market attention. We turn brand momentum into consistent audience growth.',
    image: '/assets/aistudio/IMG-20261202-WA1328_158dc0d4.jpg',
    imageAlt: 'WJB Marketing Campaign Launch Posters and Mobile Ad Deliverables',
  },
  {
    id: 'graphic-design',
    indexLabel: '02 · DEPARTMENT',
    title: 'GRAPHIC DESIGN DEPARTMENT',
    category: 'Flyers, Posters, Cards, Menus & Brochures',
    description:
      'Sharp flyers, collection posters, business cards, menus, and editorial brochures designed with unmistakable visual authority. Every piece is crafted print-ready and screen-ready.',
    image: '/assets/aistudio/IMG-20261202-WA3590_e8ba5a9f.jpg',
    imageAlt: 'WJB Graphic Design Grid showing Flyers, Posters, Business Cards, Menus and Brochures',
  },
  {
    id: 'branding',
    indexLabel: '03 · DEPARTMENT',
    title: 'BRANDING DEPARTMENT',
    category: 'Brand Identity & Guidelines Book',
    description:
      'Complete brand identity systems, custom marks, typography hierarchies, and official brand guideline books. Everything your business needs to stay bold and consistent everywhere.',
    image: '/assets/aistudio/IMG-20261202-WA1786_28322e25.jpg',
    imageAlt: 'WJB Brand Identity and Brand Guidelines Book Mockup',
  },
  {
    id: 'photoshoot-content',
    indexLabel: '04 · PRODUCTION',
    title: 'PHOTOSHOOT & CONTENT STUDIO',
    category: 'Studio Shoots, Product Photography & Reels',
    description:
      'Pro studio photography, product shoots, before-and-after content production, and high-converting social reels. Built to elevate how customers experience your product.',
    image: '/assets/aistudio/IMG-20261202-WA3408_1ff42e17.jpg',
    imageAlt: 'WJB Photoshoot Studio, Pro Equipment and Product Content Deliverables',
  },
  {
    id: 'digital-motion',
    indexLabel: '05 · DIGITAL & MOTION',
    title: 'DIGITAL & MOTION DESIGN',
    category: 'Social Posts, Cover Art, Thumbnails & Logo Animation',
    description:
      'Scroll-stopping social posts, music cover art, high-CTR YouTube thumbnails, and kinetic logo animations. Engineered to give your brand motion and presence across every platform.',
    image: '/assets/aistudio/IMG-20261202-WA6970_c1d1f7b5.jpg',
    imageAlt: 'WJB Social Media Posts, Cover Art, YouTube Thumbnails and Logo Animation Grid',
  },
  {
    id: 'web-ecommerce',
    indexLabel: '06 · WEB ARCHITECTURE',
    title: 'WEB & E-COMMERCE DESIGN',
    category: 'One-Page Websites, Landing Pages & Online Stores',
    description:
      'Custom responsive one-page websites, conversion-focused landing pages, and full e-commerce storefronts. Seamless across desktop, tablet, and mobile.',
    image: '/assets/aistudio/IMG-20261202-WA6390_b45d0a49.jpg',
    imageAlt: 'WJB One-Page Website, Mobile Landing Page and Tablet E-Commerce Site Mockups',
  },
  {
    id: 'content-calendar',
    indexLabel: '07 · STRATEGY & FEED',
    title: 'CONTENT CALENDAR & SOCIAL',
    category: 'Monthly Content Planning & Grid Direction',
    description:
      'Structured monthly content calendars, curated Instagram grid architecture, and strategic caption systems. Keeping your brand active, cohesive, and unmistakable every week.',
    image: '/assets/aistudio/IMG-20261202-WA9049_d7132069.jpg',
    imageAlt: 'WJB Content Calendar and Curated Instagram Feed Grid Showcase',
  },
  {
    id: 'print-collateral',
    indexLabel: '08 · PRINT & COLLATERAL',
    title: 'PRINT & COLLATERAL SUITE',
    category: 'Tri-Fold Brochures, Brand Posters & Stationery',
    description:
      'Cohesive tri-fold brochures, studio menus, branded stationery, and presentation collateral. Precision layouts that make physical brand touchpoints unforgettable.',
    image: '/assets/aistudio/IMG-20261202-WA4060_8a3559ce.jpg',
    imageAlt: 'WJB Tri-Fold Brochure, Brand Posters and Business Card Suite',
  },
  {
    id: 'corporate-identity',
    indexLabel: '09 · IDENTITY SUITE',
    title: 'CORPORATE IDENTITY PACK',
    category: 'Brand Cards, Letterheads & Proposals',
    description:
      'Executive brand packs featuring light and dark identity cards, formal letterheads, and client proposal systems tailored for serious brand positioning.',
    image: '/assets/aistudio/IMG-20261202-WA8541_fdd48519.jpg',
    imageAlt: 'WJB Corporate Brand Cards, Business Card and Letterhead Identity Pack',
  },
];

const LEVITATION_CLASSES = ['levitate-1', 'levitate-2'];

const DeliverableTile3D: React.FC<{
  slide: ServiceSlide;
  index: number;
  isActive: boolean;
  onOpen: () => void;
}> = ({ slide, index, isActive, onOpen }) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const baseShadow = isActive
    ? '0 26px 60px rgba(0,0,0,0.95), 0 0 32px rgba(230,0,0,0.28)'
    : '0 22px 48px rgba(0,0,0,0.92)';
  const hoverShadow = isActive
    ? '0 34px 72px rgba(0,0,0,0.98), 0 0 40px rgba(230,0,0,0.42)'
    : '0 34px 72px rgba(0,0,0,0.98), 0 0 28px rgba(255,255,255,0.12)';

  useCardHoverJoy(cardRef, { baseShadow, hoverShadow });

  return (
    <div className="service-card-gsap stage-perspective">
      <div
        className={LEVITATION_CLASSES[index % 2]}
        style={{ animationDelay: `${-(index * 0.55)}s` }}
      >
        <button
          ref={cardRef}
          type="button"
          onClick={onOpen}
          className={`preserve-3d group relative w-full text-left rounded-2xl bg-black border transition-colors duration-200 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60000] ${
            isActive
              ? 'border-[#E60000]'
              : 'border-white/15 hover:border-[#E60000]'
          }`}
          style={{
            boxShadow: baseShadow,
            willChange: 'transform, box-shadow',
          }}
        >
          {/* Image Frame */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
            <img
              src={slide.image}
              alt={slide.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent"
            />
            <span className="absolute top-3 left-3 font-display font-bold text-[10px] tracking-[0.22em] text-white bg-black/80 border border-[#E60000]/70 px-2.5 py-1 rounded-full tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Caption Bar */}
          <div className="p-5 flex items-center justify-between gap-3 bg-black border-t border-white/10">
            <div className="min-w-0">
              <h4 className="font-display font-black text-sm sm:text-base tracking-wide text-white uppercase truncate">
                {slide.title}
              </h4>
              <p className="mt-1 text-xs text-white/60 truncate">{slide.category}</p>
            </div>
            <span className="text-xs font-display font-bold uppercase tracking-wider text-[#E60000] shrink-0 transition-transform duration-200 group-hover:translate-x-1">
              View →
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};

export const ServicesSlideshow: React.FC = () => {
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0 });
  const [waNotice, setWaNotice] = useState(false);
  const [lightboxSlide, setLightboxSlide] = useState<ServiceSlide | null>(null);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const currentIndex = ((virtualIndex % SLIDES.length) + SLIDES.length) % SLIDES.length;
  const slide = SLIDES[currentIndex];

  const handleNext = useCallback(() => {
    setVirtualIndex((i) => i + 1);
  }, []);

  const triggerWhatsApp = useCallback(() => {
    waAnchorRef.current?.click();
    setWaNotice(true);
    window.setTimeout(() => setWaNotice(false), 3500);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxSlide) {
        if (e.key === 'Escape') setLightboxSlide(null);
        return;
      }
      const section = document.getElementById('services');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerWhatsApp();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, triggerWhatsApp, lightboxSlide]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext();
      } else {
        triggerWhatsApp();
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  return (
    <section
      id="services"
      className="relative w-full bg-transparent border-t border-white/10 overflow-hidden"
    >
      {/* Hidden programmatic WhatsApp anchor for Swipe Right / ArrowLeft */}
      <a
        ref={waAnchorRef}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        tabIndex={-1}
      >
        Enquire on WhatsApp
      </a>

      {/* PART 1: Full-Screen 3D Right-to-Left Services Slideshow */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setMouseTilt({ rx: 0, ry: 0 })}
        className="interactive-surface stage-perspective relative min-h-[100svh] w-full flex flex-col justify-between py-16 sm:py-24 px-4 sm:px-8 select-none touch-pan-y"
      >
        {/* Top Section Header & Counter — Ball Bounce In */}
        <div className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 z-10">
          <BounceDrop dropHeight={60} idleClassName="float-3d-subtle">
            <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-[#E60000]">
              Services · 3D Stage
            </p>
          </BounceDrop>
          <BounceDrop delay={0.12} dropHeight={60} idleClassName="float-3d-subtle">
            <div className="font-display font-bold text-xs tracking-[0.25em] text-white/60 tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </div>
          </BounceDrop>
        </div>

        {/* Main 3D Slideshow Viewport (Right -> Left Bouncing Mockups + Staggered Title -> Mockup -> Text -> Buttons) */}
        <div className="stage-perspective relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-8 sm:my-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={virtualIndex}
              exit={{
                opacity: 0,
                x: -360,
                y: [0, -24, 24],
                rotateY: 18,
                scale: 0.9,
                transition: { duration: 0.34, ease: [0.32, 0, 0.67, 0] },
              }}
              className="preserve-3d w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Mockup: Bounces in from the RIGHT, bounces 3 times on the floor with squash-and-stretch, then floats */}
              <div className="lg:col-span-6 flex items-center justify-center order-2 lg:order-1">
                <motion.div
                  initial={{ opacity: 0, x: 340, y: -90, scaleX: 0.9, scaleY: 1.12, rotateY: -24 }}
                  animate={{
                    opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
                    x: [340, 140, 82, 36, 16, 4, 0, 0, 0],
                    y: [-90, 0, -48, 0, -20, 0, -7, 0, 0],
                    scaleX: [0.9, 1.16, 0.94, 1.1, 0.97, 1.05, 0.99, 1.01, 1],
                    scaleY: [1.12, 0.78, 1.06, 0.88, 1.03, 0.94, 1.01, 0.98, 1],
                    rotateY: [-24, -12, -8, -4, -2, 0, 0, 0, 0],
                  }}
                  transition={{
                    duration: 1.05,
                    delay: 0.14,
                    times: BALL_BOUNCE_TIMES,
                    ease: 'easeInOut',
                  }}
                  className="preserve-3d w-full max-w-xl"
                  style={{ transformOrigin: '50% 100%' }}
                >
                  <div
                    className="preserve-3d transition-transform duration-200 ease-out"
                    style={{
                      transform: `rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`,
                    }}
                  >
                    <div className="float-3d-mockup preserve-3d relative">
                      {/* Deep 3D Floor Shadow */}
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[82%] h-10 rounded-full bg-[#E60000]/25 blur-2xl"
                        style={{ transform: 'translateZ(-50px) rotateX(75deg)' }}
                      />

                      {/* Back Depth Border Layer */}
                      <div
                        aria-hidden="true"
                        className="absolute -inset-2.5 rounded-3xl border border-[#E60000]/55 pointer-events-none"
                        style={{ transform: 'translateZ(-24px)' }}
                      />

                      {/* Main 3D Framed Image Card */}
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scaleX: 1.04, scaleY: 0.96 }}
                        transition={{ type: 'spring', stiffness: 460, damping: 16 }}
                        onClick={() => setLightboxSlide(slide)}
                        className="preserve-3d relative rounded-2xl overflow-hidden bg-black border-2 border-white/25 hover:border-[#E60000] transition-colors cursor-pointer"
                        style={{
                          boxShadow:
                            '24px 36px 75px rgba(0,0,0,0.96), 0 0 44px rgba(230,0,0,0.18)',
                        }}
                      >
                        <div className="relative aspect-[16/10] w-full bg-black">
                          <img
                            src={slide.image}
                            alt={slide.imageAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </motion.div>

                      {/* Floating 3D Depth Badge */}
                      <div
                        className="hidden sm:flex items-center gap-2.5 absolute -bottom-4 -right-3 rounded-full bg-black border border-[#E60000] px-4 py-2"
                        style={{
                          transform: 'translateZ(42px)',
                          boxShadow: '0 16px 36px rgba(0,0,0,0.92)',
                        }}
                      >
                        <RedCircleLogo className="w-4 h-4 shrink-0" />
                        <span className="text-[10px] font-display font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">
                          {slide.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Staggered Ball-Bounce Text Column: Title first (0.04s), Text (0.28s), Buttons (0.42s) */}
              <div
                className="lg:col-span-6 preserve-3d text-center lg:text-left order-1 lg:order-2"
                style={{ transform: 'translateZ(30px)' }}
              >
                {/* 1. Title bounces in first */}
                <BounceDrop immediate delay={0.02} dropHeight={85} idleClassName="levitate-1">
                  <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-[#E60000]">
                    {slide.indexLabel}
                  </p>
                  <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.02] text-balance">
                    {slide.title}
                  </h2>
                </BounceDrop>

                {/* 3. Description text bounces in after mockup */}
                <BounceDrop immediate delay={0.28} dropHeight={75} idleClassName="levitate-2">
                  <p className="mt-5 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    {slide.description}
                  </p>
                </BounceDrop>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Controls: On-screen Swipe Bar + Dots + Progress */}
        <BounceDrop delay={0.2} dropHeight={50} idleClassName="" className="max-w-6xl w-full mx-auto space-y-5 z-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-white/10">
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scaleX: 1.1, scaleY: 0.88 }}
              transition={{ type: 'spring', stiffness: 500, damping: 14 }}
              className="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white/80 hover:text-[#E60000] transition-colors whitespace-nowrap"
            >
              ← Enquire on WhatsApp
            </motion.a>

            <span className="hidden md:inline text-[11px] uppercase tracking-[0.25em] text-white/40">
              Drag · Swipe · Arrow Keys
            </span>

            <motion.button
              type="button"
              onClick={handleNext}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scaleX: 1.1, scaleY: 0.88 }}
              transition={{ type: 'spring', stiffness: 500, damping: 14 }}
              className="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white/80 hover:text-[#E60000] transition-colors cursor-pointer whitespace-nowrap"
            >
              Swipe → Next Service
            </motion.button>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Service slides">
              {SLIDES.map((s, idx) => {
                const active = idx === currentIndex;
                return (
                  <motion.button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View ${s.title}`}
                    onClick={() => setVirtualIndex(idx)}
                    whileHover={{ scale: 1.35 }}
                    whileTap={{ scale: 0.85 }}
                    transition={{ type: 'spring', stiffness: 550, damping: 14 }}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-8 bg-[#E60000]' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>

            <div className="w-full max-w-xs h-0.5 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E60000] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </BounceDrop>
      </div>

      {/* PART 2: All 9 Animated Service Deliverables Under Services */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-24 sm:pb-32">
        <BounceDrop dropHeight={90} idleClassName="levitate-1" className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-[#E60000]">
            Complete Suite
          </p>
          <h3 className="mt-3 font-display font-black text-2xl sm:text-4xl tracking-tight text-white uppercase">
            All Service Deliverables
          </h3>
        </BounceDrop>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8"
        >
          {SLIDES.map((item, idx) => (
            <DeliverableTile3D
              key={item.id}
              slide={item}
              index={idx}
              isActive={idx === currentIndex}
              onOpen={() => setLightboxSlide(item)}
            />
          ))}
        </div>
      </div>

      {/* Interactive 3D Lightbox Modal for Inspecting Any Deliverable */}
      <AnimatePresence>
        {lightboxSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxSlide(null)}
            className="stage-perspective fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: -120, scaleX: 0.9, scaleY: 1.12 }}
              animate={{
                opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
                y: [-120, 0, -40, 0, -16, 0, -5, 0, 0],
                scaleX: [0.9, 1.14, 0.96, 1.08, 0.98, 1.03, 0.99, 1.01, 1],
                scaleY: [1.12, 0.82, 1.05, 0.9, 1.02, 0.95, 1.01, 0.98, 1],
              }}
              exit={{ opacity: 0, y: 40, scale: 0.92 }}
              transition={{ duration: 0.85, times: BALL_BOUNCE_TIMES, ease: 'easeInOut' }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-lightbox-title"
              className="w-full max-w-4xl max-h-[90svh] flex flex-col bg-black border border-[#E60000] rounded-2xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.98)]"
            >
              <div className="flex items-center justify-between gap-3 px-4 sm:px-7 py-4 border-b border-white/10 shrink-0">
                <div className="min-w-0">
                  <p className="text-[10px] font-display font-bold uppercase tracking-[0.26em] text-[#E60000]">
                    {lightboxSlide.indexLabel}
                  </p>
                  <h4
                    id="service-lightbox-title"
                    className="font-display font-black text-base sm:text-xl text-white uppercase tracking-wide truncate"
                  >
                    {lightboxSlide.title}
                  </h4>
                </div>
                <motion.button
                  type="button"
                  onClick={() => setLightboxSlide(null)}
                  aria-label="Close service preview"
                  {...BOUNCY_BUTTON_MOTION}
                  className="w-10 h-10 rounded-full border border-white/25 hover:border-[#E60000] hover:text-[#E60000] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="bg-black p-4 sm:p-6 overflow-y-auto flex-1 min-h-0">
                <div className="rounded-xl overflow-hidden border border-white/15 bg-black">
                  <img
                    src={lightboxSlide.image}
                    alt={lightboxSlide.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[52svh] object-contain mx-auto"
                  />
                </div>
                <p className="mt-4 text-sm text-white/75 leading-relaxed">
                  {lightboxSlide.description}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                  <MagneticButton className="w-full sm:w-auto">
                    <ShineCta className="block w-full sm:w-auto">
                      <motion.button
                        type="button"
                        onClick={() => {
                          const idx = SLIDES.findIndex((s) => s.id === lightboxSlide.id);
                          if (idx >= 0) setVirtualIndex(idx);
                          setLightboxSlide(null);
                          document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        {...BOUNCY_TAP_MOTION}
                        className="w-full sm:w-auto rounded-full bg-black border border-white/25 hover:border-[#E60000] px-6 py-3.5 text-xs font-display font-bold uppercase tracking-wider text-white transition-colors cursor-pointer text-center"
                      >
                        Focus in 3D Stage
                      </motion.button>
                    </ShineCta>
                  </MagneticButton>

                  <MagneticButton className="w-full sm:w-auto">
                    <ShineCta className="block w-full sm:w-auto">
                      <motion.a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...BOUNCY_TAP_MOTION}
                        className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#E60000] px-7 py-3.5 text-xs font-display font-bold uppercase tracking-wider text-white text-center"
                      >
                        Enquire on WhatsApp
                      </motion.a>
                    </ShineCta>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Gesture Handoff Notification */}
      <AnimatePresence>
        {waNotice && (
          <motion.div
            initial={{ opacity: 0, y: -60, scaleX: 0.9, scaleY: 1.1 }}
            animate={{
              opacity: 1,
              y: [-60, 0, -14, 0, -4, 0],
              scaleX: [0.9, 1.12, 0.96, 1.05, 0.99, 1],
              scaleY: [1.1, 0.85, 1.04, 0.94, 1.01, 1],
            }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-2rem)] bg-black border border-[#E60000] rounded-full px-4 sm:px-5 py-3 flex items-center gap-3 sm:gap-4 shadow-2xl"
          >
            <span className="text-xs font-display font-bold uppercase tracking-wider text-white whitespace-nowrap">
              WhatsApp Enquiry Ready
            </span>
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              {...BOUNCY_BUTTON_MOTION}
              className="rounded-full bg-[#E60000] px-3.5 py-1 text-[11px] font-display font-bold uppercase tracking-wider text-white whitespace-nowrap"
            >
              Open Chat
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
