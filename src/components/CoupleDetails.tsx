import React from 'react';
import { motion, type Variants } from 'motion/react';
import { WEDDING } from '../config/wedding';
import { Ornament } from './Ornament';

const EASE = [0.22, 1, 0.36, 1] as const;

// The groom arrives first; the bride follows once his details have settled.
const STEP = { groom: 0, bride: 1.3 };

const slideIn = (from: 'left' | 'right', delay: number): Variants => ({
  hidden: { opacity: 0, x: from === 'left' ? -60 : 60 },
  show: { opacity: 1, x: 0, transition: { duration: 1.2, ease: EASE, delay } },
});

const fadeUp = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } },
});

interface PersonProps {
  side: 'left' | 'right';
  role: string;
  relation: string;
  person: { firstName: string; fullName: string; parents: string };
  delay: number;
}

const Person: React.FC<PersonProps> = ({ side, role, relation, person, delay }) => {
  const isLeft = side === 'left';
  const align = isLeft ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left';

  return (
    <motion.div
      variants={slideIn(side, delay)}
      className={`relative flex flex-col items-center text-center ${align} py-6 lg:py-10`}
    >

      <motion.div variants={fadeUp(delay + 0.3)} className={`relative flex items-center gap-3 mb-5 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
        <span className="h-px w-10 bg-brand-plum/40" />
        <span className="text-brand-plum uppercase tracking-[0.5em] text-[10px] sm:text-[11px] font-semibold">{role}</span>
        <span className="h-px w-10 bg-brand-plum/40 lg:hidden" />
      </motion.div>

      <motion.h3 variants={fadeUp(delay + 0.45)} className="relative font-display text-6xl sm:text-7xl lg:text-8xl text-stone-800 leading-[1.05]">
        {person.firstName}
      </motion.h3>

      <motion.p variants={fadeUp(delay + 0.6)} className="relative mt-3 font-serif uppercase tracking-[0.22em] text-sm sm:text-base text-stone-800">
        {person.fullName}
      </motion.p>

      <motion.div variants={fadeUp(delay + 0.75)} className="relative my-6">
        <Ornament className="w-32 text-brand-lavender" />
      </motion.div>

      <motion.p variants={fadeUp(delay + 0.9)} className="relative font-serif italic text-base sm:text-lg text-stone-700 leading-relaxed max-w-xs">
        {relation} of
        <br />
        <span className="not-italic text-stone-800">{person.parents}</span>
      </motion.p>
    </motion.div>
  );
};

export const CoupleDetails: React.FC = () => (
  <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="text-center mb-12 sm:mb-16"
    >
      <span className="text-brand-plum uppercase tracking-[0.5em] text-[10px] sm:text-[11px] font-semibold">
        The Happy Couple
      </span>
      <h2 className="mt-5 font-display text-5xl sm:text-7xl text-stone-800">Two Hearts, One Story</h2>
      <p className="mt-5 max-w-xl mx-auto font-serif italic text-lg sm:text-xl text-stone-700 leading-relaxed">
        With the blessings of our beloved parents, we begin our forever together.
      </p>
    </motion.div>

    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-1 lg:grid-cols-2 items-start gap-10 lg:gap-24"
    >
      <Person side="left" role="The Groom" relation="Beloved son" person={WEDDING.groom} delay={STEP.groom} />
      <Person side="right" role="The Bride" relation="Beloved daughter" person={WEDDING.bride} delay={STEP.bride} />
    </motion.div>
  </div>
);
