import React from 'react';
import { motion } from 'motion/react';

const SOURCES = {
  pair: '/images/calla-lily-pair.png',
  single: '/images/calla-lily-single.png',
} as const;

interface LilyAccentProps {
  variant: keyof typeof SOURCES;
  /** Positioning and sizing classes, e.g. "absolute bottom-0 left-4 h-64". */
  className?: string;
  /** Mirror horizontally so the bloom faces the other way. */
  flip?: boolean;
  delay?: number;
}

interface BottomCornerLilyProps {
  variant: keyof typeof SOURCES;
  side: 'left' | 'right';
  /** Width classes; height follows the image. */
  sizeClassName?: string;
  /** Extra classes, e.g. "hidden sm:block". */
  className?: string;
  delay?: number;
}

/**
 * An upright calla lily tucked into a bottom corner, slightly past the edges,
 * swaying from its base corner.
 */
export const BottomCornerLily: React.FC<BottomCornerLilyProps> = ({
  variant,
  side,
  sizeClassName = 'w-16 sm:w-28 lg:w-32',
  className = '',
  delay = 0,
}) => {
  const isLeft = side === 'left';
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: 'easeOut', delay }}
      className={`absolute z-20 pointer-events-none select-none -bottom-2.5 sm:-bottom-5 ${
        isLeft ? '-left-4 sm:-left-5' : '-right-5 sm:-right-5'
      } ${className}`}
    >
      <img
        src={SOURCES[variant]}
        alt=""
        loading="lazy"
        decoding="async"
        className={`lily-sway h-auto max-w-none drop-shadow-md ${sizeClassName}`}
        style={{ transformOrigin: isLeft ? '0% 100%' : '100% 100%', animationDelay: `${delay * -4}s` }}
      />
    </motion.div>
  );
};

interface CornerLilyProps {
  variant: keyof typeof SOURCES;
  corner: 'top-left' | 'top-right';
  /** Height classes for the lily's length, e.g. "h-36 sm:h-44 lg:h-56". */
  sizeClassName?: string;
  /** Vertical position of the stem end, e.g. "top-14 lg:top-20". */
  topClassName?: string;
  delay?: number;
}

/**
 * A calla lily laid in from a top corner: the stem tucks off the side edge and
 * the bloom reaches inward, so it reads clearly as a lily but stays in the
 * section's top padding, clear of the heading text.
 */
export const CornerLily: React.FC<CornerLilyProps> = ({
  variant,
  corner,
  sizeClassName = 'h-36 sm:h-44 lg:h-56',
  topClassName = 'top-14 lg:top-20',
  delay = 0,
}) => {
  const isLeft = corner === 'top-left';
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: 'easeOut', delay }}
      className={`pointer-events-none select-none absolute z-0 w-0 h-0 ${topClassName} ${isLeft ? '-left-2' : '-right-2'}`}
    >
      <div
        className={`absolute left-0 top-0 inline-flex ${sizeClassName}`}
        style={{
          transformOrigin: '50% 100%',
          transform: isLeft
            ? 'translate(-50%, -100%) rotate(80deg)'
            : 'translate(-50%, -100%) rotate(-80deg) scaleX(-1)',
        }}
      >
        <img
          src={SOURCES[variant]}
          alt=""
          loading="lazy"
          decoding="async"
          className="lily-sway h-full w-auto max-w-none drop-shadow-[0_10px_14px_rgba(58,29,75,0.18)]"
          style={{ animationDelay: `${delay * -3}s` }}
        />
      </div>
    </motion.div>
  );
};

/**
 * A calla lily rising from the bottom edge of its section, with a slow sway.
 * Purely decorative, so it is hidden from screen readers and ignores pointer events.
 */
export const LilyAccent: React.FC<LilyAccentProps> = ({ variant, className = '', flip = false, delay = 0 }) => (
  <motion.div
    aria-hidden="true"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay }}
    className={`pointer-events-none select-none ${className}`}
  >
    <div style={flip ? { transform: 'scaleX(-1)' } : undefined} className="h-full">
      <img
        src={SOURCES[variant]}
        alt=""
        loading="lazy"
        decoding="async"
        className="lily-sway h-full w-auto max-w-none drop-shadow-[0_12px_18px_rgba(58,29,75,0.18)]"
        style={{ animationDelay: `${delay * -3}s` }}
      />
    </div>
  </motion.div>
);
