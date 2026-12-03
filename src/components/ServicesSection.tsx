import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, PenTool, Compass } from 'lucide-react';

interface ServicesSectionProps {
  onSelectTopic: (topic: string) => void;
}

const SERVICES = [
  {
    id: 'marketing',
    title: 'Marketing',
    description: 'High-velocity digital campaigns engineered to capture attention and convert.',
    Icon: TrendingUp,
    levitateClass: 'levitate-1',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Sharp editorial visuals, bold layouts, and unmistakable social systems.',
    Icon: PenTool,
    levitateClass: 'levitate-2',
  },
  {
    id: 'branding',
    title: 'Branding',
    description: 'Complete visual identities and futuristic brand architectures built to dominate.',
    Icon: Compass,
    levitateClass: 'levitate-3',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectTopic }) => {
  return (
    <section id="services" className="w-full py-24 sm:py-32 px-5 sm:px-8 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14 sm:mb-18"
        >
          <p className="text-xs font-display font-bold uppercase tracking-[0.3em] text-[#E60000]">
            01 · Capabilities
          </p>
          <h2 className="mt-3 font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
            What We Do
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.Icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectTopic(service.title)}
                  className={`${service.levitateClass} group w-full h-full text-left bg-black border border-white/20 hover:border-[#E60000] rounded-2xl p-8 sm:p-9 transition-colors duration-200 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E60000]`}
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl border border-[#E60000] bg-[#E60000]/10 flex items-center justify-center text-[#E60000] group-hover:bg-[#E60000] group-hover:text-white transition-colors duration-200">
                      <Icon className="w-6 h-6" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-7 font-display font-black text-2xl tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-display font-bold uppercase tracking-widest text-[#E60000]">
                    <span>Inquire</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
