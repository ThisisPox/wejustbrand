import React from 'react';
import { motion } from 'motion/react';

const WHATSAPP_URL =
  'https://wa.me/27678541485?text=Hi%20WE%20JUST%20BRAND%2C%20I%20want%20to%20enquire';

interface FloatingWhatsAppProps {
  visible: boolean;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ visible }) => {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp — Usually replies in time"
      initial={false}
      animate={visible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-3 rounded-full bg-[#0A0A0A]/95 backdrop-blur-md border border-white/20 pl-2.5 pr-4 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.85)] ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      {/* Green WhatsApp Icon Circle */}
      <span className="w-10 h-10 rounded-full bg-[#25D366] text-black flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344c1.469.797 3.125 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
        </svg>
      </span>

      {/* Small green dot + "Usually replies in time" */}
      <span className="flex items-center gap-2 text-xs font-medium text-white whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-[#25D366] shrink-0" aria-hidden="true" />
        <span>Usually replies in time</span>
      </span>
    </motion.a>
  );
};
