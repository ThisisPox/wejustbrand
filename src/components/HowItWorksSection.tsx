import React from 'react';
import { motion } from 'motion/react';

const STEPS = [
  {
    number: '01',
    title: 'Tell Us What You Need',
    description: 'Fill in the Start a Project form',
  },
  {
    number: '02',
    title: 'We Send a Quote',
    description: "Clear timeline and what's included",
  },
  {
    number: '03',
    title: 'We Design & Build',
    description: 'You get updates and previews',
  },
  {
    number: '04',
    title: 'You Approve & Launch',
    description: 'Your site goes live',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="relative w-full bg-black py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
            How It Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/65">
            Simple, fast, no stress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl bg-[#080808] border border-white/15 hover:border-white/40 p-7 sm:p-8 flex flex-col justify-between shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <span className="font-display font-black text-sm tracking-widest text-white/45 tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display font-bold text-xl text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
