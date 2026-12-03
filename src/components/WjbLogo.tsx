import React, { useId } from 'react';
import { motion } from 'motion/react';
import { BALL_BOUNCE_TIMES } from './BounceMotion';

export const WJB_LOGO_IMAGE =
  '/assets/aistudio/IMG-20261202-WA4259_edit_474475992413015_bb68b4b8.jpg';

export const WJB_FULL_HEADLINE_LOGO =
  '/assets/aistudio/IMG-20261203-WA8028_5e2b831e.jpg';

interface WjbImageLogoProps {
  className?: string;
  alt?: string;
}

/**
 * Renders the official WE JUST BRAND (W j B) logo artwork provided by the client,
 * blended cleanly onto pure black (#000000).
 */
export const WjbImageLogo: React.FC<WjbImageLogoProps> = ({
  className = 'h-11 w-auto',
  alt = 'WE JUST BRAND (WJB) Logo',
}) => {
  return (
    <img
      src={WJB_LOGO_IMAGE}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`select-none object-contain mix-blend-lighten brightness-105 contrast-125 ${className}`}
    />
  );
};

interface RedCircleLogoProps {
  className?: string;
  showCutouts?: boolean;
}

/**
 * Iconic WJB Red Circle Logo (the red dot on top of lowercase j):
 * Solid #E60000 circle with W (top edge), J (left edge), B (right edge)
 * carved out as black negative-space half-cutouts (50% inside, 50% outside).
 */
export const RedCircleLogo: React.FC<RedCircleLogoProps> = ({
  className = 'w-12 h-12',
  showCutouts = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `wjb-cutout-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-label="WJB Red Circle Mark"
      role="img"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="100" height="100" fill="white" />
          {showCutouts && (
            <g>
              {/* W at the top edge (y=10): 50% outside, 50% inside */}
              <path
                d="M27,-4 L34,-4 L40.5,16.5 L47,-1 L53,-1 L59.5,16.5 L66,-4 L73,-4 L63.5,26 L56.5,26 L50,10 L43.5,26 L36.5,26 Z"
                fill="black"
              />

              {/* J on the left edge (x=10): 50% outside, 50% inside */}
              <path
                d="M-3,39 L24,39 L24,45.5 L19,45.5 L19,60 C19,69 13.5,73.5 5.5,73.5 C-1,73.5 -4,69.5 -4,64 L2.5,64 C2.5,66.5 4,67.5 6.5,67.5 C10,67.5 12,65.2 12,60 L12,45.5 L-3,45.5 Z"
                fill="black"
              />

              {/* B on the right edge (x=90): 50% inside, 50% outside */}
              <path
                d="M76,39 L93.5,39 C100.5,39 104.5,42.5 104.5,48 C104.5,51.8 102.2,54.3 98.8,55.4 C103,56.5 105.5,59.5 105.5,64 C105.5,70 101,73.5 93.5,73.5 L76,73.5 Z"
                fill="black"
              />
              <path
                d="M82.5,44.5 L82.5,52.5 L91.8,52.5 C95.2,52.5 97.2,51 97.2,48.5 C97.2,46 95.2,44.5 91.8,44.5 Z"
                fill="white"
              />
              <path
                d="M82.5,58.5 L82.5,67.8 L92.5,67.8 C96.2,67.8 98.3,66.1 98.3,63.2 C98.3,60.2 96.2,58.5 92.5,58.5 Z"
                fill="white"
              />
            </g>
          )}
        </mask>
      </defs>
      <circle cx="50" cy="50" r="40" fill="#E60000" mask={`url(#${maskId})`} />
    </svg>
  );
};

interface WjbHeroLockupProps {
  circleTargetRef?: React.RefObject<HTMLDivElement | null>;
  showCircle?: boolean;
  showLetters?: boolean;
  className?: string;
}

/**
 * Exact W j B wordmark matching the official logo:
 * - Uppercase W
 * - Lowercase j with concave cradle below the Red Circle dot
 * - Uppercase B
 * SVG box: 520 x 220
 * Red circle center at (294, 40) => left: 56.5385%, top: 18.1818%
 */
export const WjbHeroLockup: React.FC<WjbHeroLockupProps> = ({
  circleTargetRef,
  showCircle = true,
  showLetters = true,
  className = '',
}) => {
  return (
    <div
      className={`relative select-none mx-auto w-[280px] sm:w-[380px] md:w-[460px] aspect-[520/220] ${className}`}
    >
      {/* Red Circle Logo positioned directly as the dot on top of lowercase j */}
      <div
        ref={circleTargetRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150"
        style={{
          left: '56.5385%',
          top: '18.1818%',
          width: '16.346%',
          height: '38.636%',
          opacity: showCircle ? 1 : 0,
        }}
      >
        <RedCircleLogo className="w-full h-full" showCutouts={true} />
      </div>

      {/* Big Bold White W j B Vector Typography — Ball-Bounce Reveal */}
      <motion.svg
        viewBox="0 0 520 220"
        className="w-full h-full overflow-visible"
        initial={false}
        animate={
          showLetters
            ? {
                opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1],
                y: [-80, 0, -28, 0, -11, 0, -4, 0, 0],
                scaleX: [0.92, 1.16, 0.95, 1.09, 0.97, 1.04, 0.99, 1.01, 1],
                scaleY: [1.1, 0.8, 1.05, 0.89, 1.03, 0.95, 1.01, 0.98, 1],
              }
            : { opacity: 0, y: -80, scaleX: 0.92, scaleY: 1.1 }
        }
        transition={{ duration: 0.9, times: BALL_BOUNCE_TIMES, ease: 'easeInOut' }}
        style={{ transformOrigin: '50% 100%' }}
        aria-label="WJB"
        role="img"
      >
        {/* W: uppercase sharp geometric */}
        <path
          d="M10,36 L44,36 L72,150 L95,36 L121,36 L144,150 L172,36 L206,36 L162,198 L129,198 L108,106 L87,198 L54,198 Z"
          fill="#FFFFFF"
        />

        {/* j: lowercase stem centered at x=294 with curved top cradle under the red dot */}
        <path
          d="M276,82 Q294,91 312,82 L312,154 C312,188 292,206 258,206 C240,206 226,200 218,191 L235,168 C243,175 250,178 258,178 C271,178 276,169 276,154 Z"
          fill="#FFFFFF"
        />

        {/* B: uppercase bold geometric */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M368,36 L450,36 C479,36 497,50 497,75 C497,91 488,103 473,109 C492,115 504,130 504,151 C504,180 482,198 448,198 L368,198 Z M400,62 L400,99 L444,99 C458,99 466,92 466,80 C466,68 458,62 444,62 Z M400,124 L400,172 L448,172 C464,172 473,164 473,148 C473,132 464,124 448,124 Z"
          fill="#FFFFFF"
        />
      </motion.svg>
    </div>
  );
};
