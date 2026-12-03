import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

interface TipArticle {
  id: string;
  title: string;
  image: string;
  readTime: string;
  paragraphs: string[];
}

const ARTICLES: TipArticle[] = [
  {
    id: 'instagram-mistakes',
    title: '3 Mistakes Small Businesses Make on Instagram',
    image: '/src/assets/images/blog_instagram_mistakes_1796242098740.jpg',
    readTime: '3 min read',
    paragraphs: [
      '1. Posting without a clear bio or WhatsApp link: When a potential customer lands on your profile, they should know what you sell, where you are based, and how to message you within three seconds.',
      '2. Mixing five different fonts and colors on every post: Inconsistent visuals make great products look amateur. Sticking to a clean 2-font system and one focused color palette builds instant trust.',
      '3. Only posting sales flyers without showing the real work: Mix clean product shots, short behind-the-scenes clips, and client wins so followers feel confident buying from you.',
    ],
  },
  {
    id: 'website-2026',
    title: 'Does Your Business Need a Website in 2026?',
    image: '/src/assets/images/blog_website_2026_1796242099428.jpg',
    readTime: '3 min read',
    paragraphs: [
      'Social media algorithms change every month, and customers still search Google before sending money to a new business. A fast, mobile-first website gives you a permanent home you own.',
      'You do not need a bloated 20-page site. A sharp one-page website that explains what you do, shows your real work, and sends leads straight to your WhatsApp converts far better.',
      'When your link in bio opens a clean, modern site instead of a broken PDF or empty page, small businesses immediately compete on the same level as established brands.',
    ],
  },
  {
    id: 'good-logo-customers',
    title: 'How a Good Logo Helps You Get More Customers',
    image: '/src/assets/images/blog_logo_identity_1796242097592.jpg',
    readTime: '2 min read',
    paragraphs: [
      'People judge quality visually in under a second. A clean, balanced logo signals that you take your craft seriously—which makes customers far more comfortable paying what your work is worth.',
      'Great logos are simple enough to stay sharp at tiny mobile profile sizes while looking bold on packaging, signage, and invoices.',
      'When your logo, social posts, and website all speak the same visual language, customers remember your name and refer you with confidence.',
    ],
  },
];

export const TipsSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<TipArticle | null>(null);

  return (
    <section
      id="tips"
      className="relative w-full bg-black py-24 sm:py-32 px-5 sm:px-8 border-t border-white/10"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-white/55">
            Insights
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
            Tips for Small Businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group rounded-2xl bg-[#080808] border border-white/15 hover:border-white/45 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-black">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <span className="text-xs text-white/50">{article.readTime}</span>
                  <h3 className="mt-2 font-display font-bold text-xl text-white leading-snug">
                    {article.title}
                  </h3>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-7">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-display font-bold uppercase tracking-wider text-white hover:text-white/75 transition-colors cursor-pointer"
                >
                  <span>Read More →</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </motion.div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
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
              aria-labelledby="tip-modal-title"
              className="w-full max-w-2xl rounded-2xl bg-[#080808] border border-white/25 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <span className="text-xs text-white/60">{activeArticle.readTime}</span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close article"
                  className="w-10 h-10 rounded-full border border-white/20 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5 max-h-[80vh] overflow-y-auto">
                <div className="rounded-xl overflow-hidden aspect-[16/9] bg-black">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3
                  id="tip-modal-title"
                  className="font-display font-black text-2xl sm:text-3xl text-white"
                >
                  {activeArticle.title}
                </h3>
                <div className="space-y-4 text-sm sm:text-base text-white/75 leading-relaxed">
                  {activeArticle.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="pt-4 border-t border-white/10">
                  <a
                    href="#start-project"
                    onClick={() => setActiveArticle(null)}
                    className="inline-flex items-center justify-center rounded-full bg-white hover:bg-white/90 px-7 py-3 text-xs font-display font-bold uppercase tracking-wider text-black transition-transform duration-150 hover:scale-105"
                  >
                    Start a Project →
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
