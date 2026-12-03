import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { weddingConfig } from '../config/weddingConfig';

interface Props {
  onOpened: () => void;
}

export const WaxSealEnvelope: React.FC<Props> = ({ onOpened }) => {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#F7E199', '#C89B3C', '#F4B6C2', '#8E6518'],
      });
      onOpened();
    }, 1150);
  };

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      style={{ perspective: 1200 }}
      className="absolute inset-0 z-30 bg-[radial-gradient(circle_at_50%_42%,#7D1724_0%,#5B0E18_58%,#3B070E_100%)] flex flex-col items-center justify-between px-6 py-10 overflow-hidden"
    >
      <div className="absolute inset-3.5 rounded-2xl border border-gold-light/35 pointer-events-none" />
      <div className="absolute inset-5 rounded-xl border border-gold-mid/25 pointer-events-none" />

      <motion.div
        animate={{ rotateX: opening ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.15 }}
        style={{ transformOrigin: 'top center' }}
        className="absolute top-0 inset-x-0 h-[52%] pointer-events-none z-10"
      >
        <svg className="w-full h-full drop-shadow-2xl" viewBox="0 0 430 420" preserveAspectRatio="none">
          <polygon points="0,0 430,0 215,390" fill="#6D121D" />
          <polyline points="0,0 215,390 430,0" fill="none" stroke="#C89B3C" strokeWidth="1.5" opacity="0.7" />
        </svg>
      </motion.div>

      <motion.div
        animate={opening ? { y: '-8%', opacity: 1, scale: 1.02 } : { y: '110%', opacity: 0, scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.4 }}
        className="absolute inset-x-6 bottom-6 h-[74%] rounded-2xl bg-gradient-to-b from-[#FCF7EC] to-[#F3E8D4] border border-gold-mid/60 shadow-2xl z-10 flex flex-col items-center justify-center p-6 text-center"
      >
        <p className="font-script text-crimson text-4xl">{weddingConfig.couple.hashtag}</p>
        <p className="font-cormorant text-2xl font-semibold text-[#2B1D16] mt-2">
          {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
        </p>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-dark mt-2">
          {weddingConfig.couple.dateHeadline}
        </p>
      </motion.div>

      <div className="relative z-20 text-center mt-3">
        <p className="font-cormorant gold-text text-2xl tracking-[0.14em] uppercase font-semibold animate-pulse">
          Tap to Open Invite
        </p>
        <p className="text-[10px] tracking-[0.22em] uppercase text-gold-light/65 mt-1">Break the Royal Seal</p>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        animate={opening ? { scale: 1.25, opacity: 0 } : { scale: 1, opacity: 1 }}
        onClick={handleOpen}
        aria-label="Tap wax seal to open wedding invitation"
        className="relative z-20 w-28 h-28 rounded-full bg-[radial-gradient(circle_at_32%_28%,#C42B3B_0%,#8E1624_45%,#5A0B14_82%,#3D060C_100%)] shadow-[0_14px_30px_rgba(0,0,0,0.6)] flex items-center justify-center border-2 border-crimson-bright/50"
      >
        <div className="w-20 h-20 rounded-full border border-gold-light/70 flex flex-col items-center justify-center">
          <span className="font-script gold-text text-2xl leading-none">{weddingConfig.couple.hashtag}</span>
          <span className="text-[8px] tracking-[0.22em] text-gold-light/80 mt-0.5">2027</span>
        </div>
      </motion.button>

      <div className="relative z-20 max-w-xs px-5 py-3.5 rounded-xl bg-black/35 border border-gold-light/35 text-center">
        <p className="font-cormorant italic text-base text-[#F7E9CE] leading-snug">
          The Gaur &amp; Kishore families invite you to celebrate the wedding of Dr. Aman &amp; Dr. Malvika.
        </p>
      </div>
    </motion.section>
  );
};
