import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface Testimonial {
  id: string;
  business: string;
  quote: string;
  logo: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'techna',
    business: 'TECHNA',
    quote:
      'WE JUST BRAND gave TECHNA a sharp, modern identity that made our tech brand look established from launch day. Fast communication and zero stress.',
    logo: '/assets/aistudio/IMG-20261202-WA1707_66800ec5.jpg',
  },
  {
    id: 'au-share-cup',
    business: 'AU Share Cup',
    quote:
      'From concept to final mark, the turnaround was super quick and every detail was spot on. Customers constantly compliment our branding.',
    logo: '/assets/aistudio/IMG-20261202-WA4371_098d9c9b.jpg',
  },
  {
    id: 'the-klatch-show',
    business: 'The Klatch Show',
    quote:
      'WE JUST BRAND brought The Klatch Show to life with bold visuals and cover art that immediately elevated our presence across every platform.',
    logo: '/assets/aistudio/IMG-20261202-WA6821_d470c718.jpg',
  },
  {
    id: 'tastebuds',
    business: 'TasteBuds',
    quote:
      'The TasteBuds brand identity turned out unforgettable. Playful, high-contrast design that makes people stop, remember us, and crave more.',
    logo: '/assets/aistudio/IMG-20261203-WA7398_1014ea07.jpg',
  },
  {
    id: 'the-taste-foodie',
    business: 'The Taste Foodie',
    quote:
      'Working with WJB gave The Taste Foodie a clean, mouth-watering visual look that feels premium online and stands out everywhere our brand goes.',
    logo: '/assets/aistudio/IMG-20261202-WA5570_d2ff767a.jpg',
  },
];

export const TestimonialsCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
  };

  const item = TESTIMONIALS[index];

  return (
    <section
      aria-label="Client Testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative w-full bg-transparent py-20 sm:py-28 px-5 sm:px-8 border-t border-white/10 select-none touch-pan-y"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-white/55">
            Client Feedback
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
            What Clients Say
          </h2>
        </div>

        <div className="interactive-surface relative rounded-2xl bg-[#080808] border border-white/15 p-7 sm:p-12 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center"
            >
              {/* Client Logo */}
              <div className="w-20 h-20 rounded-2xl bg-white border border-white/20 overflow-hidden p-2 flex items-center justify-center grayscale">
                <img
                  src={item.logo}
                  alt={item.business}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* 5 Stars */}
              <div className="mt-5 flex items-center gap-1.5 text-white" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, starIdx) => (
                  <Star key={starIdx} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-6 text-base sm:text-xl text-white/90 font-medium leading-relaxed max-w-2xl">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              {/* Business Name Only (names removed) */}
              <div className="mt-6 text-sm font-display font-bold tracking-wider uppercase text-white">
                {item.business}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls: Arrows + Dots */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((t, i) => {
                const active = i === index;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View testimonial from ${t.business}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active ? 'w-7 bg-white' : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
