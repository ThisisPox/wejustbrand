import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { BOUNCY_BUTTON_MOTION, BOUNCY_TAP_MOTION } from './BounceMotion';
import { WjbImageLogo } from './WjbLogo';
import { MagneticButton } from './MagneticButton';
import { ShineCta } from './GsapInteractive';

interface NavbarProps {
  visible: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#work' },
  { label: 'Clients', href: '#clients' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({ visible }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={false}
      animate={
        visible
          ? {
              opacity: 1,
              y: [-64, 0, -10, 0, -3, 0],
              scaleY: [1.08, 0.9, 1.03, 0.97, 1.01, 1],
            }
          : { opacity: 0, y: -64 }
      }
      transition={{ duration: 0.72, ease: 'easeInOut' }}
      className={`fixed top-0 left-0 right-0 z-40 bg-black/85 backdrop-blur-md border-b border-white/10 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Left Logo */}
        <motion.a
          href="#hero"
          aria-label="WE JUST BRAND Home"
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scaleX: 1.12, scaleY: 0.88 }}
          transition={{ type: 'spring', stiffness: 520, damping: 14 }}
          className="inline-flex items-center shrink-0"
        >
          <WjbImageLogo className="h-9 sm:h-12 w-auto" />
        </motion.a>

        {/* Zone 2: Navigation Links (Home, Work, Clients, About, FAQ) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/75"
        >
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scaleY: 0.9, scaleX: 1.06 }}
              transition={{ type: 'spring', stiffness: 500, damping: 14 }}
              className="hover:text-white transition-colors underline-offset-4 hover:underline decoration-white whitespace-nowrap shrink-0"
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        {/* Zone 3: Right Black Button "Start a Project" */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton className="hidden md:inline-block">
            <ShineCta>
              <motion.a
                href="#start-project"
                {...BOUNCY_TAP_MOTION}
                className="inline-flex items-center justify-center rounded-full bg-black border border-white/35 hover:border-white px-5 py-2 text-xs font-display font-bold uppercase tracking-wider text-white transition-colors whitespace-nowrap shrink-0"
              >
                Start a Project
              </motion.a>
            </ShineCta>
          </MagneticButton>

          <motion.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            {...BOUNCY_BUTTON_MOTION}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:text-white/70 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -24, scaleY: 0.9 }}
          animate={{ opacity: 1, y: 0, scaleY: 1 }}
          transition={{ type: 'spring', stiffness: 460, damping: 18 }}
          aria-label="Mobile navigation"
          className="md:hidden bg-black border-t border-white/10 px-6 py-5 flex flex-col gap-4"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] flex items-center text-base font-display font-bold uppercase tracking-wider text-white hover:text-white/70 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#start-project"
            onClick={() => setMobileOpen(false)}
            className="mt-2 min-h-[48px] inline-flex items-center justify-center rounded-full bg-black border border-white/40 px-6 py-3 text-sm font-display font-bold uppercase tracking-wider text-white"
          >
            Start a Project
          </a>
        </motion.nav>
      )}
    </motion.header>
  );
};
