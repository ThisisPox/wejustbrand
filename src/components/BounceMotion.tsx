import React from 'react';
import { motion } from 'motion/react';

/**
 * Exact Ball-Drop Bounce Physics matching the WJB Intro Red Ball:
 * - Drops from top (y = -110 -> 0) with vertical stretch
 * - Hits floor with horizontal squash (scaleX: 1.18, scaleY: 0.78)
 * - Bounces 3 diminishing arcs, squashing on each impact, then settles
 * - Nested wrapper keeps continuous weightless 3D bobbing after landing
 */
export const BALL_BOUNCE_TIMES = [
  0,     // 0: airborne top
  0.22,  // 1: impact 1 (squash)
  0.34,  // 2: bounce 1 peak
  0.48,  // 3: impact 2 (squash)
  0.60,  // 4: bounce 2 peak
  0.72,  // 5: impact 3 (squash)
  0.84,  // 6: tiny pop 3
  0.94,  // 7: tiny settle squash
  1,     // 8: settled
];

interface BounceDropProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  dropHeight?: number;
  idleClassName?: string;
  idleDelay?: number;
  immediate?: boolean;
  style?: React.CSSProperties;
}

export const BounceDrop: React.FC<BounceDropProps> = ({
  children,
  delay = 0,
  className = '',
  dropHeight = 110,
  idleClassName = 'float-3d-subtle',
  idleDelay = 0,
  immediate = false,
  style,
}) => {
  const initial = {
    opacity: 0,
    y: -dropHeight,
    scaleX: 0.9,
    scaleY: 1.12,
  };

  const target = {
    opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
    y: [
      -dropHeight,
      0,
      -dropHeight * 0.42,
      0,
      -dropHeight * 0.18,
      0,
      -dropHeight * 0.06,
      0,
      0,
    ],
    scaleX: [0.9, 1.16, 0.95, 1.1, 0.97, 1.05, 0.99, 1.02, 1],
    scaleY: [1.12, 0.8, 1.06, 0.88, 1.03, 0.94, 1.01, 0.98, 1],
  };

  const transition = {
    duration: 1.05,
    delay,
    times: BALL_BOUNCE_TIMES,
    ease: 'easeInOut' as const,
  };

  if (!immediate) {
    return (
      <div className={className} style={style}>
        <div
          className={idleClassName}
          style={idleDelay ? { animationDelay: `${idleDelay}s` } : undefined}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={initial}
      animate={target}
      transition={transition}
      className={className}
      style={{ transformOrigin: '50% 100%', ...style }}
    >
      <div
        className={idleClassName}
        style={idleDelay ? { animationDelay: `${idleDelay}s` } : undefined}
      >
        {children}
      </div>
    </motion.div>
  );
};

/**
 * Shared spring bounce config for buttons on hover & tap (squash + elastic pop)
 */
export const BOUNCY_BUTTON_MOTION = {
  whileHover: {
    scale: 1.07,
    y: -4,
    transition: { type: 'spring' as const, stiffness: 520, damping: 14, mass: 0.7 },
  },
  whileTap: {
    scaleX: 1.14,
    scaleY: 0.84,
    y: 2,
    transition: { type: 'spring' as const, stiffness: 650, damping: 16 },
  },
};

export const BOUNCY_TAP_MOTION = {
  whileTap: BOUNCY_BUTTON_MOTION.whileTap,
};
