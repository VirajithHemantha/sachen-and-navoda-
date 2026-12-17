import React from 'react';
import { motion } from 'motion/react';
import { Ornament } from './Ornament';

/** A quiet pause between the hero and the couple: one line of verse, framed by ornaments. */
export const QuoteInterlude: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
    className="max-w-3xl mx-auto px-6 text-center"
  >
    <Ornament className="w-40 mx-auto mb-8 text-brand-plum/50" />
    <p className="font-serif italic text-2xl sm:text-4xl leading-snug text-stone-800">
      “And in the end, the love you take
      <br className="hidden sm:block" /> is equal to the love you make.”
    </p>
    <p className="mt-6 uppercase tracking-[0.5em] text-[10px] sm:text-[11px] text-brand-plum font-semibold">
      Our Forever Begins
    </p>
    <Ornament className="w-40 mx-auto mt-8 text-brand-plum/50 rotate-180" />
  </motion.div>
);
