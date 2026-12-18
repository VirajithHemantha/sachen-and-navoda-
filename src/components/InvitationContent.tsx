import { motion } from 'motion/react';
import { Music, VolumeX, Heart } from 'lucide-react';
import { Hero } from './Hero';
import { FloatingPetals } from './FloatingPetals';
import { CoupleDetails } from './CoupleDetails';
import { CeremonyDetails } from './CeremonyDetails';
import { Location } from './Location';
import { Timeline } from './Timeline';
import { Countdown } from './Countdown';
import { RSVPForm } from './RSVPForm';
import { WishesSection } from './WishesSection';
import { InviteeBanner } from './InviteeBanner';
import { DeferredMount } from './DeferredMount';
import { BottomCornerLily } from './LilyAccent';
import { FloralCorner, BG } from './FloralBackdrop';
import { QuoteInterlude } from './QuoteInterlude';
import { Gallery } from './Gallery';
import { WEDDING } from '../config/wedding';

interface InvitationContentProps {
  active: boolean;
  eventParam: string;
  fullInviteeName: string;
  eventLabel: string;
  weddingDate: Date;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function InvitationContent({
  active,
  eventParam,
  fullInviteeName,
  eventLabel,
  weddingDate,
  isMusicPlaying,
  onToggleMusic,
}: InvitationContentProps) {
  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="font-sans text-stone-800 bg-brand-blush selection:bg-brand-plum/20"
    >
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        onClick={onToggleMusic}
        className="fixed top-6 right-6 z-50 w-12 sm:w-14 h-12 sm:h-14 bg-white/70 backdrop-blur-md rounded-full shadow-[0_8px_30px_rgba(126,95,174,0.15)] flex items-center justify-center border border-brand-lavender/50 text-brand-plum hover:scale-105 transition-all duration-300"
      >
        {isMusicPlaying ? (
          <Music className="w-5 h-5 sm:w-6 sm:h-6" />
        ) : (
          <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" />
        )}
      </motion.button>

      <FloatingPetals />
      <Hero event={eventParam} inviteeName={fullInviteeName} />

      {fullInviteeName && (
        <DeferredMount active={active} delay={80}>
          <InviteeBanner inviteeName={fullInviteeName} eventLabel={eventLabel} />
        </DeferredMount>
      )}

      <DeferredMount active={active} delay={100} minHeight="30vh">
        <section className="py-20 sm:py-28 bg-gradient-to-b from-white to-brand-blush relative overflow-hidden">
          <QuoteInterlude />
        </section>
      </DeferredMount>

      <DeferredMount active={active} delay={120} minHeight="40vh">
        <div className="py-24 sm:py-32 bg-gradient-to-b from-brand-blush via-brand-rose/25 to-brand-blush relative overflow-hidden">
          {/* Watercolor lavender hanging from the top-right, rising from the bottom-left */}
          <FloralCorner src={BG.lavenderCorners} corner="top-right" sizeClassName="w-56 sm:w-80 lg:w-[26rem] aspect-square" />
          <FloralCorner src={BG.lavenderCorners} corner="bottom-left" sizeClassName="w-56 sm:w-80 lg:w-[26rem] aspect-square" delay={0.2} />
          <div className="relative z-10">
            <CoupleDetails />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={150} minHeight="40vh">
        <div className="bg-white relative overflow-hidden">
          <Gallery />
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={180} minHeight="40vh">
        <div className="py-24 sm:py-32 bg-gradient-to-b from-brand-blush via-white to-white relative overflow-hidden">
          <FloralCorner src={BG.calla} corner="bottom-right" sizeClassName="w-52 sm:w-80 lg:w-[28rem] aspect-[3/4] opacity-60 sm:opacity-90" />
          <FloralCorner src={BG.calla} corner="bottom-left" flip className="hidden lg:block" sizeClassName="lg:w-[22rem] aspect-[3/4] opacity-50" delay={0.2} />
          <div className="relative z-10">
            <CeremonyDetails event={eventParam} />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={240} minHeight="40vh">
        <div className="pt-24 pb-12 sm:py-32 bg-gradient-to-b from-white via-brand-rose/30 to-brand-blush relative overflow-hidden">
          <FloralCorner src={BG.lavenderCorners} corner="top-left" flip sizeClassName="w-44 sm:w-72 lg:w-96 aspect-square opacity-70" />
          <FloralCorner src={BG.lavenderCorners} corner="bottom-right" flip className="hidden sm:block" sizeClassName="sm:w-72 lg:w-96 aspect-square opacity-70" delay={0.2} />
          <div className="relative z-10">
            <Location event={eventParam} />
          </div>
        </div>
      </DeferredMount>



      <DeferredMount active={active} delay={360} minHeight="20vh">
        <div className="py-24 sm:py-32 relative overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src="/ChatGPT Image Jul 5, 2026, 02_20_06 AM.png"
              alt="Countdown Background"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-6 mb-16 text-center">
            <span className="text-stone-900 uppercase tracking-[0.4em] text-[10px] sm:text-[11px] font-bold drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
              The Wait Is Almost Over
            </span>
          </div>
          <div className="relative z-10">
            <Countdown targetDate={weddingDate} />
          </div>
          <BottomCornerLily variant="pair" side="left" sizeClassName="w-14 sm:w-24 lg:w-32" />
          <BottomCornerLily variant="single" side="right" sizeClassName="w-16 sm:w-28 lg:w-40" delay={0.2} />
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={420} minHeight="30vh">
        <div className="py-24 sm:py-32 bg-gradient-to-b from-brand-blush via-brand-rose/20 to-brand-blush relative overflow-hidden">
          <FloralCorner src={BG.bellflower} corner="bottom-right" sizeClassName="w-48 sm:w-72 lg:w-[24rem] aspect-[4/5] opacity-80 sm:opacity-100" />
          <FloralCorner src={BG.bellflower} corner="bottom-left" flip className="hidden sm:block" sizeClassName="sm:w-64 lg:w-[22rem] aspect-[4/5] opacity-80" delay={0.2} />
          <div className="relative z-10">
            <RSVPForm inviteeName={fullInviteeName} eventName={eventLabel} />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={480} minHeight="30vh">
        <div className="py-24 sm:py-32 bg-gradient-to-b from-brand-blush to-white relative mt-10 overflow-hidden">
          <FloralCorner src={BG.calla} corner="bottom-left" flip sizeClassName="w-48 sm:w-72 lg:w-96 aspect-[3/4] opacity-50 sm:opacity-70" />
          <FloralCorner src={BG.lavenderCorners} corner="top-right" className="hidden sm:block" sizeClassName="sm:w-64 lg:w-80 aspect-square opacity-60" delay={0.2} />
          <div className="relative z-10">
            <WishesSection inviteeName={fullInviteeName} />
          </div>
        </div>
      </DeferredMount>

      <DeferredMount active={active} delay={520}>
        <footer className="pt-16 pb-12 bg-white border-t border-brand-lavender/20 text-center relative overflow-hidden mt-10">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-lavender/15 blur-[90px] rounded-full pointer-events-none" />
          <BottomCornerLily variant="pair" side="left" className="hidden sm:block" sizeClassName="w-20 lg:w-24" />
          <BottomCornerLily variant="single" side="right" className="hidden sm:block" sizeClassName="w-24 lg:w-28" delay={0.15} />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-[18rem] sm:w-[21rem] aspect-[736/1308] mb-10"
          >
            {/* Lavender arch frame; multiply drops its pale ground into the page */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply pointer-events-none"
              style={{
                backgroundImage: `url("${BG.arch}")`,
                backgroundSize: 'cover',
                maskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 6%, black 100%)',
              }}
            />
            <div className="absolute inset-x-10 sm:inset-x-12 top-[24%] flex flex-col items-center">
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.45em] font-sans text-brand-plum/70 font-semibold mb-5">
                With Love &amp; Gratitude
              </span>
              <Heart className="w-5 h-5 mb-5 text-brand-plum fill-brand-lavender/30" />
              <p className="font-names text-4xl sm:text-5xl text-stone-800 leading-tight mb-4">{WEDDING.groom.firstName}<br />&amp;<br />{WEDDING.bride.firstName}</p>
              <span className="block w-10 h-px bg-brand-lavender mb-4" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.4em] font-sans text-stone-700 font-semibold">
                {WEDDING.dateText.long}
              </span>
            </div>
          </motion.div>
          <p className="relative text-stone-600 text-xs mt-2 font-sans tracking-wider px-6">
            Want a beautiful wedding website like this? Create yours with{' '}
            <a target="_blank" rel="noreferrer" className="text-brand-plum font-semibold hover:text-[#6a4c9c] underline underline-offset-2 transition-colors" href="https://wa.me/94707819074">invitemint</a>
          </p>
        </footer>
      </DeferredMount>
    </motion.div>
  );
}
