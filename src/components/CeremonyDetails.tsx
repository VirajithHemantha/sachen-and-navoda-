import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, type LucideIcon } from 'lucide-react';
import { WEDDING } from '../config/wedding';
import { Ornament } from './Ornament';

interface CeremonyDetailsProps {
  event?: string | null;
}

interface Detail {
  icon: LucideIcon;
  label: string;
  title: string;
  sub: string;
}

const DETAILS: Detail[] = [
  { icon: MapPin, label: 'Venue', title: WEDDING.venue.name, sub: WEDDING.venue.city },
  { icon: Clock, label: 'Celebration', title: WEDDING.celebration.title, sub: WEDDING.celebration.time },
];

export const CeremonyDetails: React.FC<CeremonyDetailsProps> = () => {
  const d = WEDDING.dateText;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <span className="text-brand-plum uppercase tracking-[0.5em] text-[10px] sm:text-[11px] font-semibold">
          The Sacred Union
        </span>
        <h2 className="mt-5 font-display text-5xl sm:text-7xl text-stone-800">
          A Celebration of <span className="text-brand-plum">Love</span>
        </h2>
        <p className="mt-5 max-w-2xl mx-auto font-serif italic text-lg sm:text-xl text-stone-700 leading-relaxed">
          We are honoured to invite you to witness our union as we exchange vows,
          surrounded by the warmth of our loved ones.
        </p>
      </motion.div>

      {/* Date plaque */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 sm:mt-16 mx-auto max-w-xl"
      >
        <div className="relative px-6 py-9 sm:py-11 text-center">
          <div className="absolute inset-0 border-y border-brand-plum/25" />
          <div className="absolute inset-x-6 inset-y-1.5 border-y border-brand-lavender/40" />
          <p className="relative uppercase tracking-[0.6em] text-[11px] sm:text-xs text-stone-700 font-semibold mb-4">{d.weekday}</p>
          <div className="relative flex items-center justify-center gap-5 sm:gap-8">
            <span className="font-serif uppercase tracking-[0.2em] sm:tracking-[0.35em] text-xs sm:text-lg text-stone-800 w-[5.5rem] sm:w-40 text-right">{d.month}</span>
            <span className="h-14 sm:h-20 w-px bg-brand-plum/30" />
            <span className="font-serif text-7xl sm:text-8xl font-light text-brand-plum leading-none tabular-nums">{d.day}</span>
            <span className="h-14 sm:h-20 w-px bg-brand-plum/30" />
            <span className="font-serif uppercase tracking-[0.2em] sm:tracking-[0.35em] text-xs sm:text-lg text-stone-800 w-[5.5rem] sm:w-40 text-left">{d.year}</span>
          </div>
          <Ornament className="relative w-32 mx-auto mt-6 text-brand-plum/50" />
        </div>
      </motion.div>

      {/* Detail cards */}
      <div className="mt-14 sm:mt-16 max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {DETAILS.map(({ icon: Icon, label, title, sub }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
            className="group relative rounded-t-[6rem] rounded-b-2xl bg-white/75 backdrop-blur-sm border border-brand-lavender/50 px-6 pt-10 pb-8 text-center shadow-[0_20px_40px_-20px_rgba(126,95,174,0.3)] hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-20px_rgba(126,95,174,0.4)] transition-all duration-500"
          >
            <div className="absolute inset-2 rounded-t-[5.5rem] rounded-b-xl border border-brand-plum/10 pointer-events-none" />
            <div className="relative mx-auto mb-5 w-14 h-14 rounded-full bg-gradient-to-br from-brand-rose to-white border border-brand-lavender/60 flex items-center justify-center group-hover:border-brand-plum/50 transition-colors duration-500">
              <Icon className="w-5 h-5 text-brand-plum" strokeWidth={1.5} />
            </div>
            <p className="relative uppercase tracking-[0.4em] text-[10px] text-brand-plum font-semibold mb-3">{label}</p>
            <h3 className="relative font-serif text-2xl text-stone-800 leading-snug mb-2">{title}</h3>
            <p className="relative font-serif italic text-base sm:text-lg text-stone-700">{sub}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
