import React, { useEffect, useRef, useState } from 'react';
import gsap, { Draggable } from '../lib/gsap';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ShineCta, useCardHoverJoy } from './GsapInteractive';

import kasiCoffeeImg from '../assets/images/kasi_coffee_mockup_1796317121125.jpg';
import joziFitnessImg from '../assets/images/jozi_fitness_mockup_1796317121879.jpg';
import capeSneakersImg from '../assets/images/cape_sneakers_mockup_1796317121643.jpg';
import corporateClientImg from '../assets/images/corporate_client_mockup_1796317121962.jpg';
import churchConferenceImg from '../assets/images/church_conference_mockup_1796317122663.jpg';
import fintechLaunchImg from '../assets/images/fintech_launch_mockup_1796317123510.jpg';

const WHATSAPP_QUOTE_URL =
  'https://wa.me/27678541485?text=Hi%20WE%20JUST%20BRAND%2C%20we%20want%20work%20like%20your%20portfolio!';

interface WallProject {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

const WALL_PROJECTS: WallProject[] = [
  {
    id: 'kasi-coffee',
    title: 'Kasi Coffee',
    category: 'Branded Coffee Cups & Aprons - 200 units',
    image: kasiCoffeeImg,
    description:
      'Custom double-wall matte black and kraft takeaway cups paired with heavyweight canvas barista aprons. Produced for a 200-unit café launch rollout with sharp, durable print finishes.',
  },
  {
    id: 'jozi-fitness',
    title: 'Jozi Fitness',
    category: 'Branded T-Shirts & Bottles - 500 units',
    image: joziFitnessImg,
    description:
      'Breathable athletic crew-neck t-shirts and insulated stainless training bottles featuring clean geometric stripes. Delivered as a 500-unit member welcome and studio merch pack.',
  },
  {
    id: 'cape-sneakers',
    title: 'Cape Sneakers',
    category: 'Launch Banner & Flags - 1 Event',
    image: capeSneakersImg,
    description:
      'High-impact feather flags and a wide-format pop-up stage backdrop built for a high-energy sneaker release event. Engineered for instant venue presence indoors and outdoors.',
  },
  {
    id: 'corporate-client',
    title: 'Corporate Client',
    category: 'Branded Notebooks & Pens - Blurred Logo - 300 units',
    image: corporateClientImg,
    description:
      'Matte hardcover executive notebooks and anodized metal pens packaged for a 300-unit corporate conference rollout. Client mark shown intentionally blurred to protect NDA privacy.',
  },
  {
    id: 'church-conference',
    title: 'Church Conference',
    category: 'Branded Tote Bags & Mugs - 1000 units',
    image: churchConferenceImg,
    description:
      'Heavy-duty cotton conference tote bags paired with matte ceramic mugs produced for a 1,000-guest annual gathering. Crisp high-contrast typography built for everyday reuse.',
  },
  {
    id: 'fintech-launch',
    title: 'Fintech Launch',
    category: 'Branded Hoodies & Caps - 250 units',
    image: fintechLaunchImg,
    description:
      'Premium heavyweight fleece hoodies and structured caps embroidered with a clean launch emblem for a 250-unit team and VIP media kit.',
  },
];

const WallCard: React.FC<{
  project: WallProject;
  onOpen: (project: WallProject) => void;
}> = ({ project, onOpen }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  useCardHoverJoy(cardRef);

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group relative w-[78vw] max-w-[330px] sm:w-[340px] md:w-[360px] shrink-0 rounded-2xl bg-[#080808] border border-white/15 hover:border-white/55 overflow-hidden text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      style={{
        boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        willChange: 'transform, box-shadow',
      }}
    >
      {/* Image + Hover "See Project" Button */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        <img
          src={project.image}
          alt={`${project.title} — ${project.category}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"
        />
        <div className="absolute inset-x-0 bottom-3 px-4 flex justify-end sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
          <span className="inline-flex items-center justify-center rounded-full bg-white text-black px-4 py-2 text-[11px] font-display font-bold uppercase tracking-wider shadow-lg">
            See Project
          </span>
        </div>
      </div>

      {/* Title & Category */}
      <div className="p-5 sm:p-6">
        <h3 className="font-display font-black text-lg sm:text-xl text-white">
          {project.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
          {project.category}
        </p>
      </div>
    </div>
  );
};

export const PortfolioWallSection: React.FC = () => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const wasDraggedRef = useRef(false);
  const [activeProject, setActiveProject] = useState<WallProject | null>(null);

  const handleOpenProject = (project: WallProject) => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    setActiveProject(project);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.set(track, { x: 0 });

    const getMetrics = () => {
      const firstCard = track.firstElementChild as HTMLElement | null;
      const cardW = firstCard ? firstCard.offsetWidth : 340;
      const gap = window.innerWidth >= 640 ? 28 : 20;
      const maxDrag = Math.max(0, track.scrollWidth - viewport.clientWidth);
      return { step: cardW + gap, maxDrag };
    };

    const initial = getMetrics();
    const instances = Draggable.create(track, {
      type: 'x',
      inertia: true,
      edgeResistance: 0.72,
      dragClickables: true,
      minimumMovement: 8,
      allowNativeTouchScrolling: true,
      bounds: { minX: -initial.maxDrag, maxX: 0 },
      snap: {
        x: (endVal: number) => {
          const { step, maxDrag } = getMetrics();
          if (maxDrag <= 0) return 0;
          const snapped = Math.round(endVal / step) * step;
          return Math.max(-maxDrag, Math.min(0, snapped));
        },
      },
      onDragStart() {
        wasDraggedRef.current = true;
      },
      onThrowComplete() {
        window.setTimeout(() => {
          wasDraggedRef.current = false;
        }, 80);
      },
      onRelease() {
        if (!this.isThrowing) {
          window.setTimeout(() => {
            wasDraggedRef.current = false;
          }, 80);
        }
      },
    });

    const onResize = () => {
      const { maxDrag } = getMetrics();
      instances.forEach((d) => {
        d.applyBounds({ minX: -maxDrag, maxX: 0 });
      });
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      instances.forEach((d) => d.kill());
    };
  }, []);

  return (
    <section
      id="our-work-speaks"
      className="relative w-full bg-transparent py-20 sm:py-28 border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="mb-10 sm:mb-12 text-center md:text-left">
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-white/55">
            Portfolio Wall
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
            Our Work Speaks
          </h2>
        </div>

        {/* Horizontal Swipeable (Mobile) & Draggable (Desktop) Portfolio Wall */}
        <div ref={viewportRef} className="overflow-hidden py-3 -mx-2 px-2">
          <div
            ref={trackRef}
            className="interactive-surface flex flex-nowrap gap-5 sm:gap-7 w-max cursor-grab active:cursor-grabbing touch-pan-y select-none"
            style={{ willChange: 'transform' }}
          >
            {WALL_PROJECTS.map((project) => (
              <WallCard
                key={project.id}
                project={project}
                onOpen={handleOpenProject}
              />
            ))}
          </div>
        </div>

        {/* Privacy Note + Quote CTA */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center text-center gap-6">
          <p className="text-xs sm:text-sm text-white/55 max-w-xl">
            Some client work is private - shown as mockups to protect their brand.
          </p>

          <MagneticButton>
            <ShineCta>
              <a
                href={WHATSAPP_QUOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="max-w-full inline-flex items-center justify-center rounded-full bg-[#E60000] px-7 sm:px-9 py-4 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-white text-center shadow-[0_18px_45px_rgba(230,0,0,0.42)]"
              >
                Want Yours Like This? - Get Quote on WhatsApp
              </a>
            </ShineCta>
          </MagneticButton>
        </div>
      </div>

      {/* Simple Project Popup Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="wall-project-modal-title"
              className="w-full max-w-2xl max-h-[90svh] flex flex-col rounded-2xl bg-[#080808] border border-white/25 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-white/10 shrink-0">
                <span className="text-xs font-display font-bold uppercase tracking-widest text-white/60 truncate">
                  {activeProject.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project popup"
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-7 space-y-5 overflow-y-auto flex-1 min-h-0">
                <div className="rounded-xl overflow-hidden bg-black border border-white/10">
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} — ${activeProject.category}`}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[52svh] object-contain mx-auto"
                  />
                </div>

                <div>
                  <h3
                    id="wall-project-modal-title"
                    className="font-display font-black text-2xl sm:text-3xl text-white"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-[#E60000]">
                    {activeProject.category}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-end">
                  <ShineCta>
                    <a
                      href={WHATSAPP_QUOTE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#E60000] px-6 py-3 text-xs font-display font-bold uppercase tracking-wider text-white"
                    >
                      Get Quote on WhatsApp
                    </a>
                  </ShineCta>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
