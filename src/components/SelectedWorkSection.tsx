import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { ShineCta, useCardHoverJoy } from './GsapInteractive';

gsap.registerPlugin(Draggable, InertiaPlugin);

type WorkCategory = 'All' | 'Websites' | 'Logos' | 'Content';

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<WorkCategory, 'All'>;
  client: string;
  image: string;
  summary: string;
  deliverables: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'web-ecommerce',
    title: 'Web & E-Commerce Suite',
    category: 'Websites',
    client: 'WE JUST BRAND Studio',
    image: '/assets/aistudio/IMG-20261202-WA6390_b45d0a49.jpg',
    summary:
      'Custom responsive one-page websites, mobile landing pages, and full online storefronts engineered for instant clarity and fast mobile checkout.',
    deliverables: ['Responsive One-Page Website', 'Mobile Landing Page', 'E-Commerce Storefront'],
  },
  {
    id: 'brand-guidelines',
    title: 'Brand Identity & Guidelines Book',
    category: 'Logos',
    client: 'WJB Identity System',
    image: '/assets/aistudio/IMG-20261202-WA1786_28322e25.jpg',
    summary:
      'Complete visual identity system featuring custom logo construction, typography hierarchy, and print-ready brand manuals.',
    deliverables: ['Primary & Secondary Marks', 'Brand Guidelines Book', 'Typography & Color System'],
  },
  {
    id: 'social-calendar',
    title: 'Monthly Content Calendar & Grid',
    category: 'Content',
    client: 'Social Growth System',
    image: '/assets/aistudio/IMG-20261202-WA9049_d7132069.jpg',
    summary:
      'Strategic 30-day Instagram feed direction, planned posting calendars, and visual grid harmony built for consistent daily engagement.',
    deliverables: ['30-Day Content Calendar', 'Curated Instagram Grid', 'Caption & Launch Plan'],
  },
  {
    id: 'corporate-cards',
    title: 'Corporate Identity & Stationery Pack',
    category: 'Logos',
    client: 'Executive Brand Pack',
    image: '/assets/aistudio/IMG-20261202-WA8541_fdd48519.jpg',
    summary:
      'High-contrast dark and light business cards, custom letterheads, and executive brand stationery designed for immediate credibility.',
    deliverables: ['Business Cards', 'Official Letterhead', 'Presentation Folder'],
  },
  {
    id: 'digital-motion',
    title: 'Social Media, Cover Art & Motion',
    category: 'Content',
    client: 'Digital Media Suite',
    image: '/assets/aistudio/IMG-20261202-WA6970_c1d1f7b5.jpg',
    summary:
      'High-CTR YouTube thumbnails, cover art, kinetic logo animations, and crisp social campaign graphics designed to stop the scroll.',
    deliverables: ['Social Media Posts', 'YouTube Thumbnails', 'Logo Animation & Cover Art'],
  },
  {
    id: 'campaign-launch',
    title: 'Campaign Launch & Mobile Ads',
    category: 'Websites',
    client: 'Digital Launch Funnel',
    image: '/assets/aistudio/IMG-20261202-WA1328_158dc0d4.jpg',
    summary:
      'Integrated campaign visuals paired with mobile-first landing experiences designed to turn ad clicks into direct WhatsApp enquiries.',
    deliverables: ['Mobile Campaign Pages', 'Launch Posters', 'Ad Creative System'],
  },
  {
    id: 'print-suite',
    title: 'Graphic Design & Print Suite',
    category: 'Logos',
    client: 'Print Collateral',
    image: '/assets/aistudio/IMG-20261202-WA3590_e8ba5a9f.jpg',
    summary:
      'Cohesive flyers, promotional posters, menus, and multi-fold brochures built for both street-level print and digital sharing.',
    deliverables: ['Flyers & Posters', 'Business Cards', 'Menus & Brochures'],
  },
  {
    id: 'photoshoot-reels',
    title: 'Studio Photoshoot & Reels',
    category: 'Content',
    client: 'Production Studio',
    image: '/assets/aistudio/IMG-20261202-WA3408_1ff42e17.jpg',
    summary:
      'Clean product photography, studio portrait sessions, and short-form video reels that give small businesses big-brand visual polish.',
    deliverables: ['Product Photography', 'Studio Shoot Direction', 'Short-Form Reels'],
  },
  {
    id: 'trifold-brochure',
    title: 'Tri-Fold Brochure & Brand Collateral',
    category: 'Logos',
    client: 'WJB Print Lab',
    image: '/assets/aistudio/IMG-20261202-WA4060_8a3559ce.jpg',
    summary:
      'Clean architectural tri-fold brochures and brand showcase cards engineered for tactile client meetings and pitches.',
    deliverables: ['Tri-Fold Brochure', 'Studio Brand Cards', 'Print Production Files'],
  },
];

const FILTERS: WorkCategory[] = ['All', 'Websites', 'Logos', 'Content'];

const PortfolioCard: React.FC<{
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  className?: string;
}> = ({ project, onSelect, className = '' }) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  useCardHoverJoy(cardRef);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      className={`group text-left rounded-2xl bg-[#080808] border border-white/15 hover:border-white/50 overflow-hidden transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
      style={{
        boxShadow: '0 20px 50px rgba(0,0,0,0.8)',
        willChange: 'transform, box-shadow',
      }}
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-black">
        <img
          src={project.image}
          alt={project.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          draggable={false}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 select-none"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-white/55">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{project.client}</span>
        </div>
        <h3 className="mt-2 font-display font-bold text-lg text-white group-hover:text-white/90">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-white/65 line-clamp-2 leading-relaxed">
          {project.summary}
        </p>
      </div>
    </button>
  );
};

export const SelectedWorkSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const mobileViewportRef = useRef<HTMLDivElement | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const desktopGridRef = useRef<HTMLDivElement | null>(null);
  const wasDraggedRef = useRef(false);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleCardSelect = (project: ProjectItem) => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    setSelectedProject(project);
  };

  // SWIPE PORTFOLIO: Horizontal GSAP Draggable + Inertia snap on mobile (<768px)
  useEffect(() => {
    const viewport = mobileViewportRef.current;
    const track = mobileTrackRef.current;
    if (!viewport || !track || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.set(track, { x: 0 });

    const setupMobileDraggable = () => {
      const firstCard = track.firstElementChild as HTMLElement | null;
      const cardWidth = firstCard ? firstCard.offsetWidth : 300;
      const gap = 20;
      const step = cardWidth + gap;
      const maxDrag = Math.max(0, track.scrollWidth - viewport.clientWidth);

      return Draggable.create(track, {
        type: 'x',
        inertia: true,
        edgeResistance: 0.72,
        dragClickables: true,
        minimumMovement: 8,
        allowNativeTouchScrolling: true,
        bounds: { minX: -maxDrag, maxX: 0 },
        snap: {
          x: (endValue: number) => {
            if (maxDrag <= 0) return 0;
            const snapped = Math.round(endValue / step) * step;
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
      });
    };

    const instances = setupMobileDraggable();

    const onResize = () => {
      instances.forEach((d) => {
        const firstCard = track.firstElementChild as HTMLElement | null;
        const step = (firstCard ? firstCard.offsetWidth : 300) + 20;
        const maxDrag = Math.max(0, track.scrollWidth - viewport.clientWidth);
        d.applyBounds({ minX: -maxDrag, maxX: 0 });
        d.vars.snap = {
          x: (val: number) => Math.max(-maxDrag, Math.min(0, Math.round(val / step) * step)),
        };
      });
    };

    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      instances.forEach((d) => d.kill());
    };
  }, [activeFilter]);

  // DESKTOP DRAG-TO-SCROLL GRID: Keep 3-column grid layout intact + GSAP Draggable momentum scroll & row snap
  useEffect(() => {
    const grid = desktopGridRef.current;
    if (!grid || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (prefersReducedMotion || !isDesktop) return;

    const proxy = document.createElement('div');
    let startScrollY = 0;

    const instances = Draggable.create(proxy, {
      trigger: grid,
      type: 'y',
      inertia: true,
      dragClickables: true,
      minimumMovement: 10,
      onPress() {
        startScrollY = window.scrollY;
        gsap.set(proxy, { y: 0 });
      },
      onDragStart() {
        wasDraggedRef.current = true;
      },
      onDrag() {
        window.scrollTo({ top: Math.max(0, startScrollY - this.y), behavior: 'instant' as ScrollBehavior });
      },
      onThrowUpdate() {
        window.scrollTo({ top: Math.max(0, startScrollY - this.y), behavior: 'instant' as ScrollBehavior });
      },
      snap: {
        y: (endVal: number) => {
          const firstCard = grid.firstElementChild as HTMLElement | null;
          const rowStep = firstCard ? firstCard.offsetHeight + 32 : 340;
          return Math.round(endVal / rowStep) * rowStep;
        },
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
          }, 60);
        }
      },
    });

    return () => {
      instances.forEach((d) => d.kill());
    };
  }, [activeFilter]);

  return (
    <section
      id="work"
      className="relative w-full bg-transparent py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-white/55">
              Portfolio
            </p>
            <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
              Selected Work
            </h2>
          </div>

          {/* Filter Buttons: All / Websites / Logos / Content */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  className={`min-h-[42px] px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-black'
                      : 'bg-[#0A0A0A] text-white/75 border border-white/20 hover:border-white hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE (<768px): Horizontal Swipeable Portfolio Track with GSAP Inertia + Card Snap */}
        <div ref={mobileViewportRef} className="md:hidden overflow-hidden py-2 -mx-2 px-2">
          <div
            ref={mobileTrackRef}
            className="interactive-surface flex flex-nowrap gap-5 w-max touch-pan-y select-none"
            style={{ willChange: 'transform' }}
          >
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={`mobile-${project.id}`}
                project={project}
                onSelect={handleCardSelect}
                className="w-[80vw] max-w-[330px] shrink-0"
              />
            ))}
          </div>
        </div>

        {/* DESKTOP (>=768px): Original 3-Column Grid + GSAP Drag-to-Scroll with Momentum & Snap */}
        <div
          ref={desktopGridRef}
          className="interactive-surface hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 cursor-grab active:cursor-grabbing select-none"
        >
          {filteredProjects.map((project) => (
            <PortfolioCard
              key={`desktop-${project.id}`}
              project={project}
              onSelect={handleCardSelect}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="selected-work-modal-title"
              className="w-full max-w-3xl rounded-2xl bg-[#080808] border border-white/25 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="text-xs font-display font-bold uppercase tracking-widest text-white/60">
                  {selectedProject.category} · {selectedProject.client}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="rounded-xl overflow-hidden bg-black border border-white/10">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[50vh] object-contain mx-auto"
                  />
                </div>

                <div>
                  <h3
                    id="selected-work-modal-title"
                    className="font-display font-black text-2xl sm:text-3xl text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-white/60">
                    {selectedProject.deliverables.join(' · ')}
                  </div>
                  <MagneticButton>
                    <ShineCta lightSurface>
                      <a
                        href="#start-project"
                        onClick={() => setSelectedProject(null)}
                        className="inline-flex items-center justify-center rounded-full bg-white hover:bg-white/90 px-7 py-3 text-xs font-display font-bold uppercase tracking-wider text-black transition-colors whitespace-nowrap shrink-0"
                      >
                        Start Similar Project →
                      </a>
                    </ShineCta>
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
