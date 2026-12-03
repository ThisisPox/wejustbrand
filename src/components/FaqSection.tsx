import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'How long does a website take?',
    answer:
      'Most one-page business websites are designed, built, and launched within 5 to 10 business days. Larger custom stores or multi-page builds typically take 2 to 3 weeks.',
  },
  {
    question: 'What is needed to get started?',
    answer:
      'Just fill in the Start a Project form with a short overview of your business and goals. If you already have a logo, photos, or text, you can share them with us on WhatsApp.',
  },
  {
    question: 'Do we get help after the website launches?',
    answer:
      'Yes — we stay available for content updates, design tweaks, and ongoing support whenever your business grows. You will never be left figuring things out alone.',
  },
  {
    question: 'Can you redesign an existing website or logo?',
    answer:
      'Definitely. We regularly refresh outdated logos, social grids, and websites into clean, mobile-ready designs that match where your business is headed.',
  },
  {
    question: 'Do you work with clients outside Pretoria?',
    answer:
      'Yes! While we are based in Pretoria, we work seamlessly with small businesses across South Africa and internationally via WhatsApp and video check-ins.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative w-full bg-black py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto"
      >
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-white/55">
            Common Questions
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#080808] border border-white/15 overflow-hidden transition-colors duration-200 hover:border-white/35"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[60px]"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-white">
                    {faq.question}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm sm:text-base text-white/70 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
