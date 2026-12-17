import React from 'react';
import { motion } from 'motion/react';

export const BG = {
  lavenderCorners: '/bg/lavender-corners.jpg',
  calla: '/bg/calla-watercolor.jpg',
  bellflower: '/bg/bellflower-vine.jpg',
  arch: '/bg/lavender-arch.jpg',
} as const;

type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

interface FloralCornerProps {
  src: string;
  corner: Corner;
  /** Width + aspect classes for the visible window, e.g. "w-60 sm:w-96 aspect-square". */
  sizeClassName?: string;
  /** Mirror the artwork horizontally. */
  flip?: boolean;
  className?: string;
  delay?: number;
}

const POSITION: Record<Corner, string> = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'bottom-right': 'bottom-0 right-0',
};

/**
 * Shows one corner of a portrait floral artwork as a section backdrop.
 * The artwork has a white ground, so multiply blending lets the flowers sit
 * directly on whatever colour or gradient the section already has.
 */
export const FloralCorner: React.FC<FloralCornerProps> = ({
  src,
  corner,
  sizeClassName = 'w-60 sm:w-96 aspect-square',
  flip = false,
  className = '',
  delay = 0,
}) => {
  const [v, h] = corner.split('-') as ['top' | 'bottom', 'left' | 'right'];
  // When flipped, the artwork's opposite side ends up against this edge.
  const artSide = flip ? (h === 'left' ? 'right' : 'left') : h;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease: 'easeOut', delay }}
      className={`absolute z-0 pointer-events-none select-none mix-blend-multiply ${POSITION[corner]} ${sizeClassName} ${className}`}
      style={{
        backgroundImage: `url("${src}")`,
        backgroundSize: '100% auto',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: `${artSide} ${v}`,
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
    />
  );
};
