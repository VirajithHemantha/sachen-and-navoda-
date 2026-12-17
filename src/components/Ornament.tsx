import React from 'react';

/** A thin flourish divider: two tapered lines meeting at a small diamond and dots. Inherits currentColor. */
export const Ornament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 160 16" fill="none" aria-hidden="true" className={className}>
    <path d="M0 8 H62" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
    <path d="M98 8 H160" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
    <circle cx="68" cy="8" r="1.4" fill="currentColor" />
    <circle cx="92" cy="8" r="1.4" fill="currentColor" />
    <path d="M80 2 L86 8 L80 14 L74 8 Z" stroke="currentColor" strokeWidth="0.9" />
    <path d="M80 5.5 L82.5 8 L80 10.5 L77.5 8 Z" fill="currentColor" />
  </svg>
);
